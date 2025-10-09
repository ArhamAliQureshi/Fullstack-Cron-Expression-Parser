import { Module } from '@nestjs/common';
import { GoogleGenAIService } from './google-genai.service';

@Module({
  providers: [GoogleGenAIService],
  exports: [GoogleGenAIService],
})
export class GoogleGenAIModule {}


