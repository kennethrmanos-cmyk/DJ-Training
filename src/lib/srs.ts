import type { CardState } from './types';

// A simple Leitner system: "I knew it" moves a card up a box and pushes it
// further out; "Review again" sends it back to box 1, due right away.

const DAY = 86_400_000;
export const BOX_INTERVAL_DAYS = [0, 0, 1, 2, 4, 7]; // index = box (1..5)

export function reviewCard(prev: CardState | undefined, knew: boolean, now = Date.now()): CardState {
  const box = prev?.box ?? 1;
  const seen = (prev?.seen ?? 0) + 1;
  if (knew) {
    const nextBox = Math.min(5, box + 1);
    return { box: nextBox, due: now + BOX_INTERVAL_DAYS[nextBox] * DAY, seen, lapses: prev?.lapses ?? 0 };
  }
  return { box: 1, due: now, seen, lapses: (prev?.lapses ?? 0) + 1 };
}

/**
 * Picks up to n cards to study: due "review again" cards first, then other
 * due cards, then new cards, then the ones coming due soonest.
 */
export function pickCards(ids: string[], states: Record<string, CardState | undefined>, n: number, now = Date.now()): string[] {
  const due: string[] = [];
  const fresh: string[] = [];
  const later: string[] = [];
  for (const id of ids) {
    const s = states[id];
    if (!s) fresh.push(id);
    else if (s.due <= now) due.push(id);
    else later.push(id);
  }
  due.sort((a, b) => states[a]!.box - states[b]!.box || states[a]!.due - states[b]!.due);
  later.sort((a, b) => states[a]!.due - states[b]!.due);
  return [...due, ...fresh, ...later].slice(0, n);
}

export function isMastered(s: CardState | undefined): boolean {
  return !!s && s.box >= 4;
}
