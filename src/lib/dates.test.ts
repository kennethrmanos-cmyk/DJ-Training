import { describe, expect, it } from 'vitest';
import { countdown, planWindow, targetFrom } from './dates';

describe('interview date and plan window', () => {
  it('prefers the private profile time, then the Settings date', () => {
    expect(targetFrom('2030-03-09T15:00:00-05:00', '2030-01-01')).toBe(Date.parse('2030-03-09T15:00:00-05:00'));
    expect(new Date(targetFrom(undefined, '2030-03-09')!).getDate()).toBe(9);
    expect(targetFrom(undefined, 'not a date')).toBeNull();
    expect(targetFrom()).toBeNull();
  });

  it('ends the plan the day before the interview, with three focus days', () => {
    const w = planWindow(new Date(2030, 2, 9, 15).getTime(), '2030-03-01');
    expect(w.end).toBe('2030-03-08');
    expect(w.focusDays).toEqual(['2030-03-06', '2030-03-07', '2030-03-08']);
  });

  it('covers two weeks when no date is set', () => {
    expect(planWindow(null, '2030-03-01').end).toBe('2030-03-14');
  });

  it('counts down to the target', () => {
    const t = Date.parse('2030-03-09T15:00:00Z');
    expect(countdown(t - 26 * 3600_000 - 5 * 60_000, t)).toEqual({ days: 1, hours: 2, minutes: 5, past: false });
    expect(countdown(t + 1, t).past).toBe(true);
  });
});
