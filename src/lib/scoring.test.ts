import { describe, expect, it } from 'vitest';
import { emptyProgress, setEntry } from './progress';
import { dueReviewIds, rankFor, recordQuiz, scoreQuiz, totalXp, weakestArea, XP, REVIEW_DELAY } from './scoring';

describe('XP and ranks', () => {
  it('starts at zero as a Trainee', () => {
    const p = emptyProgress();
    expect(totalXp(p)).toBe(0);
    expect(rankFor(0).name).toBe('Trainee');
  });

  it('adds XP for lessons, quizzes, tickets, cards and interview ratings', () => {
    let p = emptyProgress();
    p = setEntry(p, 'lessons', 'l1', true, 1);
    p = setEntry(p, 'quizzes', 'q1', { best: 0.8, last: 0.6, attempts: 2, area: 'deepjudge' }, 1);
    p = setEntry(p, 'tickets', 't1', { best: 0.5, last: 0.5, attempts: 1, area: 'deepjudge' }, 1);
    p = setEntry(p, 'cards', 'dj-x', { box: 3, due: 0, seen: 2, lapses: 0 }, 1);
    p = setEntry(p, 'interview', 'iq1', { rating: 4 }, 1);
    expect(totalXp(p)).toBe(XP.lesson + 40 + 50 + 2 * XP.cardPerBox + XP.interviewAttempt + 4 * XP.interviewPerPoint);
  });

  it('ignores entries made before a reset', () => {
    let p = setEntry(emptyProgress(), 'lessons', 'l1', true, 100);
    p = { ...p, resetAt: 200 };
    expect(totalXp(p)).toBe(0);
  });

  it('finds the right rank and progress to the next one', () => {
    expect(rankFor(399).name).toBe('Trainee');
    expect(rankFor(400).name).toBe('Tier 1 Analyst');
    const r = rankFor(800);
    expect(r.name).toBe('Tier 1 Analyst');
    expect(r.toNext).toBeCloseTo(0.5);
    expect(rankFor(10_000)).toMatchObject({ name: 'Interview Ready', next: null, toNext: 1 });
  });
});

describe('quiz scoring', () => {
  it('scores answers and lists misses', () => {
    const r = scoreQuiz({ a: 0, b: 1, c: 2, d: 3, e: 0 }, { a: 0, b: 1, c: 2, d: 3, e: 1 });
    expect(r).toMatchObject({ correct: 4, total: 5, pct: 0.8, missed: ['e'], passed: true });
  });

  it('fails a checkpoint below 80%', () => {
    expect(scoreQuiz({ a: 1 }, { a: 0, b: 0 }).passed).toBe(false);
  });

  it('keeps the best score, queues misses for review and awards a checkpoint badge', () => {
    const now = 1_000;
    let p = emptyProgress();
    const r1 = scoreQuiz({ a: 0, b: 9 }, { a: 0, b: 1 });
    p = recordQuiz(p, 'cp1', 'deepjudge', r1, ['a', 'b'], { checkpointBadge: 'badge1', now });
    expect(p.quizzes.cp1.v).toMatchObject({ best: 0.5, last: 0.5, attempts: 1 });
    expect(p.badges.badge1).toBeUndefined();
    expect(dueReviewIds(p, now)).toEqual([]);
    expect(dueReviewIds(p, now + REVIEW_DELAY)).toEqual(['b']);

    const r2 = scoreQuiz({ a: 0, b: 1 }, { a: 0, b: 1 });
    p = recordQuiz(p, 'cp1', 'deepjudge', r2, ['a', 'b'], { checkpointBadge: 'badge1', now: now + 1 });
    expect(p.quizzes.cp1.v).toMatchObject({ best: 1, last: 1, attempts: 2 });
    expect(p.badges.badge1.v).toBe(true);
    expect(dueReviewIds(p, now + REVIEW_DELAY * 2)).toEqual([]); // cleared after a correct answer
  });
});

describe('weakest area', () => {
  it('suggests DeepJudge when nothing has been done yet', () => {
    expect(weakestArea(emptyProgress()).area).toBe('deepjudge');
  });

  it('points to the lowest-scoring area', () => {
    let p = emptyProgress();
    p = setEntry(p, 'quizzes', 'q1', { best: 0.9, last: 0.9, attempts: 1, area: 'deepjudge' }, 1);
    p = setEntry(p, 'quizzes', 'q2', { best: 0.4, last: 0.4, attempts: 1, area: 'support' }, 1);
    p = setEntry(p, 'quizzes', 'q3', { best: 0.8, last: 0.8, attempts: 1, area: 'legal' }, 1);
    p = setEntry(p, 'quizzes', 'q4', { best: 0.8, last: 0.8, attempts: 1, area: 'tech' }, 1);
    p = setEntry(p, 'interview', 'i1', { rating: 5 }, 1);
    expect(weakestArea(p).area).toBe('support');
  });
});
