import { IsNotEmpty, IsNumber, IsString, IsIn } from 'class-validator';

export class CreateReleaseNoteDto {
  @IsNumber()
  @IsNotEmpty()
  projectId: number;

  @IsString()
  @IsNotEmpty()
  rawInput: string;

  @IsString()
  @IsNotEmpty()
  @IsIn(['Technical', 'Marketing', 'Casual'], {
    message: 'Tone must be either Technical, Marketing, or Casual',
  })
  tone: string;
}
