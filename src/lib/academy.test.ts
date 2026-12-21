import { describe, expect, it } from 'vitest';
import { emptyProgress, setEntry } from './progress';
import { badgeFor, moduleStatus, nextLessonRefs, planDoneIds, questionBank, quizIdFor } from './academy';
import { recordQuiz, scoreQuiz, dueReviewIds, REVIEW_DELAY } from './scoring';
import { buildFlashQuiz } from './flashQuiz';
import { academyModules, flashcards, planItems } from '../content';

const [m1, m2] = academyModules;

describe('academy progress', () => {
  it('suggests lessons in order, skipping ones already read', () => {
    let p = emptyProgress();
    expect(nextLessonRefs(p, academyModules, 2).map((r) => r.route)).toEqual([
      `/academy/dj1/${m1.lessons[0].id}`,
      `/academy/dj1/${m1.lessons[1].id}`,
    ]);
    p = setEntry(p, 'lessons', m1.lessons[0].id, true, 1);
    const next = nextLessonRefs(p, academyModules, 3);
    expect(next[0].route).toBe(`/academy/dj1/${m1.lessons[1].id}`);
    expect(next.every((r) => r.area === 'deepjudge')).toBe(true);
  });

  it('marks a module complete only when every lesson is read and the quiz is passed', () => {
    let p = emptyProgress();
    for (const l of m1.lessons) p = setEntry(p, 'lessons', l.id, true, 1);
    expect(moduleStatus(p, m1)).toMatchObject({ lessonsDone: m1.lessons.length, passed: false, complete: false });

    const ids = m1.quiz.map((q) => `q:${q.id}`);
    const key = Object.fromEntries(m1.quiz.map((q) => [`q:${q.id}`, q.answer]));
    const answers = { ...key, [ids[0]]: (key[ids[0]] + 1) % 4 }; // 4 of 5 = 80%
    p = recordQuiz(p, quizIdFor(m1), 'deepjudge', scoreQuiz(answers, key), ids, { checkpointBadge: badgeFor(m1), now: 10 });
    expect(moduleStatus(p, m1)).toMatchObject({ passed: true, complete: true, quizBest: 0.8 });
    expect(p.badges[badgeFor(m1)].v).toBe(true);
    // The missed question comes back later.
    expect(dueReviewIds(p, 10 + REVIEW_DELAY)).toEqual([ids[0]]);
  });

  it('ticks plan items automatically when their module is complete', () => {
    let p = emptyProgress();
    for (const l of m2.lessons) p = setEntry(p, 'lessons', l.id, true, 1);
    p = setEntry(p, 'quizzes', quizIdFor(m2), { best: 1, last: 1, attempts: 1, area: 'deepjudge' }, 1);
    const done = planDoneIds(p, planItems, academyModules);
    expect(done.has('p-dj-2')).toBe(true);
    expect(done.has('p-dj-1')).toBe(false);
  });

  it('brings missed lesson questions back into quick quizzes', () => {
    const bank = questionBank(academyModules);
    const qs = buildFlashQuiz({
      deckCards: flashcards.filter((c) => c.deck === 'deepjudge'),
      allCards: flashcards,
      dueReviewIds: ['q:dj3-q2', 'card:dj-op-plus'],
      n: 5,
      bank,
    });
    expect(qs.slice(0, 2).map((q) => q.id)).toEqual(['q:dj3-q2', 'card:dj-op-plus']);
    expect(qs).toHaveLength(7);
  });
});
