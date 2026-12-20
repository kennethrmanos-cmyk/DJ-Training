import { describe, expect, it } from 'vitest';
import { pickCards, reviewCard } from './srs';

const DAY = 86_400_000;

describe('spaced repetition', () => {
  it('moves a known card up a box and schedules it later', () => {
    const s1 = reviewCard(undefined, true, 0);
    expect(s1).toMatchObject({ box: 2, due: 1 * DAY, seen: 1 });
    const s2 = reviewCard(s1, true, 0);
    expect(s2).toMatchObject({ box: 3, due: 2 * DAY });
  });

  it('sends a missed card back to box 1, due now', () => {
    const s = reviewCard({ box: 4, due: 0, seen: 3, lapses: 0 }, false, 50);
    expect(s).toMatchObject({ box: 1, due: 50, lapses: 1 });
  });

  it('caps at box 5', () => {
    expect(reviewCard({ box: 5, due: 0, seen: 9, lapses: 0 }, true, 0).box).toBe(5);
  });

  it('picks "review again" cards first, then new cards, then later ones', () => {
    const states = {
      later: { box: 3, due: 10 * DAY, seen: 2, lapses: 0 },
      again: { box: 1, due: 0, seen: 2, lapses: 1 },
      dueBox3: { box: 3, due: 0, seen: 2, lapses: 0 },
    };
    expect(pickCards(['later', 'new', 'dueBox3', 'again'], states, 4, 1)).toEqual(['again', 'dueBox3', 'new', 'later']);
    expect(pickCards(['later', 'new', 'again'], states, 2, 1)).toEqual(['again', 'new']);
  });
});
