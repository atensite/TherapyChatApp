export interface Message {
  id: string;
  role: 'user' | 'model' | 'system';
  content: string;
  timestamp: number;
  sentiment?: 'positive' | 'neutral' | 'negative' | 'anxious' | 'crisis';
}

export interface Session {
  id: string;
  title: string;
  lastMessage: string;
  updatedAt: number;
}

export interface MoodEntry {
  id: string;
  date: string; // ISO Date string
  score: number; // 1-10
  notes: string;
  tags: string[];
}

export interface UserProfile {
  name: string;
  email: string;
  preferences: {
    language: 'en' | 'fa';
    theme: 'light' | 'dark';
  };
}

export type ViewState = 'dashboard' | 'chat' | 'mood' | 'profile';
