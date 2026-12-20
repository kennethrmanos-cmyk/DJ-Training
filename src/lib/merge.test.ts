import { describe, expect, it } from 'vitest';
import { emptyProgress, normalize, setEntry, setSingle } from './progress';
import { mergeProgress, restampForImport } from './merge';

describe('mergeProgress', () => {
  it('keeps work done on both devices', () => {
    const phone = setEntry(emptyProgress(), 'lessons', 'a', true, 10);
    const laptop = setEntry(emptyProgress(), 'lessons', 'b', true, 20);
    const m = mergeProgress(phone, laptop);
    expect(Object.keys(m.lessons).sort()).toEqual(['a', 'b']);
  });

  it('uses the newest change when both devices changed the same item', () => {
    const phone = setEntry(emptyProgress(), 'interview', 'q1', { rating: 2 }, 10);
    const laptop = setEntry(emptyProgress(), 'interview', 'q1', { rating: 5 }, 20);
    expect(mergeProgress(phone, laptop).interview.q1.v.rating).toBe(5);
    expect(mergeProgress(laptop, phone).interview.q1.v.rating).toBe(5);
  });

  it('gives the same result in either order (even on timestamp ties)', () => {
    const a = setEntry(emptyProgress(), 'plan', '2026-12-21', 'short', 10);
    const b = setEntry(emptyProgress(), 'plan', '2026-12-21', 'traveling', 10);
    expect(mergeProgress(a, b)).toEqual(mergeProgress(b, a));
  });

  it('applies a reset from either device', () => {
    let laptop = setEntry(emptyProgress(), 'lessons', 'old', true, 10);
    laptop = setSingle(laptop, 'settings', { dailyMinutes: 60 }, 5);
    const phoneAfterReset = setEntry(emptyProgress(100), 'lessons', 'new', true, 150);
    const m = mergeProgress(laptop, phoneAfterReset);
    expect(m.resetAt).toBe(100);
    expect(Object.keys(m.lessons)).toEqual(['new']);
    expect(m.settings.v.dailyMinutes).toBe(60); // preferences survive a reset
  });

  it('import wins over local data and survives an earlier reset', () => {
    const backup = setEntry(emptyProgress(), 'lessons', 'x', false, 10);
    const local = setEntry(emptyProgress(500), 'lessons', 'x', true, 600);
    const m = mergeProgress(local, restampForImport(backup, 1000));
    expect(m.lessons.x.v).toBe(false);
  });
});

describe('normalize', () => {
  it('repairs missing or broken data', () => {
    expect(normalize(null)).toEqual(emptyProgress());
    const p = normalize({ lessons: { a: { v: true, t: 5 }, bad: 'nope' }, session: 'junk' });
    expect(Object.keys(p.lessons)).toEqual(['a']);
    expect(p.session.v).toBeNull();
  });
});
