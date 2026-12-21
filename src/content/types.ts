// Shapes for all training content. Add new content by adding objects that
// match these types to the files in src/content/. No component changes needed.
import type { Area, Device } from '../lib/types';

export type DeckId = 'deepjudge' | 'legal' | 'tech' | 'support';

export interface Flashcard {
  /** Prefix must match the deck: dj-, legal-, tech-, support- */
  id: string;
  deck: DeckId;
  term: string;
  definition: string;
  /** Optional example or "why it matters" line shown on the back. */
  example?: string;
  /** True when the detail depends on the firm's own setup, which isn't confirmed. */
  confirmSetup?: boolean;
  /** Firm-specific note, merged in after sign-in from the private firm pack (never set in public content). */
  firmNote?: string;
}

export interface Deck {
  id: DeckId;
  title: string;
  area: Area;
  description: string;
}

export interface PlanItem {
  id: string;
  title: string;
  area: Area;
  minutes: number;
  /** 1 = must do (Ticket Desk, interview prep, core DeepJudge), 3 = nice to have. */
  priority: 1 | 2 | 3;
  device: Device;
  /** Where to go in the app. */
  route: string;
  /** Build phase that adds this content, so the plan can say "coming soon". */
  phase: number;
  /** Pinned to one of the final focus days before the interview (1 = earliest of the three). */
  focusDay?: 1 | 2 | 3;
  /** Ticked automatically when these modules are complete (all lessons read and the quiz passed). */
  moduleIds?: string[];
  /** Ticked automatically when this badge is earned (e.g. the Search Pro badge). */
  badgeId?: string;
}

/** A learning track (a Level or the DeepJudge Academy). Lessons arrive in later phases. */
export interface Track {
  id: string;
  title: string;
  area: Area;
  phase: number;
  lessonIds: string[];
}

// ---------- Lessons (DeepJudge Academy and the Levels) ----------

export interface Source {
  title: string;
  url?: string;
  note?: string;
}

/**
 * One piece of a lesson page. Text supports **bold** and `code`.
 */
export type Block = (
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'tip' | 'warn' | 'example' | 'confirm'; text: string; title?: string }
  | { type: 'pairs'; rows: { label: string; text: string }[] }
);

export interface LessonPage {
  heading: string;
  blocks: Block[];
}

export interface Lesson {
  /** Unique across all modules, e.g. "dj1-1". */
  id: string;
  title: string;
  minutes: number;
  pages: LessonPage[];
  sources: Source[];
}

export interface QuizQuestion {
  /** Unique across all modules, e.g. "dj1-q1". */
  id: string;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface Module {
  /** e.g. "dj1" (Academy) or "lv1" (Learning path level). */
  id: string;
  /** 'academy' for DeepJudge Academy modules; 'level1'…'level4' for the Learning path. */
  track: string;
  /** Skill area its quiz counts toward. Defaults to DeepJudge. */
  area?: Area;
  number: number;
  title: string;
  summary: string;
  lessons: Lesson[];
  /** Five questions; 80% passes and earns the module badge. */
  quiz: QuizQuestion[];
  explainBack: { prompt: string; modelAnswer: string[] };
  /** Key takeaways, unlocked after passing the quiz. */
  recap: string[];
}

export interface Resource {
  id: string;
  title: string;
  url: string;
  kind: 'guide' | 'video' | 'webinar' | 'article' | 'podcast' | 'help';
  minutes?: number;
  why: string;
}

export interface ResourceGroup {
  title: string;
  items: Resource[];
}

// ---------- Private, firm-specific content (loaded from Supabase after sign-in) ----------
// Nothing about a particular firm or interview lives in this public repo. These shapes
// describe what src/private/*.ts uploads; the app merges it in when you're signed in.

/** Who and when: the interview this copy of the app is preparing for. */
export interface PrivateProfile {
  /** Short firm name, e.g. for "Typical setup: confirm at …". */
  firmShort: string;
  firmName: string;
  /** e.g. "Second-round interview". */
  interviewLabel?: string;
  /** ISO date-time with offset, e.g. 2030-01-15T15:00:00-05:00. */
  interviewAt: string;
  location?: string;
}

/** Firm-specific additions merged into the public content after sign-in. */
export interface FirmPack {
  /** Extra lesson pages, inserted at page index `at`. */
  lessonPages?: Record<string, { at: number; page: LessonPage }[]>;
  /** Extra sources listed under a lesson. */
  sources?: Record<string, Source[]>;
  /** Firm-specific note on a flashcard, keyed by card id. */
  cardNotes?: Record<string, string>;
  /** Firm-only flashcards. */
  cards?: Flashcard[];
  /** Firm-only resources; `group` is the resource group title to add them to. */
  resources?: (Resource & { group?: string })[];
  /** Firm-specific interview questions (same shape as the public ones). */
  questions?: import('./interview/types').InterviewQuestion[];
}
