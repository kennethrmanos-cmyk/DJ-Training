import type { Progress, Stamped } from './types';
import { MAP_KEYS, SINGLE_KEYS } from './types';
import { emptyProgress } from './progress';

/**
 * Merges two copies of progress (e.g. phone and laptop).
 * - Every entry is compared on its own; the newer timestamp wins.
 * - A reset on either device (resetAt) removes every entry made before it.
 * The result is the same whichever order the arguments are in.
 */
export function mergeProgress(a: Progress, b: Progress): Progress {
  const resetAt = Math.max(a.resetAt, b.resetAt);
  const out = emptyProgress(resetAt);

  for (const key of MAP_KEYS) {
    const merged: Record<string, Stamped<unknown>> = {};
    const ids = new Set([...Object.keys(a[key]), ...Object.keys(b[key])]);
    for (const id of ids) {
      const winner = newer(a[key][id] as Stamped<unknown> | undefined, b[key][id] as Stamped<unknown> | undefined);
      if (winner && winner.t > resetAt) merged[id] = winner;
    }
    (out as unknown as Record<string, unknown>)[key] = merged;
  }

  for (const key of SINGLE_KEYS) {
    const winner = newer(a[key] as Stamped<unknown>, b[key] as Stamped<unknown>);
    // Settings survive a reset (they're preferences, not progress).
    if (winner && (winner.t > resetAt || key === 'settings')) {
      (out as unknown as Record<string, unknown>)[key] = winner;
    }
  }
  return out;
}

function newer<T>(x: Stamped<T> | undefined, y: Stamped<T> | undefined): Stamped<T> | undefined {
  if (!x) return y;
  if (!y) return x;
  if (y.t > x.t) return y;
  if (x.t > y.t) return x;
  // Same timestamp: pick deterministically so both devices agree.
  return JSON.stringify(x.v) >= JSON.stringify(y.v) ? x : y;
}

/** True when merging changed nothing (used to skip needless uploads). */
export function sameProgress(a: Progress, b: Progress): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

/** Makes every entry in a backup "new" so an import wins over what's on this device. */
export function restampForImport(p: Progress, now = Date.now()): Progress {
  const out = emptyProgress(0);
  for (const key of MAP_KEYS) {
    const m: Record<string, Stamped<unknown>> = {};
    for (const [id, e] of Object.entries(p[key])) {
      if (e.t > p.resetAt) m[id] = { v: e.v, t: now };
    }
    (out as unknown as Record<string, unknown>)[key] = m;
  }
  for (const key of SINGLE_KEYS) {
    const e = p[key] as Stamped<unknown>;
    if (e.t > p.resetAt || key === 'settings') (out as unknown as Record<string, unknown>)[key] = { v: e.v, t: now };
  }
  return out;
}
