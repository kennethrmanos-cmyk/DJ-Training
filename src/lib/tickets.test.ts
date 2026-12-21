import { describe, expect, it } from 'vitest';
import { tickets } from '../content/tickets/tickets';
import type { Ticket } from '../content/tickets/types';
import { emptyProgress } from './progress';
import {
  DECISIONS,
  bestPoints,
  buildShift,
  clockLabel,
  completeTicket,
  loadShift,
  openTicket,
  queue,
  reportCard,
  saveShift,
  ticketScore,
  waitForNext,
} from './tickets';

const byId = Object.fromEntries(tickets.map((t) => [t.id, t])) as Record<string, Ticket>;
const bestPicks = (t: Ticket) => DECISIONS.map((d) => t[d.key].findIndex((c) => c[1] === bestPoints(t[d.key])));
function seeded(seed: number) {
  return () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}

describe('ticket content', () => {
  it('has 30+ tickets, unique ids, at least 70% DeepJudge', () => {
    expect(tickets.length).toBeGreaterThanOrEqual(30);
    expect(new Set(tickets.map((t) => t.id)).size).toBe(tickets.length);
    expect(tickets.filter((t) => t.deepjudge).length / tickets.length).toBeGreaterThanOrEqual(0.7);
  });
  it('every decision has one clear best answer worth 10', () => {
    for (const t of tickets) {
      for (const d of DECISIONS) {
        const choices = t[d.key];
        expect(choices.length, `${t.id} ${d.key}`).toBeGreaterThanOrEqual(3);
        expect(bestPoints(choices), `${t.id} ${d.key}`).toBe(10);
        expect(choices.filter((c) => c[1] === 10).length, `${t.id} ${d.key}`).toBe(1);
      }
      expect(t.notePoints.length).toBeGreaterThan(0);
    }
  });
});

describe('scoring', () => {
  it('best answers and a full note score 100%', () => {
    const t = tickets[0];
    expect(ticketScore(t, bestPicks(t), 1)).toBe(1);
    expect(ticketScore(t, bestPicks(t), 0)).toBe(0.85);
  });
});

describe('shifts', () => {
  it('builds 8 tickets, at least 70% DeepJudge, at most one P1, in arrival order', () => {
    for (let seed = 1; seed < 30; seed++) {
      const s = buildShift(tickets, () => 0, seeded(seed));
      expect(s.tickets).toHaveLength(8);
      const tk = s.tickets.map((x) => byId[x.id]);
      expect(tk.filter((t) => t.deepjudge).length).toBeGreaterThanOrEqual(6);
      expect(tk.filter((t) => t.priority === 'P1').length).toBeLessThanOrEqual(1);
      expect(s.tickets[0].arrives).toBe(0);
      const arr = s.tickets.map((x) => x.arrives);
      expect([...arr].sort((a, b) => a - b)).toEqual(arr);
      expect(Math.max(...arr)).toBeLessThanOrEqual(7 * 60 + 10);
    }
  });
  it('prefers tickets you have not mastered', () => {
    const mastered = new Set(tickets.filter((t) => t.deepjudge).slice(0, 10).map((t) => t.id));
    const s = buildShift(tickets, (id) => (mastered.has(id) ? 1 : 0), seeded(3));
    expect(s.tickets.filter((t) => mastered.has(t.id))).toHaveLength(0);
  });
  it('runs the clock, sorts P1 first and flags a skipped P1', () => {
    let s = {
      id: 's',
      clock: 0,
      p1Skipped: 0,
      finished: false,
      tickets: [
        { id: 'results-junk', arrives: 0 },
        { id: 'walled-results', arrives: 0 },
        { id: 'no-emails', arrives: 120 },
      ],
    };
    expect(queue(s, byId).map((t) => t.id)).toEqual(['walled-results', 'results-junk']);
    s = openTicket(s, 'results-junk', byId);
    expect(s.p1Skipped).toBe(1);
    s = completeTicket(s, 'results-junk', { score: 1, picks: bestPicks(byId['results-junk']), notePct: 1 });
    expect(s.clock).toBe(40);
    s = openTicket(s, 'walled-results', byId);
    s = completeTicket(s, 'walled-results', { score: 1, picks: bestPicks(byId['walled-results']), notePct: 1 });
    expect(queue(s, byId)).toHaveLength(0);
    s = waitForNext(s);
    expect(s.clock).toBe(120);
    s = openTicket(s, 'no-emails', byId);
    s = completeTicket(s, 'no-emails', { score: 0.5, picks: [1, 1, 1], notePct: 0 });
    expect(s.finished).toBe(true);

    const r = reportCard(s, byId);
    expect(r.handled).toBe(3);
    // The P1 waited 40 minutes (target 15) and one P1 was skipped: two 5% penalties.
    expect(r.responses.find((x) => x.id === 'walled-results')!.met).toBe(false);
    expect(r.score).toBeCloseTo((1 + 1 + 0.5) / 3 - 0.1, 2);
    expect(r.review.filter((x) => x.subject === byId['no-emails'].subject)).toHaveLength(3);
  });
  it('labels the clock', () => {
    expect(clockLabel(0)).toBe('8:30 AM');
    expect(clockLabel(210)).toBe('12:00 PM');
    expect(clockLabel(510)).toBe('5:00 PM');
  });
  it('saves and loads a shift in progress', () => {
    const s = buildShift(tickets, () => 0, seeded(5));
    const p = saveShift(emptyProgress(), s);
    expect(loadShift(p)).toEqual(s);
    expect(loadShift(saveShift(p, null))).toBeNull();
  });
});
