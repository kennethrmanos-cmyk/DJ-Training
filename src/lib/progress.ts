import type { MapKey, Progress, SingleKey, Stamped } from './types';
import { MAP_KEYS, SINGLE_KEYS } from './types';

export const DEFAULT_SETTINGS = { dailyMinutes: 45 };

export function emptyProgress(resetAt = 0): Progress {
  return {
    schema: 1,
    resetAt,
    lessons: {},
    quizzes: {},
    tickets: {},
    cards: {},
    review: {},
    interview: {},
    plan: {},
    planItems: {},
    resources: {},
    badges: {},
    notes: {},
    session: { v: null, t: 0 },
    resume: { v: null, t: 0 },
    settings: { v: { ...DEFAULT_SETTINGS }, t: 0 },
  };
}

/** Accepts anything (from storage, a backup file or the server) and returns a valid Progress. */
export function normalize(raw: unknown): Progress {
  const base = emptyProgress();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Record<string, unknown>;
  if (typeof r.resetAt === 'number') base.resetAt = r.resetAt;
  for (const key of MAP_KEYS) {
    const m = r[key];
    if (m && typeof m === 'object') {
      const out: Record<string, Stamped<unknown>> = {};
      for (const [id, entry] of Object.entries(m as Record<string, unknown>)) {
        if (isStamped(entry)) out[id] = entry;
      }
      (base as unknown as Record<string, unknown>)[key] = out;
    }
  }
  for (const key of SINGLE_KEYS) {
    const e = r[key];
    if (isStamped(e)) (base as unknown as Record<string, unknown>)[key] = e;
  }
  if (!base.settings.v || typeof base.settings.v.dailyMinutes !== 'number') {
    base.settings = { v: { ...DEFAULT_SETTINGS }, t: base.settings.t };
  }
  return base;
}

function isStamped(x: unknown): x is Stamped<unknown> {
  return !!x && typeof x === 'object' && 'v' in x && typeof (x as Stamped<unknown>).t === 'number';
}

/** Returns a copy of `p` with one map entry set (and stamped with `now`). */
export function setEntry<K extends MapKey>(
  p: Progress,
  key: K,
  id: string,
  value: Progress[K][string]['v'],
  now = Date.now(),
): Progress {
  return { ...p, [key]: { ...p[key], [id]: { v: value, t: now } } };
}

export function setSingle<K extends SingleKey>(
  p: Progress,
  key: K,
  value: Progress[K]['v'],
  now = Date.now(),
): Progress {
  return { ...p, [key]: { v: value, t: now } };
}

/** Reads a map entry, treating anything older than the last reset as missing. */
export function getEntry<K extends MapKey>(p: Progress, key: K, id: string): Progress[K][string]['v'] | undefined {
  const e = p[key][id];
  if (!e || e.t <= p.resetAt) return undefined;
  return e.v as Progress[K][string]['v'];
}

/** All live (post-reset) values of a map. */
export function liveEntries<K extends MapKey>(p: Progress, key: K): [string, Progress[K][string]['v']][] {
  return Object.entries(p[key])
    .filter(([, e]) => e.t > p.resetAt)
    .map(([id, e]) => [id, e.v as Progress[K][string]['v']]);
}
