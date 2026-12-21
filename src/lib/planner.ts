import type { PlanItem } from '../content/types';
import type { DayStatus } from './types';
import { dateRange } from './dates';

// Builds the day-by-day study plan from today to the day before the interview and rebalances it
// whenever a day is skipped or cut short. Rules:
//  1. Only count days you can actually study (not "No time" or "Traveling").
//  2. If the remaining work doesn't fit, drop the lowest-priority items first
//     (deep reading goes before Ticket Desk and interview prep).
//  3. Keep everything else in learning order and fill each day up to its time.
// Missed days never cost progress; they just change what's scheduled.

export const SHORT_DAY_MINUTES = 20;
export const MOCK_DAY_EXTRA_MINUTES = 15; // room for a little catch-up on mock days
const OVERFILL = 10; // a day can run ~10 minutes over rather than split an activity

export interface PlanDay {
  date: string;
  status: DayStatus;
  capacity: number;
  items: PlanItem[];
  isMockDay: boolean;
  isPast: boolean;
  isToday: boolean;
}

export interface Plan {
  days: PlanDay[];
  /** Items that won't fit in the time left: skip these first if time runs short. */
  atRisk: PlanItem[];
  /** The must-do items still open, in order. */
  mustDo: PlanItem[];
  minutesNeeded: number;
  minutesAvailable: number;
}

export interface PlanInput {
  today: string;
  items: PlanItem[];
  done: Set<string>;
  statuses: Record<string, DayStatus>;
  dailyMinutes: number;
  start?: string; // first date to show (defaults to today)
  /** Last study day (the day before the interview). */
  end: string;
  /** The final focus days, earliest first; focusDay items are pinned to them. */
  focusDays: string[];
}

export function capacityFor(status: DayStatus, dailyMinutes: number, isMockDay: boolean): number {
  if (status === 'no-time' || status === 'traveling' || status === 'done') return 0;
  if (status === 'short') return SHORT_DAY_MINUTES;
  return isMockDay ? MOCK_DAY_EXTRA_MINUTES : dailyMinutes;
}

export function buildPlan(input: PlanInput): Plan {
  const { today, items, done, statuses, dailyMinutes, end, focusDays } = input;
  const start = input.start && input.start < today ? input.start : today;
  const dates = start <= end ? dateRange(start, end) : [];

  const days: PlanDay[] = dates.map((date) => {
    const isMockDay = focusDays.includes(date);
    const status = statuses[date] ?? 'open';
    const isPast = date < today;
    return {
      date,
      status,
      capacity: isPast ? 0 : capacityFor(status, dailyMinutes, isMockDay),
      items: [],
      isMockDay,
      isPast,
      isToday: date === today,
    };
  });

  const open = items.filter((i) => !done.has(i.id));

  // Fixed items (mock interview days) go on their date, even if that day is
  // marked short: they're the final readiness check.
  const flexible: PlanItem[] = [];
  for (const item of open) {
    const date = item.focusDay ? focusDays[item.focusDay - 1] : undefined;
    const day = date ? days.find((d) => d.date === date && !d.isPast) : undefined;
    if (day) day.items.push(item);
    else if (!item.focusDay) flexible.push(item);
  }

  const future = days.filter((d) => !d.isPast);
  const minutesAvailable = future.reduce((s, d) => s + d.capacity, 0);
  const minutesNeeded = flexible.reduce((s, i) => s + i.minutes, 0);

  // Drop lowest-priority (then latest) items until the rest fits.
  const keep = [...flexible];
  const dropped: PlanItem[] = [];
  let total = minutesNeeded;
  while (total > minutesAvailable && keep.length) {
    let worst = 0;
    keep.forEach((it, idx) => {
      if (it.priority >= keep[worst].priority) worst = idx;
    });
    const [removed] = keep.splice(worst, 1);
    dropped.push(removed);
    total -= removed.minutes;
  }

  // Fill days in order.
  let di = 0;
  const unplaced: PlanItem[] = [];
  for (const item of keep) {
    while (di < future.length && flexibleUsed(future[di]) + item.minutes > future[di].capacity + OVERFILL) {
      // An empty day with some capacity still takes one item, so long activities aren't stranded.
      if (future[di].capacity > 0 && flexibleUsed(future[di]) === 0 && item.minutes <= future[di].capacity * 2) break;
      di++;
    }
    if (di < future.length) future[di].items.push(item);
    else unplaced.push(item);
  }

  const atRisk = [...unplaced, ...dropped.reverse()];
  const mustDo = open.filter((i) => i.priority === 1);
  return { days, atRisk, mustDo, minutesNeeded, minutesAvailable };
}

function flexibleUsed(d: PlanDay): number {
  return d.items.filter((i) => !i.focusDay).reduce((s, i) => s + i.minutes, 0);
}
