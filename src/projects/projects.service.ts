import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from './entities/project.entity';
import { CreateProjectDto } from './dto/create-project.dto';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project)
    private readonly projectRepository: Repository<Project>,
  ) {}

  async create(dto: CreateProjectDto): Promise<Project> {
    try {
      const project = this.projectRepository.create(dto);
      return await this.projectRepository.save(project);
    } catch (error) {
      console.error('Failed to create project:', error);
      throw new InternalServerErrorException('Could not save the new project.');
    }
  }

  /**
   * Fetches all projects, selecting ONLY id and name fields for optimal query performance.
   */
  async findAllMinimal(): Promise<Partial<Project>[]> {
    try {
      return await this.projectRepository.find({
        select: {
          id: true,
          name: true,
        },
        order: {
          name: 'ASC', // Sorts projects alphabetically by name
        },
      });
    } catch (error) {
      console.error('Failed to fetch projects list:', error);
      throw new InternalServerErrorException(
        'Failed to retrieve the projects list from database.',
      );
    }
  }
}
