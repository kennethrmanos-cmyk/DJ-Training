// Interview: Tuesday, interview day, 2026, 3:00 PM Eastern (EST = UTC-5).
export const INTERVIEW_AT = Date.parse('2030-01-15T15:00:00-05:00');
export const PLAN_END = '2030-01-14'; // last study day (the day before the interview)
// The last three days before the interview are focus days: role plays, technical
// rapid-fire and the tech-admin answer (focus day 1), then the mock interview (the last two days).
// Their pinned items come first; only a little catch-up time is added.
export const MOCK_DAYS = ['2030-01-12', '2030-01-13', '2030-01-14'];

/** Local calendar date as YYYY-MM-DD. */
export function isoDate(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function addDays(iso: string, n: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d + n);
  return isoDate(dt);
}

/** Every date from `from` to `to`, inclusive. */
export function dateRange(from: string, to: string): string[] {
  const out: string[] = [];
  for (let d = from; d <= to; d = addDays(d, 1)) out.push(d);
  return out;
}

export function prettyDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
}

export interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  past: boolean;
}

export function countdown(now = Date.now(), target = INTERVIEW_AT): Countdown {
  const ms = target - now;
  if (ms <= 0) return { days: 0, hours: 0, minutes: 0, past: true };
  const mins = Math.floor(ms / 60_000);
  return { days: Math.floor(mins / 1440), hours: Math.floor((mins % 1440) / 60), minutes: mins % 60, past: false };
}
