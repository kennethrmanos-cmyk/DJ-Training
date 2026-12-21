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
  /** True when the detail depends on Firm's own setup, which we haven't confirmed. */
  confirmAtFirm?: boolean;
  /** Firm-specific detail. Shown only when signed in, so the public site doesn't name the interview firm. */
  firmNote?: string;
  /** The whole card is about Firm: hidden entirely when signed out. */
  firmOnly?: boolean;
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
  /** Pin to a date (the mock interview days). */
  fixedDate?: string;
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
  /** Names Firm: listed only when signed in. */
  firm?: boolean;
}

/**
 * One piece of a lesson page. Text supports **bold** and `code`.
 * Set `firm: true` on anything that names Firm: it shows only when signed in.
 */
export type Block = (
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'tip' | 'warn' | 'example' | 'confirm'; text: string; title?: string }
  | { type: 'pairs'; rows: { label: string; text: string }[] }
) & { firm?: boolean };

export interface LessonPage {
  heading: string;
  blocks: Block[];
  /** The whole page is about Firm: skipped when signed out. */
  firm?: boolean;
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
  /** Names Firm: shown only when signed in. */
  firmOnly?: boolean;
}

export interface ResourceGroup {
  title: string;
  items: Resource[];
}
