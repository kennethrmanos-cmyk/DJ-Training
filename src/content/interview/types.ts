// Interview Prep types. Public content here is generic; personal answer
// outlines live in src/private/ (git-ignored) and load from Supabase after sign-in.

export type QuestionCategory =
  | 'about'
  | 'technical'
  | 'scenario'
  | 'training'
  | 'attorneys'
  | 'culture';

export const CATEGORY_LABELS: Record<QuestionCategory, string> = {
  about: 'About you and why this role',
  technical: 'Technical and troubleshooting',
  scenario: 'Scenario role plays',
  training: 'Training and adoption',
  attorneys: 'Working with attorneys',
  culture: 'Culture and logistics',
};

export interface InterviewQuestion {
  /** Stable id, e.g. "iq-tell-me". Private answers are keyed by it. */
  id: string;
  category: QuestionCategory;
  question: string;
  /** Why interviewers ask it. */
  why: string;
  tip: string;
  /** A generic model outline anyone can use (no personal details). */
  outline: string[];
  /** DeepJudge-specific question. */
  deepjudge?: boolean;
  /** Names the interview firm: shown only when signed in. */
  firmOnly?: boolean;
}

/** Shape of a private answer, stored in Supabase private_content as `star:<questionId>`. */
export interface PrivateStar {
  situation?: string;
  task?: string;
  action?: string;
  result?: string;
  /** Free-form bullets when STAR doesn't fit. */
  points?: string[];
}
