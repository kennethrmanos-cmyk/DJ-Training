// Ticket Desk types. Every ticket, person and matter is fictional.

export type Priority = 'P1' | 'P2' | 'P3' | 'P4';

/** [choice text, points 0-10, feedback] */
export type Choice = [text: string, points: number, feedback: string];

export interface Ticket {
  id: string;
  subject: string;
  from: { name: string; role: string; office: string };
  channel: 'Email' | 'Teams' | 'Phone' | 'Portal';
  body: string;
  /** DeepJudge-specific (at least 70% of tickets). */
  deepjudge: boolean;
  /** The right answer, shown after triage. */
  category: string;
  priority: Priority;
  /** Decision 1: category and priority. */
  triage: Choice[];
  /** Decision 2: first action. */
  first: Choice[];
  /** Decision 3: resolve, escalate or route (and to whom). */
  resolve: Choice[];
  modelNote: string;
  /** Key points a good note covers (self-checked). */
  notePoints: string[];
  /** Lessons to review if this ticket goes badly. */
  lessons: { label: string; route: string }[];
}
