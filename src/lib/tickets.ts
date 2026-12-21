import type { Choice, Priority, Ticket } from '../content/tickets/types';
import type { Progress, ScoreRecord } from './types';
import type { ActivityRef } from './session';
import { getEntry, setEntry } from './progress';

// Ticket Desk logic: scoring one ticket, building and running a shift on a
// simulated clock, and the end-of-shift report card.

export const DECISIONS = [
  { key: 'triage', label: 'Category and priority' },
  { key: 'first', label: 'First action' },
  { key: 'resolve', label: 'Resolve, escalate or route' },
] as const;
export type DecisionKey = (typeof DECISIONS)[number]['key'];

export const bestPoints = (choices: Choice[]) => Math.max(...choices.map((c) => c[1]));

/** Ticket score 0..1: decisions are 85%, the closing note 15%. */
export function ticketScore(t: Ticket, picks: number[], notePct: number): number {
  const got = DECISIONS.reduce((s, d, i) => s + (t[d.key][picks[i]]?.[1] ?? 0), 0);
  const max = DECISIONS.reduce((s, d) => s + bestPoints(t[d.key]), 0);
  const pct = 0.85 * (max ? got / max : 0) + 0.15 * Math.min(1, Math.max(0, notePct));
  return Math.round(pct * 100) / 100;
}

export function recordTicket(p: Progress, id: string, score: number, now = Date.now()): Progress {
  const prev = getEntry(p, 'tickets', id);
  const rec: ScoreRecord = {
    best: Math.max(prev?.best ?? 0, score),
    last: score,
    attempts: (prev?.attempts ?? 0) + 1,
    area: 'deepjudge',
  };
  return setEntry(p, 'tickets', id, rec, now);
}

/** First-response targets in minutes. The firm standard is 24 hours for everything. */
export const RESPONSE_TARGET: Record<Priority, number> = { P1: 15, P2: 60, P3: 24 * 60, P4: 24 * 60 };
export const PRIORITY_RANK: Record<Priority, number> = { P1: 0, P2: 1, P3: 2, P4: 3 };

// ---------- Shifts ----------

export const SHIFT_START = 8 * 60 + 30; // 8:30 AM, in minutes after midnight
export const SHIFT_END = 17 * 60; // 5:00 PM
export const HANDLE_MINUTES = 40; // simulated time to work one ticket
export const SHIFT_SIZE = 8;

export interface ShiftTicket {
  id: string;
  /** Minutes after 8:30 that the ticket arrives. */
  arrives: number;
  openedAt?: number;
  done?: { score: number; picks: number[]; notePct: number };
}

export interface ShiftState {
  id: string;
  /** Minutes after 8:30 on the simulated clock. */
  clock: number;
  tickets: ShiftTicket[];
  /** Times you opened another ticket while a P1 sat in the queue. */
  p1Skipped: number;
  finished: boolean;
}

export function clockLabel(minutesAfterStart: number): string {
  const t = SHIFT_START + Math.round(minutesAfterStart);
  const h = Math.floor(t / 60);
  const m = t % 60;
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
}

function shuffle<T>(xs: T[], rng: () => number): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Picks tickets for a shift: at least 70% DeepJudge, at most one P1, and
 * tickets you haven't mastered first. Arrivals spread from 8:30 to about 1:30.
 */
export function buildShift(all: Ticket[], best: (id: string) => number, rng = Math.random, size = SHIFT_SIZE): ShiftState {
  const order = (xs: Ticket[]) => shuffle(xs, rng).sort((a, b) => best(a.id) - best(b.id));
  const djTarget = Math.ceil(size * 0.7);
  const dj = order(all.filter((t) => t.deepjudge));
  const other = order(all.filter((t) => !t.deepjudge));
  const picked: Ticket[] = [];
  let p1 = 0;
  const take = (pool: Ticket[], n: number) => {
    for (const t of pool) {
      if (picked.length >= size || n <= 0) break;
      if (picked.includes(t)) continue;
      if (t.priority === 'P1' && p1 >= 1) continue;
      if (t.priority === 'P1') p1++;
      picked.push(t);
      n--;
    }
  };
  take(dj, djTarget);
  take(other, size - picked.length);
  take(dj, size - picked.length); // top up if there weren't enough others
  const span = 5 * 60; // last arrival around 1:30, so a queue builds up
  const slots = picked.map((_, i) => Math.round((i * span) / Math.max(1, picked.length - 1) + (i ? rng() * 20 - 10 : 0)));
  const tickets = shuffle(picked, rng).map((t, i) => ({ id: t.id, arrives: Math.max(0, slots[i]) }));
  tickets.sort((a, b) => a.arrives - b.arrives);
  return { id: `shift-${Date.now()}`, clock: 0, tickets, p1Skipped: 0, finished: false };
}

/** Tickets that have arrived and aren't done, P1 first, then oldest. */
export function queue(s: ShiftState, byId: Record<string, Ticket>): ShiftTicket[] {
  return s.tickets
    .filter((t) => t.arrives <= s.clock && !t.done)
    .sort((a, b) => PRIORITY_RANK[byId[a.id].priority] - PRIORITY_RANK[byId[b.id].priority] || a.arrives - b.arrives);
}

export function nextArrival(s: ShiftState): number | null {
  const later = s.tickets.filter((t) => t.arrives > s.clock && !t.done).map((t) => t.arrives);
  return later.length ? Math.min(...later) : null;
}

