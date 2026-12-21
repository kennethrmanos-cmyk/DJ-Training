import { describe, expect, it } from 'vitest';
import { academyModules, levelModules } from '../content';
import { rolePlays } from '../content/interview/roleplays';
import { emptyProgress } from './progress';
import { seededRandom } from './flashQuiz';
import { EXAM_SIZE, mockStepsDone, newMock, pickExam, readiness, tallyByArea } from './mock';
import { bestPath, rapidScore, recordRapid, loadRapidMissed, recordRolePlay, rolePlayScore } from './roleplay';

describe('final exam', () => {
  it('picks 25 unique questions, about half DeepJudge, from every level', () => {
    const exam = pickExam(academyModules, levelModules, seededRandom(7));
    expect(exam.length).toBe(EXAM_SIZE);
    expect(new Set(exam.map((q) => q.id)).size).toBe(EXAM_SIZE);
    expect(exam.filter((q) => q.area === 'deepjudge').length).toBeGreaterThanOrEqual(12);
    for (const a of ['legal', 'tech', 'support'] as const) expect(exam.some((q) => q.area === a), a).toBe(true);
  });
  it('tallies results by area', () => {
    const exam = pickExam(academyModules, levelModules, seededRandom(1));
    const t = tallyByArea(exam, [exam[0].id]);
    const total = Object.values(t).reduce((s, x) => s + x![1], 0);
    const correct = Object.values(t).reduce((s, x) => s + x![0], 0);
    expect(total).toBe(25);
    expect(correct).toBe(24);
  });
});

describe('mock interview day', () => {
  const ids = ['iq-tell-me', 'iq-tech-admin-gap', 'iq-a', 'iq-b', 'iq-c', 'iq-d', 'iq-e'];
  it('has three role plays (one per character) and always the tech-admin question', () => {
    const m = newMock(rolePlays, ids, seededRandom(3), 0);
    expect(m.rolePlays.length).toBe(3);
    const chars = m.rolePlays.map((id) => rolePlays.find((r) => r.id === id)!.character).sort();
    expect(chars).toEqual(['attorney', 'manager', 'paralegal']);
    expect(m.questions.length).toBe(5);
    expect(m.questions[0]).toBe('iq-tech-admin-gap');
    expect(mockStepsDone(m).all).toBe(false);
  });
  it('scores readiness by area, weighted toward interview skills', () => {
    const m = newMock(rolePlays, ids, seededRandom(3), 0);
    const full = {
      ...m,
      exam: { pct: 1, byArea: { deepjudge: [13, 13] as [number, number], support: [6, 6] as [number, number] } },
      rpScores: Object.fromEntries(m.rolePlays.map((id) => [id, 1])),
      rapid: 1,
      ratings: Object.fromEntries(m.questions.map((id) => [id, 5])),
    };
    expect(mockStepsDone(full).all).toBe(true);
    const r = readiness(emptyProgress(), full);
    expect(r.areas.find((a) => a.area === 'interview')!.score).toBe(1);
    expect(r.areas.find((a) => a.area === 'deepjudge')!.score).toBe(1);
    expect(r.overall).toBeGreaterThan(0.8);
  });
});

describe('role plays and rapid-fire', () => {
  it('scores role plays as points over 10 per reply', () => {
    expect(rolePlayScore([10, 10])).toBe(1);
    expect(rolePlayScore([10, 0, 5])).toBe(0.5);
    expect(rolePlayScore([])).toBe(0);
  });
  it('keeps the best role-play score', () => {
    let p = recordRolePlay(emptyProgress(), 'rp-x', 0.9, 1);
    p = recordRolePlay(p, 'rp-x', 0.4, 2);
    expect(p.quizzes['rp-x'].v).toMatchObject({ best: 0.9, last: 0.4, attempts: 2, area: 'interview' });
  });
  it('the best path through every role play ends', () => {
    for (const r of rolePlays) expect(bestPath(r).length, r.id).toBeGreaterThanOrEqual(1);
  });
  it('tracks rapid-fire misses until you get them right', () => {
    expect(rapidScore({ a: 1, b: 0.5, c: 0 })).toBe(0.5);
    let p = recordRapid(emptyProgress(), { a: 1, b: 0.5, c: 0 }, 1);
    expect(loadRapidMissed(p).sort()).toEqual(['b', 'c']);
    p = recordRapid(p, { b: 1 }, 2);
    expect(loadRapidMissed(p)).toEqual(['c']);
  });
});
