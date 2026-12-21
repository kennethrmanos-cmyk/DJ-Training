// Shared types for the progress system. Everything a user does is stored in
// one Progress object. Each entry is "stamped" with the time it changed, so
// two devices can be merged entry-by-entry (newest change wins).

export type Area = 'deepjudge' | 'legal' | 'tech' | 'support' | 'interview';
export type Device = 'phone' | 'laptop';
export type TimeBudget = 'quick' | 'standard' | 'deep';
export type DayStatus = 'open' | 'short' | 'no-time' | 'traveling' | 'done';

export interface Stamped<T> {
  v: T;
  t: number; // ms since epoch when this value last changed
}

export interface ScoreRecord {
  best: number; // 0..1
  last: number; // 0..1
  attempts: number;
  area: Area;
}

export interface CardState {
  box: number; // Leitner box 1..5 (higher = better known)
  due: number; // ms timestamp when the card should come back
  seen: number;
  lapses: number;
}

export interface ReviewItem {
  due: number;
  misses: number;
  cleared: boolean; // answered correctly on review; kept (not deleted) so merges stay simple
  area: Area;
}

export interface SessionStep {
  id: string;
  kind: 'flashcards' | 'quiz' | 'lesson' | 'ticket' | 'shift' | 'interview' | 'simulator';
  title: string;
  area: Area;
  minutes: number;
  device: Device;
  route: string;
  done: boolean;
}

export interface DailySession {
  date: string; // YYYY-MM-DD
  budget: TimeBudget;
  steps: SessionStep[];
}

export interface ResumePoint {
  route: string;
  label: string;
}

export interface Settings {
  dailyMinutes: number; // typical minutes per study day, used by the planner
  /** Interview or target date (YYYY-MM-DD), used when no private profile is loaded. */
  targetDate?: string;
}

export interface Progress {
  schema: 1;
  resetAt: number; // entries stamped at or before this time are ignored (reset across devices)
  lessons: Record<string, Stamped<boolean>>;
  quizzes: Record<string, Stamped<ScoreRecord>>;
  tickets: Record<string, Stamped<ScoreRecord>>;
  cards: Record<string, Stamped<CardState>>;
  review: Record<string, Stamped<ReviewItem>>;
  interview: Record<string, Stamped<{ rating: number }>>;
  plan: Record<string, Stamped<DayStatus>>; // keyed by date YYYY-MM-DD
  planItems: Record<string, Stamped<boolean>>;
  resources: Record<string, Stamped<boolean>>;
  badges: Record<string, Stamped<boolean>>;
  notes: Record<string, Stamped<string>>;
  session: Stamped<DailySession | null>;
  resume: Stamped<ResumePoint | null>;
  settings: Stamped<Settings>;
}

export const MAP_KEYS = [
  'lessons',
  'quizzes',
  'tickets',
  'cards',
  'review',
  'interview',
  'plan',
  'planItems',
  'resources',
  'badges',
  'notes',
] as const;
export type MapKey = (typeof MAP_KEYS)[number];

export const SINGLE_KEYS = ['session', 'resume', 'settings'] as const;
export type SingleKey = (typeof SINGLE_KEYS)[number];
