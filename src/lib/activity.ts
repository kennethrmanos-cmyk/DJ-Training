import type { Progress } from './types';
import { setSingle } from './progress';

/** Adds ?step=<id> to a route so the activity can tick off its session step when finished. */
export function withStep(route: string, stepId: string): string {
  return `${route}${route.includes('?') ? '&' : '?'}step=${encodeURIComponent(stepId)}`;
}

export function markStepDone(p: Progress, stepId: string | null, now = Date.now()): Progress {
  const s = p.session.v;
  if (!stepId || !s || !s.steps.some((x) => x.id === stepId && !x.done)) return p;
  return setSingle(p, 'session', { ...s, steps: s.steps.map((x) => (x.id === stepId ? { ...x, done: true } : x)) }, now);
}

export function setResume(p: Progress, route: string, label: string, now = Date.now()): Progress {
  const cur = p.resume.v;
  if (cur && cur.route === route && cur.label === label) return p;
  return setSingle(p, 'resume', { route, label }, now);
}

export function clearResume(p: Progress, route: string, now = Date.now()): Progress {
  return p.resume.v?.route === route ? setSingle(p, 'resume', null, now) : p;
}
