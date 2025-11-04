import { Injectable } from '@nestjs/common';
import { GoogleGenAI } from '@google/genai';


type ChatMessageRole = 'user' | 'model' | 'system';

export interface ChatMessage {
  role: ChatMessageRole;
  content: string;
}

@Injectable()
export class GoogleGenAIService {
  private readonly client: GoogleGenAI;
  private readonly defaultModel: string;

  constructor() {
    const apiKey = process.env.GOOGLE_API_KEY;
    if (!apiKey) {
      throw new Error('GOOGLE_API_KEY is not set');
    }
    this.client = new GoogleGenAI({ apiKey });
    this.defaultModel = process.env.GOOGLE_GENAI_MODEL || 'gemini-2.0-flash-001';
  }

  async generateText(prompt: string, model?: string): Promise<string> {
    const effectiveModel = model ?? this.defaultModel;
    const response = await this.client.models.generateContent({
      model: effectiveModel,
      contents: prompt,
    });
    return response.text ?? '';
  }
}

