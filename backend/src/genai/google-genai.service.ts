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

//   async embedText(text: string, model: string = 'text-embedding-004'): Promise<number[]> {
//     const embeddingModel = this.getModel(model);
//     const result = await embeddingModel.embedContent(text);
//     // Per @google/genai unified SDK, embeddings are in result.embedding.values
//     return result.embedding.values as number[];
//   }

//   async chat(messages: ChatMessage[], model: string = 'gemini-1.5-flash'): Promise<string> {
//     if (!messages || messages.length === 0) {
//       throw new Error('messages must include at least one message');
//     }

//     const genModel = this.getModel(model);

//     const history = messages.slice(0, -1).map((m) => ({
//       role: m.role,
//       parts: [{ text: m.content }],
//     }));

//     const last = messages[messages.length - 1];
//     const chat = await genModel.startChat({ history });
//     const sendResult = await chat.sendMessage(last.content);
//     const response = await sendResult.response;
//     return response.text();
//   }
}


