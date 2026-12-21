import type { RolePlay, RpNode } from '../content/interview/types';
import type { Progress } from './types';
import type { ActivityRef } from './session';
import { getEntry, setEntry } from './progress';

// Role plays are scored like quizzes: points earned ÷ (10 × replies given).
// Results go in `quizzes` under the role play's id, area "interview".

export function nodeById(rp: RolePlay): Record<string, RpNode> {
  return Object.fromEntries(rp.nodes.map((n) => [n.id, n]));
}

export function rolePlayScore(points: number[]): number {
  return points.length ? points.reduce((a, b) => a + b, 0) / (10 * points.length) : 0;
}

/** The node ids visited when you always pick the best answer. */
export function bestPath(rp: RolePlay): string[] {
  const byId = nodeById(rp);
  const path: string[] = [];
  let cur: string | null = rp.start;
  while (cur && !path.includes(cur)) {
    path.push(cur);
    const best: RpNode['choices'][number] | undefined = byId[cur]?.choices.find((c) => c[1] === 10);
    cur = best ? best[3] : null;
  }
  return path;
}

export function recordRolePlay(p: Progress, id: string, score: number, now = Date.now()): Progress {
  const prev = getEntry(p, 'quizzes', id);
  return setEntry(p, 'quizzes', id, { best: Math.max(prev?.best ?? 0, score), last: score, attempts: (prev?.attempts ?? 0) + 1, area: 'interview' }, now);
}

export function rolePlayBest(p: Progress, id: string): number | null {
  return getEntry(p, 'quizzes', id)?.best ?? null;
}

/** Unplayed role plays first, then the lowest best score. */
export function nextRolePlayRef(p: Progress, list: RolePlay[]): ActivityRef | null {
  const rp = [...list].sort((a, b) => (rolePlayBest(p, a.id) ?? -1) - (rolePlayBest(p, b.id) ?? -1))[0];
  return rp ? { title: `Role play: ${rp.title}`, route: `/interview/roleplay/${rp.id}`, minutes: 8, area: 'interview' } : null;
}

// ---------- Technical rapid-fire ----------

export const RAPID_QUIZ = 'rapid-fire';
export const RAPID_MISSED_KEY = 'rapid-missed';

/** marks: question id → 1 (got it), 0.5 (partly), 0 (missed). */
export function rapidScore(marks: Record<string, number>): number {
  const v = Object.values(marks);
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0;
}

export function loadRapidMissed(p: Progress): string[] {
  try {
    const v = JSON.parse(getEntry(p, 'notes', RAPID_MISSED_KEY) ?? '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

/** Saves a round: best/last score, and which questions still need work. */
export function recordRapid(p: Progress, marks: Record<string, number>, now = Date.now()): Progress {
  const score = rapidScore(marks);
  const prev = getEntry(p, 'quizzes', RAPID_QUIZ);
  let n = setEntry(p, 'quizzes', RAPID_QUIZ, { best: Math.max(prev?.best ?? 0, score), last: score, attempts: (prev?.attempts ?? 0) + 1, area: 'interview' }, now);
  const missed = new Set(loadRapidMissed(p));
  for (const [id, m] of Object.entries(marks)) {
    if (m < 1) missed.add(id);
    else missed.delete(id);
  }
  n = setEntry(n, 'notes', RAPID_MISSED_KEY, JSON.stringify([...missed]), now);
  return n;
}

export function rapidRef(): ActivityRef {
  return { title: 'Technical rapid-fire (10 questions, out loud)', route: '/interview/rapid?n=10', minutes: 8, area: 'interview' };
}
