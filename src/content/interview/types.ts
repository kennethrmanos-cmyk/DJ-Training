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

// ---------- Role plays ----------

/** [what you say, points 0-10, coaching feedback, next node id or null to end]. */
export type RpChoice = [text: string, points: number, feedback: string, next: string | null];

export type Mood = 'frustrated' | 'angry' | 'confused' | 'worried' | 'skeptical' | 'busy' | 'calmer' | 'satisfied';

export interface RpNode {
  id: string;
  /** What the character says. */
  line: string;
  mood: Mood;
  /** Exactly one choice is worth 10 (the best answer). */
  choices: RpChoice[];
}

export interface RolePlay {
  id: string;
  title: string;
  /** Who the interviewer plays. */
  character: 'attorney' | 'paralegal' | 'manager';
  persona: string;
  setup: string;
  deepjudge: boolean;
  /** The matching Ticket Desk ticket, if any. */
  ticketId?: string;
  start: string;
  nodes: RpNode[];
  /** What a great answer covers, shown at the end. */
  debrief: string[];
}

export const CHARACTER_LABELS: Record<RolePlay['character'], string> = {
  attorney: 'Frustrated attorney',
  paralegal: 'Confused paralegal',
  manager: 'Manager',
};

// ---------- Technical rapid-fire ----------

export type RapidTopic = 'deepjudge' | 'imanage' | 'identity' | 'indexing' | 'cocounsel' | 'ticketing';

export const RAPID_TOPICS: Record<RapidTopic, string> = {
  deepjudge: 'DeepJudge search and filters',
  imanage: 'iManage security',
  identity: 'SSO and Entra ID',
  indexing: 'Indexing and connectors',
  cocounsel: 'CoCounsel and AI tools',
  ticketing: 'Ticketing and support',
};

export interface RapidQuestion {
  id: string;
  topic: RapidTopic;
  question: string;
  /** A 15–30 second spoken answer. */
  answer: string;
  /** Key words the answer should hit (self-check). */
  keys: string[];
}

// ---------- Private (uploaded) content shapes ----------

export interface PrivatePitch {
  /** Keyed by PITCH_SECTIONS id. */
  sections: Record<string, string>;
}

export interface PrivatePlan306090 {
  headline?: string;
  d30: string[];
  d60: string[];
  d90: string[];
}

export interface PrivateAsk {
  questions: { q: string; why?: string }[];
}

/** Who plays the role plays (e.g. the interviewer's first name). */
export interface PrivateInterviewer {
  name: string;
  note?: string;
}
