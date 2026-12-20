import { describe, expect, it } from 'vitest';
import { buildSession, deepJudgeShare, type SessionSources } from './session';

const none: SessionSources = {
  nextLessons: () => [],
  nextTicket: () => null,
  shift: () => null,
  nextInterviewDrill: () => null,
};

const full: SessionSources = {
  nextLessons: (n) => Array.from({ length: n }, (_, i) => ({ title: `L${i}`, route: '/l', minutes: 8, area: 'deepjudge' as const })),
  nextTicket: () => ({ title: 'T', route: '/t', minutes: 10, area: 'deepjudge' }),
  shift: () => ({ title: 'S', route: '/s', minutes: 30, area: 'deepjudge' }),
  nextInterviewDrill: () => ({ title: 'I', route: '/i', minutes: 15, area: 'interview' }),
};

describe('buildSession', () => {
  it('quick hit = flashcards plus a 5-question quiz', () => {
    const s = buildSession({ date: '2026-12-20', budget: 'quick', isPhone: true, weakest: 'legal', sources: none });
    expect(s.steps.map((x) => x.kind)).toEqual(['flashcards', 'quiz']);
    expect(s.steps[1].route).toContain('n=5');
  });

  it('standard = lesson, quiz, ticket when that content exists', () => {
    const s = buildSession({ date: '2026-12-20', budget: 'standard', isPhone: false, weakest: 'deepjudge', sources: full });
    expect(s.steps.map((x) => x.kind)).toEqual(['lesson', 'quiz', 'ticket']);
  });

  it('deep dive includes a shift and an interview drill', () => {
    const s = buildSession({ date: '2026-12-20', budget: 'deep', isPhone: false, weakest: 'deepjudge', sources: full });
    const kinds = s.steps.map((x) => x.kind);
    expect(kinds).toContain('shift');
    expect(kinds).toContain('interview');
    expect(s.steps.filter((x) => x.kind === 'lesson')).toHaveLength(3);
  });

  it('always gives at least half the time to DeepJudge', () => {
    for (const budget of ['quick', 'standard', 'deep'] as const) {
      for (const weakest of ['legal', 'tech', 'support', 'interview', 'deepjudge'] as const) {
        for (const sources of [none, full]) {
          const s = buildSession({ date: 'd', budget, isPhone: false, weakest, sources });
          expect(deepJudgeShare(s.steps)).toBeGreaterThanOrEqual(0.5);
        }
      }
    }
  });

  it('puts phone-friendly work first on a phone', () => {
    const s = buildSession({ date: 'd', budget: 'deep', isPhone: true, weakest: 'deepjudge', sources: full });
    const firstLaptop = s.steps.findIndex((x) => x.device === 'laptop');
    expect(s.steps.slice(firstLaptop).every((x) => x.device === 'laptop')).toBe(true);
    expect(s.steps).toHaveLength(7); // nothing is dropped
  });
});
