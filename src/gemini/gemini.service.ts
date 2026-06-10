import {
  Injectable,
  OnModuleInit,
  InternalServerErrorException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenAI } from '@google/genai';

@Injectable()
export class GeminiService implements OnModuleInit {
  private ai: GoogleGenAI;
  private readonly modelName = 'gemini-3.5-flash';

  constructor(private configService: ConfigService) {}

  // Initialize the client safely after the module has loaded configuration variables
  onModuleInit() {
    const apiKey = this.configService.get<string>('GEMINI_API_KEY');
    if (!apiKey) {
      throw new Error(
        'GEMINI_API_KEY is not defined in the environment configuration.',
      );
    }

    // Initialize the unified Google GenAI client
    this.ai = new GoogleGenAI({ apiKey });
  }

  /**
   * Generates structured release notes in clean Markdown based on raw inputs and tone.
   */
  async generateReleaseNotes(rawInput: string, tone: string): Promise<string> {
    const systemInstruction = `
      You are an expert Technical Writer and Release Notes Engineer. 
      Your task is to transform raw development logs, tickets, or text into structured release notes.
      
      CRITICAL FORMATTING RULES:
      1. You must organize the output into exactly these three sections, using these identical emojis and headers:
         ### 🚀 New Features
         ### 🐛 Bug Fixes
         ### ⚙️ Performance Upgrades
      2. If a section has no updates based on the input, explicitly output "None" under that specific header.
      3. Do not include any introductory or concluding conversational text (e.g., "Here are your release notes:"). Output ONLY the Markdown content.
      
      TONE CONSTRAINT:
      You must write entirely in a "${tone}" tone (e.g., Technical should be precise and architecture-focused; Marketing should be exciting and feature-benefit driven; Casual should be engaging and accessible).
    `;

    try {
      // Use the unified text generation SDK syntax
      const response = await this.ai.models.generateContent({
        model: this.modelName,
        contents: `Raw input content to transform:\n${rawInput}`,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.2, // Kept low to enforce structure strictness and prevent AI creative drift
        },
      });

      if (!response || !response.text) {
        throw new InternalServerErrorException(
          'Received an empty response from the Gemini AI engine.',
        );
      }

      return response.text;
    } catch (error) {
      // Gracefully capture network or credential failures
      throw new InternalServerErrorException(
        `Gemini Generation Failed: ${error.message}`,
      );
    }
  }
}