export function openTicket(s: ShiftState, id: string, byId: Record<string, Ticket>): ShiftState {
  const st = s.tickets.find((t) => t.id === id);
  if (!st || st.openedAt !== undefined) return s;
  const skipped =
    byId[id].priority !== 'P1' && queue(s, byId).some((t) => t.id !== id && byId[t.id].priority === 'P1' && t.openedAt === undefined);
  return {
    ...s,
    p1Skipped: s.p1Skipped + (skipped ? 1 : 0),
    tickets: s.tickets.map((t) => (t.id === id ? { ...t, openedAt: Math.max(s.clock, t.arrives) } : t)),
  };
}

export function completeTicket(s: ShiftState, id: string, done: ShiftTicket['done']): ShiftState {
  const tickets = s.tickets.map((t) => (t.id === id ? { ...t, done } : t));
  const clock = s.clock + HANDLE_MINUTES;
  return { ...s, tickets, clock, finished: tickets.every((t) => t.done) };
}

export function waitForNext(s: ShiftState): ShiftState {
  const n = nextArrival(s);
  return n === null ? s : { ...s, clock: Math.max(s.clock, n) };
}

// ---------- Report card ----------

export interface ReportCard {
  score: number; // 0..1, after any P1 penalty
  handled: number;
  avgQuality: number; // average ticket score 0..1
  decisionAvg: Record<DecisionKey, number>;
  noteAvg: number;
  responses: { id: string; subject: string; priority: Priority; waited: number; target: number; met: boolean }[];
  strengths: string[];
  review: { subject: string; decision: string; best: string; lessons: Ticket['lessons'] }[];
  p1Skipped: number;
}

export function reportCard(s: ShiftState, byId: Record<string, Ticket>): ReportCard {
  const done = s.tickets.filter((t) => t.done);
  const avgQuality = done.length ? done.reduce((a, t) => a + t.done!.score, 0) / done.length : 0;
  const decisionAvg = Object.fromEntries(
    DECISIONS.map((d, i) => [
      d.key,
      done.length ? done.reduce((a, t) => a + (byId[t.id][d.key][t.done!.picks[i]]?.[1] ?? 0) / bestPoints(byId[t.id][d.key]), 0) / done.length : 0,
    ]),
  ) as Record<DecisionKey, number>;
  const noteAvg = done.length ? done.reduce((a, t) => a + t.done!.notePct, 0) / done.length : 0;
  const responses = done.map((t) => {
    const tk = byId[t.id];
    const waited = Math.max(0, (t.openedAt ?? t.arrives) - t.arrives);
    return { id: t.id, subject: tk.subject, priority: tk.priority, waited, target: RESPONSE_TARGET[tk.priority], met: waited <= RESPONSE_TARGET[tk.priority] };
  });
  const missedTargets = responses.filter((r) => !r.met).length;
  const penalty = 0.05 * (s.p1Skipped + missedTargets);
  const score = Math.max(0, Math.round((avgQuality - penalty) * 100) / 100);

  const labels: Record<DecisionKey, string> = { triage: 'Triage (category and priority)', first: 'First actions', resolve: 'Resolve / escalate / route decisions' };
  const strengths = DECISIONS.filter((d) => decisionAvg[d.key] >= 0.85).map((d) => labels[d.key]);
  if (noteAvg >= 0.8) strengths.push('Closing notes');
  if (responses.length && responses.every((r) => r.met) && s.p1Skipped === 0) strengths.push('Response times and working P1s first');

  const review: ReportCard['review'] = [];
  for (const t of done) {
    const tk = byId[t.id];
    DECISIONS.forEach((d, i) => {
      const pick = tk[d.key][t.done!.picks[i]];
      const top = tk[d.key].find((c) => c[1] === bestPoints(tk[d.key]))!;
      if (!pick || pick[1] < top[1]) review.push({ subject: tk.subject, decision: d.label, best: top[0], lessons: tk.lessons });
    });
  }
  return { score, handled: done.length, avgQuality, decisionAvg, noteAvg, responses, strengths, review, p1Skipped: s.p1Skipped };
}

// ---------- Saving the shift and session hooks ----------

export const SHIFT_NOTE_KEY = 'ticket-shift';

export function loadShift(p: Progress): ShiftState | null {
  const raw = getEntry(p, 'notes', SHIFT_NOTE_KEY);
  if (!raw) return null;
  try {
    const s = JSON.parse(raw) as ShiftState;
    return Array.isArray(s.tickets) ? s : null;
  } catch {
    return null;
  }
}

export function saveShift(p: Progress, s: ShiftState | null, now = Date.now()): Progress {
  return setEntry(p, 'notes', SHIFT_NOTE_KEY, s ? JSON.stringify(s) : '', now);
}

export function nextTicketRef(p: Progress, all: Ticket[]): ActivityRef | null {
  const pick = [...all].filter((t) => t.deepjudge).sort((a, b) => (getEntry(p, 'tickets', a.id)?.best ?? -1) - (getEntry(p, 'tickets', b.id)?.best ?? -1))[0];
  return pick ? { title: `Ticket: ${pick.subject}`, route: `/tickets/t/${pick.id}`, minutes: 8, area: 'deepjudge' } : null;
}

export function shiftRef(): ActivityRef {
  return { title: 'Ticket Desk shift (8 tickets)', route: '/tickets/shift', minutes: 35, area: 'deepjudge' };
}
