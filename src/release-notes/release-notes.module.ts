import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReleaseNotesController } from './release-notes.controller';
import { ReleaseNotesService } from './release-notes.service';
import { ReleaseNote } from './entities/release-note.entity';
import { Project } from '../projects/entities/project.entity';
import { GeminiModule } from '../gemini/gemini.module'; // Import your Gemini module

@Module({
  imports: [
    // Register entities so their Repositories are available for injection
    TypeOrmModule.forFeature([ReleaseNote, Project]),
    GeminiModule, // Gives access to the exported GeminiService
  ],
  controllers: [ReleaseNotesController],
  providers: [ReleaseNotesService],
})
export class ReleaseNotesModule {}
