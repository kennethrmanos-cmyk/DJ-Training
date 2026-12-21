import type { InterviewQuestion } from '../content/interview/types';
import type { Progress } from './types';
import type { ActivityRef } from './session';
import { getEntry, setEntry } from './progress';

export const answerKey = (id: string) => `answer-${id}`;
export const starKey = (id: string) => `star:${id}`;

export function rateDrill(p: Progress, id: string, rating: number, answer?: string, now = Date.now()): Progress {
  let n = setEntry(p, 'interview', id, { rating: Math.max(1, Math.min(5, Math.round(rating))) }, now);
  if (answer !== undefined) n = setEntry(n, 'notes', answerKey(id), answer, now);
  return n;
}

export function ratingFor(p: Progress, id: string): number | null {
  return getEntry(p, 'interview', id)?.rating ?? null;
}

/** Next interview drill: unrated questions first (DeepJudge ones first), then the lowest-rated. */
export function nextDrillRef(p: Progress, questions: InterviewQuestion[]): ActivityRef | null {
  const pool = questions.filter((q) => !q.firmOnly);
  if (!pool.length) return null;
  const score = (q: InterviewQuestion) => (ratingFor(p, q.id) ?? 0) * 10 + (q.deepjudge ? 0 : 1);
  const q = [...pool].sort((a, b) => score(a) - score(b))[0];
  return { title: `Interview drill: ${q.question}`, route: `/interview/q/${q.id}`, minutes: 5, area: 'interview' };
}
