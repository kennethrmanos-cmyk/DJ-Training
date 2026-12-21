// The interview date is private: it comes from the uploaded profile or from
// Settings (targetDate). With neither, the study plan covers the next two weeks.

/** Days before the interview that are "focus days" (role plays, rapid-fire, mock interview). */
export const FOCUS_DAYS = 3;
export const DEFAULT_PLAN_DAYS = 14;

/** Interview moment in ms from a private ISO date-time, or a YYYY-MM-DD target date (9 AM local). */
export function targetFrom(interviewAt?: string, targetDate?: string): number | null {
  const t = interviewAt ? Date.parse(interviewAt) : NaN;
  if (!Number.isNaN(t)) return t;
  if (targetDate && /^\d{4}-\d{2}-\d{2}$/.test(targetDate)) {
    const [y, m, d] = targetDate.split('-').map(Number);
    return new Date(y, m - 1, d, 9).getTime();
  }
  return null;
}

export interface PlanWindow {
  /** Last study day: the day before the interview. */
  end: string;
  /** The final FOCUS_DAYS study days, earliest first. */
  focusDays: string[];
}

export function planWindow(target: number | null, today: string): PlanWindow {
  const interviewDay = target !== null ? isoDate(new Date(target)) : addDays(today, DEFAULT_PLAN_DAYS);
  const end = addDays(interviewDay, -1);
  const focusDays = Array.from({ length: FOCUS_DAYS }, (_, i) => addDays(end, i - FOCUS_DAYS + 1));
  return { end, focusDays };
}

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

export function countdown(now: number, target: number): Countdown {
  const ms = target - now;
  if (ms <= 0) return { days: 0, hours: 0, minutes: 0, past: true };
  const mins = Math.floor(ms / 60_000);
  return { days: Math.floor(mins / 1440), hours: Math.floor((mins % 1440) / 60), minutes: mins % 60, past: false };
}
