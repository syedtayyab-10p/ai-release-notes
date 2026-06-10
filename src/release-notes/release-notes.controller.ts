import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  Get,
  Param,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { GetReleaseNotesQueryDto } from './dto/get-release-notes-query.dto';

import { ReleaseNotesService } from './release-notes.service';
import { CreateReleaseNoteDto } from './dto/create-release-note.dto';

@Controller('release-notes') // Routes base path to /release-notes
export class ReleaseNotesController {
  constructor(private readonly releaseNotesService: ReleaseNotesService) {}

  @Post('generate') // Final endpoint route is POST /release-notes/generate
  @HttpCode(HttpStatus.CREATED) // Returns standard 201 Created status
  async generateReleaseNotes(@Body() dto: CreateReleaseNoteDto) {
    console.log('dto', dto);
    // The dto parameter automatically validates data thanks to global ValidationPipes in main.ts
    const result = await this.releaseNotesService.generateAndSave(dto);
    console.log('result', result);
    return result;
  }

  // Add this GET route inside the ReleaseNotesController class:
  @Get('project/:id')
  async getProjectHistory(
    @Param('id', ParseIntPipe) id: number,
    @Query() query: GetReleaseNotesQueryDto,
  ) {
    return await this.releaseNotesService.findByProjectId(id, query);
  }
}
