export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  category?: 'general' | 'symptom' | 'nutrition' | 'fitness' | 'mental';
  isEmergencyAlert?: boolean;
}

export interface UserVitals {
  heightCm: number;
  weightKg: number;
  waterLiters: number;
  waterTargetLiters: number;
  sleepHours: number;
  mood: 'energetic' | 'calm' | 'tired' | 'stressed' | 'unwell';
}

export interface HealthPreset {
  id: string;
  icon: string;
  title: string;
  description: string;
  category: 'symptom' | 'nutrition' | 'fitness' | 'mental' | 'sleep';
  prompt: string;
}

export type ColorTheme = 'mint' | 'indigo' | 'cyan' | 'rose';
