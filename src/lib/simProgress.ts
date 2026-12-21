import type { Challenge, FixPuzzle } from '../content/simulator/types';
import type { Progress, ScoreRecord } from './types';
import type { ActivityRef } from './session';
import { getEntry, setEntry } from './progress';
import { PASS_MARK } from './scoring';

// Simulator results are stored with the quizzes (area DeepJudge), so they
// count toward XP and area scores without changing the sync format.

export const challengeKey = (c: Challenge) => `sim-${c.id}`;
export const puzzleKey = (p: FixPuzzle) => `fix-${p.id}`;
export const SIM_BADGE = 'badge-search-pro';

export function recordSim(p: Progress, key: string, pct: number, now = Date.now()): Progress {
  const prev = getEntry(p, 'quizzes', key);
  const rec: ScoreRecord = {
    best: Math.max(prev?.best ?? 0, pct),
    last: pct,
    attempts: (prev?.attempts ?? 0) + 1,
    area: 'deepjudge',
  };
  return setEntry(p, 'quizzes', key, rec, now);
}

export function bestScore(p: Progress, key: string): number | null {
  const e = getEntry(p, 'quizzes', key);
  return e ? e.best : null;
}

/** Earns the Search Pro badge once every challenge scores 80%+. */
export function withSimBadge(p: Progress, challenges: Challenge[], now = Date.now()): Progress {
  const all = challenges.every((c) => (bestScore(p, challengeKey(c)) ?? 0) >= PASS_MARK);
  return all && !getEntry(p, 'badges', SIM_BADGE) ? setEntry(p, 'badges', SIM_BADGE, true, now) : p;
}

/** The next simulator activity: an unpassed challenge, then an unsolved puzzle. */
export function nextSimRef(p: Progress, challenges: Challenge[], puzzles: FixPuzzle[]): ActivityRef | null {
  const c = challenges.find((x) => (bestScore(p, challengeKey(x)) ?? 0) < PASS_MARK);
  if (c) return { title: `Search Challenge: ${c.title}`, route: `/simulator/challenge/${c.id}`, minutes: 5, area: 'deepjudge' };
  const f = puzzles.find((x) => (bestScore(p, puzzleKey(x)) ?? 0) < 1);
  if (f) return { title: `Fix my search: ${f.title}`, route: `/simulator/fix/${f.id}`, minutes: 3, area: 'deepjudge' };
  return null;
}
