import { IsOptional, IsIn } from 'class-validator';

export class GetReleaseNotesQueryDto {
  @IsOptional()
  @IsIn(['ASC', 'DESC'], { message: 'Sort must be either ASC or DESC' })
  sort?: 'ASC' | 'DESC' = 'DESC'; // Defaults to newest to oldest
}
