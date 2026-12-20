import type { Area, Progress, ReviewItem, ScoreRecord } from './types';
import { getEntry, liveEntries, setEntry } from './progress';

// ---------- XP and ranks ----------
// XP is calculated from progress, not stored, so it can never double-count
// after a sync or drift out of step with what you've actually done.

export const XP = {
  lesson: 20,
  quizMax: 50, // scaled by best score
  ticketMax: 100, // scaled by best score
  cardPerBox: 3, // a card in box 5 is worth 12
  interviewAttempt: 10,
  interviewPerPoint: 5, // self-rating 1-5
  resource: 10,
  badge: 100,
};

export function totalXp(p: Progress): number {
  let xp = 0;
  xp += liveEntries(p, 'lessons').filter(([, done]) => done).length * XP.lesson;
  for (const [, q] of liveEntries(p, 'quizzes')) xp += Math.round(q.best * XP.quizMax);
  for (const [, t] of liveEntries(p, 'tickets')) xp += Math.round(t.best * XP.ticketMax);
  for (const [, c] of liveEntries(p, 'cards')) xp += Math.max(0, c.box - 1) * XP.cardPerBox;
  for (const [, r] of liveEntries(p, 'interview')) xp += XP.interviewAttempt + r.rating * XP.interviewPerPoint;
  xp += liveEntries(p, 'resources').filter(([, d]) => d).length * XP.resource;
  xp += liveEntries(p, 'badges').filter(([, b]) => b).length * XP.badge;
  return xp;
}

export const RANKS = [
  { name: 'Trainee', min: 0 },
  { name: 'Tier 1 Analyst', min: 400 },
  { name: 'Platform Admin', min: 1200 },
  { name: 'Go-To Expert', min: 2500 },
  { name: 'Interview Ready', min: 4000 },
] as const;

export interface RankInfo {
  name: string;
  index: number;
  xp: number;
  next: { name: string; min: number } | null;
  /** 0..1 progress from this rank to the next (1 at the top rank). */
  toNext: number;
}

export function rankFor(xp: number): RankInfo {
  let index = 0;
  RANKS.forEach((r, i) => {
    if (xp >= r.min) index = i;
  });
  const cur = RANKS[index];
  const next = RANKS[index + 1] ?? null;
  const toNext = next ? (xp - cur.min) / (next.min - cur.min) : 1;
  return { name: cur.name, index, xp, next, toNext: Math.min(1, Math.max(0, toNext)) };
}

// ---------- Quizzes ----------

export const PASS_MARK = 0.8;
const HOUR = 3_600_000;
export const REVIEW_DELAY = 12 * HOUR; // missed questions come back in a later session

export interface QuizResult {
  correct: number;
  total: number;
  pct: number; // 0..1
  missed: string[];
  passed: boolean;
}

/** answers: questionId -> chosen option index; key: questionId -> correct option index. */
export function scoreQuiz(answers: Record<string, number>, key: Record<string, number>): QuizResult {
  const ids = Object.keys(key);
  const missed = ids.filter((id) => answers[id] !== key[id]);
  const total = ids.length;
  const correct = total - missed.length;
  const pct = total === 0 ? 0 : correct / total;
  return { correct, total, pct, missed, passed: pct >= PASS_MARK };
}

/**
 * Saves a quiz attempt: keeps the best score, queues missed questions for
 * spaced review, clears review items answered correctly, and awards a badge
 * when a checkpoint is passed.
 */
export function recordQuiz(
  p: Progress,
  quizId: string,
  area: Area,
  result: QuizResult,
  questionIds: string[],
  opts: { checkpointBadge?: string; now?: number } = {},
): Progress {
  const now = opts.now ?? Date.now();
  const prev = getEntry(p, 'quizzes', quizId);
  const rec: ScoreRecord = {
    best: Math.max(prev?.best ?? 0, result.pct),
    last: result.pct,
    attempts: (prev?.attempts ?? 0) + 1,
    area,
  };
  let next = setEntry(p, 'quizzes', quizId, rec, now);
  next = applyReview(next, area, questionIds, result.missed, now);
  if (opts.checkpointBadge && result.passed) next = setEntry(next, 'badges', opts.checkpointBadge, true, now);
  return next;
}

/** Updates the spaced-review queue after answering a set of questions. */
export function applyReview(p: Progress, area: Area, questionIds: string[], missed: string[], now = Date.now()): Progress {
  let next = p;
  const missedSet = new Set(missed);
  for (const id of questionIds) {
    const prev = getEntry(next, 'review', id);
    if (missedSet.has(id)) {
      const item: ReviewItem = { due: now + REVIEW_DELAY, misses: (prev?.misses ?? 0) + 1, cleared: false, area };
      next = setEntry(next, 'review', id, item, now);
    } else if (prev && !prev.cleared) {
      next = setEntry(next, 'review', id, { ...prev, cleared: true }, now);
    }
  }
  return next;
}

/** Missed questions that are due to come back, oldest first. */
export function dueReviewIds(p: Progress, now = Date.now()): string[] {
  return liveEntries(p, 'review')
    .filter(([, r]) => !r.cleared && r.due <= now)
    .sort((a, b) => a[1].due - b[1].due)
    .map(([id]) => id);
}

// ---------- Weakest area ----------

export const AREA_LABELS: Record<Area, string> = {
  deepjudge: 'DeepJudge',
  support: 'Tier 1 support & ticketing',
  interview: 'Interview prep',
  tech: 'Law firm tech stack',
  legal: 'Legal & insurance defense',
};

// Tie-break order: DeepJudge first because it's the heart of the job.
export const AREA_PRIORITY: Area[] = ['deepjudge', 'support', 'interview', 'tech', 'legal'];

export interface AreaScore {
  area: Area;
  score: number; // 0..1, 0 when untouched
  samples: number;
}

/** Card id prefixes tell us which area a flashcard belongs to. */
export function areaOfCard(cardId: string): Area {
  if (cardId.startsWith('dj-')) return 'deepjudge';
  if (cardId.startsWith('legal-')) return 'legal';
  if (cardId.startsWith('tech-')) return 'tech';
  if (cardId.startsWith('support-')) return 'support';
  return 'interview';
}

export function areaScores(p: Progress): AreaScore[] {
  const sums: Record<Area, { total: number; n: number }> = {
    deepjudge: { total: 0, n: 0 },
    legal: { total: 0, n: 0 },
    tech: { total: 0, n: 0 },
    support: { total: 0, n: 0 },
    interview: { total: 0, n: 0 },
  };
  const add = (area: Area, v: number) => {
    sums[area].total += v;
    sums[area].n += 1;
  };
  for (const [, q] of liveEntries(p, 'quizzes')) add(q.area, q.last);
  // Tickets count double: the Ticket Desk is the closest thing to the real job.
  for (const [, t] of liveEntries(p, 'tickets')) {
    add(t.area, t.last);
    add(t.area, t.last);
  }
  for (const [id, c] of liveEntries(p, 'cards')) add(areaOfCard(id), Math.min(1, (c.box - 1) / 3));
  for (const [, r] of liveEntries(p, 'interview')) add('interview', (r.rating - 1) / 4);
  return AREA_PRIORITY.map((area) => ({
    area,
    score: sums[area].n ? sums[area].total / sums[area].n : 0,
    samples: sums[area].n,
  }));
}

export function weakestArea(p: Progress): AreaScore {
  const scores = areaScores(p);
  // Sort by score; ties keep AREA_PRIORITY order (Array.sort is stable).
  return [...scores].sort((a, b) => a.score - b.score)[0];
}
