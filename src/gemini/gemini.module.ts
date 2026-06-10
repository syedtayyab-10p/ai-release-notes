import { Module } from '@nestjs/common';
import { GeminiService } from './gemini.service';

@Module({
  providers: [GeminiService],
  exports: [GeminiService], // Must be exported to share instances across features
})
export class GeminiModule {}
