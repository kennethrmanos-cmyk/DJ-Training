import { describe, expect, it } from 'vitest';
import { buildPlan } from './planner';
import type { PlanItem } from '../content/types';

const item = (id: string, minutes: number, priority: 1 | 2 | 3, extra: Partial<PlanItem> = {}): PlanItem => ({
  id,
  title: id,
  area: 'deepjudge',
  minutes,
  priority,
  device: 'phone',
  route: '/',
  phase: 1,
  ...extra,
});

describe('buildPlan', () => {
  const items = [
    item('a', 30, 1),
    item('b', 30, 3),
    item('c', 30, 1),
    item('mock', 60, 1, { fixedDate: '2030-01-14' }),
  ];

  it('schedules days from today to the last study day, in order', () => {
    const plan = buildPlan({ today: '2026-12-25', items, done: new Set(), statuses: {}, dailyMinutes: 30 });
    expect(plan.days.map((d) => d.date)).toEqual(['2026-12-25', '2030-01-12', '2030-01-13', '2030-01-14']);
    expect(plan.days[0].items.map((i) => i.id)).toEqual(['a']);
    // the last three days are focus days (15 min of catch-up room), so the priority-3 item doesn't fit.
    expect(plan.days[1].items.map((i) => i.id)).toEqual(['c']);
    expect(plan.days[3].items.map((i) => i.id)).toContain('mock');
    expect(plan.atRisk.map((i) => i.id)).toEqual(['b']);
  });

  it('rebalances when a day is skipped, dropping low-priority work first', () => {
    const plan = buildPlan({
      today: '2026-12-25',
      items,
      done: new Set(),
      statuses: { '2026-12-25': 'traveling', '2030-01-12': 'no-time' },
      dailyMinutes: 30,
    });
    expect(plan.days[0].items).toEqual([]);
    expect(plan.days[1].items).toEqual([]);
    // Only the focus days remain (15 min of spare room each): priority 3 goes first.
    expect(plan.atRisk.map((i) => i.id)).toContain('b');
    expect(plan.days.flatMap((d) => d.items.map((i) => i.id))).toContain('mock');
  });

  it('leaves finished items out and treats short days as 20 minutes', () => {
    const plan = buildPlan({
      today: '2026-12-25',
      items,
      done: new Set(['a']),
      statuses: { '2026-12-25': 'short' },
      dailyMinutes: 60,
    });
    expect(plan.days[0].capacity).toBe(20);
    expect(plan.days.flatMap((d) => d.items.map((i) => i.id))).not.toContain('a');
  });

  it('returns no days after the plan ends', () => {
    expect(buildPlan({ today: '2026-12-30', items, done: new Set(), statuses: {}, dailyMinutes: 30 }).days).toEqual([]);
  });
});
