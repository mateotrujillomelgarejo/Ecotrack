export enum Category {
  TRANSPORT = 'Transport',
  ENERGY = 'Energy',
  WASTE = 'Waste',
  WATER = 'Water',
  LIFESTYLE = 'Lifestyle'
}

export interface Habit {
  id: string;
  name: string;
  points: number;
  category: Category;
  iconName: string; // string reference to look up icon
}

export interface DailyLog {
  date: string; // ISO Date string YYYY-MM-DD
  completedHabitIds: string[];
  notes?: string;
  dailyTip?: string; // Cache the tip for the day
  totalPoints?: number;
}

export interface UserStats {
  totalPoints: number;
  currentStreak: number;
  badges: Badge[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  iconName: string;
  unlocked: boolean;
  threshold: number;
}