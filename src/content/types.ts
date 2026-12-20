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
}

/** A learning track (a Level or the DeepJudge Academy). Lessons arrive in later phases. */
export interface Track {
  id: string;
  title: string;
  area: Area;
  phase: number;
  lessonIds: string[];
}
