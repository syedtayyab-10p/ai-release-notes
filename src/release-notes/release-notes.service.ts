import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ReleaseNote } from './entities/release-note.entity';
import { Project } from '../projects/entities/project.entity';
import { GeminiService } from '../gemini/gemini.service';
import { CreateReleaseNoteDto } from './dto/create-release-note.dto';
import { GetReleaseNotesQueryDto } from './dto/get-release-notes-query.dto';

@Injectable()
export class ReleaseNotesService {
  constructor(
    @InjectRepository(ReleaseNote)
    private readonly releaseNoteRepository: Repository<ReleaseNote>,

    @InjectRepository(Project)
    private readonly projectRepository: Repository<Project>,

    private readonly geminiService: GeminiService,
  ) {}

  async generateAndSave(dto: CreateReleaseNoteDto): Promise<ReleaseNote> {
    // 1. Verify the project actually exists in the database
    const project = await this.projectRepository.findOne({
      where: { id: dto.projectId },
    });
    if (!project) {
      throw new NotFoundException(
        `Project with ID ${dto.projectId} not found.`,
      );
    }

    try {
      // 2. Call your Gemini service to get the strict markdown content
      const markdown = await this.geminiService.generateReleaseNotes(
        dto.rawInput,
        dto.tone,
      );

      // 3. Instantiate a new entity with the payload data
      const newReleaseNote = this.releaseNoteRepository.create({
        rawInput: dto.rawInput,
        generatedMarkdown: markdown,
        tone: dto.tone,
        project: project, // Associates the entity relation
      });

      // 4. Persist it to the MySQL database
      return await this.releaseNoteRepository.save(newReleaseNote);
    } catch (error) {
      // Basic catch-all to log the true error internally and return a clean client error
      console.error('Generation and save operation failed:', error);
      throw new InternalServerErrorException(
        'Failed to process and save your release notes.',
      );
    }
  }

  // Add this method inside the ReleaseNotesService class:
  async findByProjectId(
    projectId: number,
    query: GetReleaseNotesQueryDto,
  ): Promise<ReleaseNote[]> {
    // Check if project exists first
    const projectExists = await this.projectRepository.hasId({
      id: projectId,
    } as Project);

    if (!projectExists) {
      throw new NotFoundException(
        `Project with ID ${projectId} does not exist.`,
      );
    }

    try {
      return await this.releaseNoteRepository.find({
        where: { project: { id: projectId } },
        order: { createdAt: query.sort }, // Sorts based on the query parameter choice
      });
    } catch (error) {
      console.error('Failed to fetch release notes history:', error);
      throw new InternalServerErrorException(
        'Failed to retrieve history items.',
      );
    }
  }
}
