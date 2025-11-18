import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { Message } from '../types';
import { SYSTEM_INSTRUCTION } from '../constants';

// Initialize Gemini
const getAIClient = () => {
  // In a real app, this comes from env. 
  // For this demo, we assume it's available.
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API Key not found in environment variables.");
  }
  return new GoogleGenAI({ apiKey: apiKey || '' });
};

export class GeminiService {
  private ai: GoogleGenAI;
  private chatSession: Chat | null = null;
  private modelName = 'gemini-2.5-flash';

  constructor() {
    this.ai = getAIClient();
  }

  async startChat(history: Message[] = []): Promise<void> {
    try {
      // Convert internal Message format to Gemini history format
      // Note: Gemini SDK handles history internally in the Chat object usually, 
      // but we can seed it if re-hydrating a session.
      // For simplicity in this demo, we create a fresh chat session each time the component mounts
      // or rely on the single session object if persisting in memory.
      
      this.chatSession = this.ai.chats.create({
        model: this.modelName,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7, // Balanced creativity and focus
          maxOutputTokens: 1000, 
        },
        history: history.map(h => ({
          role: h.role === 'model' ? 'model' : 'user',
          parts: [{ text: h.content }]
        }))
      });
    } catch (error) {
      console.error("Failed to start chat session:", error);
      throw error;
    }
  }

  async sendMessageStream(content: string, onChunk: (text: string) => void): Promise<string> {
    if (!this.chatSession) {
      await this.startChat();
    }

    try {
      if (!this.chatSession) throw new Error("Chat session not initialized");

      const resultStream = await this.chatSession.sendMessageStream({ message: content });
      
      let fullResponse = '';
      for await (const chunk of resultStream) {
        const c = chunk as GenerateContentResponse;
        const text = c.text;
        if (text) {
          fullResponse += text;
          onChunk(text);
        }
      }
      return fullResponse;
    } catch (error) {
      console.error("Error sending message:", error);
      throw error;
    }
  }

  // Sentiment Analysis feature using a separate one-off generation
  async analyzeSentiment(text: string): Promise<'positive' | 'negative' | 'neutral' | 'anxious'> {
    try {
      const response = await this.ai.models.generateContent({
        model: this.modelName,
        contents: `Analyze the underlying emotion of this text. Return ONLY one word: 'positive', 'negative', 'neutral', or 'anxious'. Text: "${text}"`,
      });
      const result = response.text?.trim().toLowerCase();
      if (['positive', 'negative', 'neutral', 'anxious'].includes(result || '')) {
        return result as any;
      }
      return 'neutral';
    } catch (e) {
      return 'neutral';
    }
  }
}

export const geminiService = new GeminiService();
