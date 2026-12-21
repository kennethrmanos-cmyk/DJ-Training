import type { Module } from '../content/types';
import type { RolePlay } from '../content/interview/types';
import type { Area, Progress } from './types';
import type { McQuestion } from './flashQuiz';
import { shuffle } from './flashQuiz';
import { moduleArea, moduleQuestions } from './academy';
import { areaScores } from './scoring';
import { getEntry, setEntry } from './progress';

// ---------- Final exam (25 questions from every level and the Academy) ----------

export const EXAM_QUIZ = 'final-exam';
export const EXAM_BADGE = 'badge-certified';
export const EXAM_SIZE = 25;

export type ExamQuestion = McQuestion & { area: Area };

/** About half DeepJudge (Academy), the rest spread evenly over the Levels. */
export function pickExam(academy: Module[], levels: Module[], rng = Math.random, size = EXAM_SIZE): ExamQuestion[] {
  const tag = (m: Module) => moduleQuestions(m).map((q) => ({ ...q, area: moduleArea(m) }));
  const perLevel = levels.length ? Math.floor((size - Math.ceil(size / 2)) / levels.length) : 0;
  const fromLevels = levels.flatMap((m) => shuffle(tag(m), rng).slice(0, perLevel));
  const fromAcademy = shuffle(academy.flatMap(tag), rng).slice(0, size - fromLevels.length);
  return shuffle([...fromAcademy, ...fromLevels], rng);
}

export type AreaTally = Partial<Record<Area, [correct: number, total: number]>>;

export function tallyByArea(questions: ExamQuestion[], missed: string[]): AreaTally {
  const out: AreaTally = {};
  const miss = new Set(missed);
  for (const q of questions) {
    const t = out[q.area] ?? [0, 0];
    out[q.area] = [t[0] + (miss.has(q.id) ? 0 : 1), t[1] + 1];
  }
  return out;
}

// ---------- Mock interview day ----------

export const MOCK_KEY = 'mock-day';

export interface MockState {
  started: number;
  exam?: { pct: number; byArea: AreaTally };
  /** Role play id → score 0..1 */
  rolePlays: string[];
  rpScores: Record<string, number>;
  rapid?: number;
  /** Interview question id → self-rating 1..5 */
  questions: string[];
  ratings: Record<string, number>;
}

/** The mock interview mirrors the real one: role plays, technical rapid-fire and timed questions. */
export function newMock(rolePlays: RolePlay[], questionIds: string[], rng = Math.random, now = Date.now()): MockState {
  const pick = (c: RolePlay['character']) => shuffle(rolePlays.filter((r) => r.character === c), rng)[0]?.id;
  const rps = [pick('attorney'), pick('paralegal'), pick('manager')].filter((x): x is string => !!x);
  // Always the tech-admin question (the supervisor's stated concern), then four more.
  const must: string[] = questionIds.filter((id) => id === 'iq-tech-admin-gap');
  const rest = shuffle(questionIds.filter((id) => !must.includes(id)), rng).slice(0, 5 - must.length);
  return { started: now, rolePlays: rps, rpScores: {}, questions: [...must, ...rest], ratings: {} };
}

export function loadMock(p: Progress): MockState | null {
  const raw = getEntry(p, 'notes', MOCK_KEY);
  if (!raw) return null;
  try {
    const m = JSON.parse(raw) as MockState;
    return Array.isArray(m.rolePlays) && Array.isArray(m.questions) ? m : null;
  } catch {
    return null;
  }
}

export function saveMock(p: Progress, m: MockState | null, now = Date.now()): Progress {
  return setEntry(p, 'notes', MOCK_KEY, m ? JSON.stringify(m) : '', now);
}

export function mockStepsDone(m: MockState): { exam: boolean; rolePlays: boolean; rapid: boolean; questions: boolean; all: boolean } {
  const exam = !!m.exam;
  const rolePlays = m.rolePlays.every((id) => m.rpScores[id] !== undefined);
  const rapid = m.rapid !== undefined;
  const questions = m.questions.every((id) => m.ratings[id] !== undefined);
  return { exam, rolePlays, rapid, questions, all: exam && rolePlays && rapid && questions };
}

// ---------- Readiness ----------

export interface Readiness {
  overall: number;
  areas: { area: Area; score: number; note: string }[];
}

const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);

// The interview is one-on-one with role plays and technical questions, so
// interview skills and DeepJudge carry most of the weight.
export const READINESS_WEIGHTS: Record<Area, number> = { interview: 0.35, deepjudge: 0.3, support: 0.2, tech: 0.1, legal: 0.05 };

export function readiness(p: Progress, m: MockState): Readiness {
  const long = Object.fromEntries(areaScores(p).map((s) => [s.area, s.samples ? s.score : null]));
  const exam = (a: Area) => {
    const t = m.exam?.byArea[a];
    return t && t[1] ? t[0] / t[1] : null;
  };
  const parts: Record<Area, (number | null)[]> = {
    deepjudge: [exam('deepjudge'), long.deepjudge],
    support: [exam('support'), long.support],
    tech: [exam('tech'), long.tech],
    legal: [exam('legal'), long.legal],
    interview: [
      m.rolePlays.length ? avg(m.rolePlays.map((id) => m.rpScores[id] ?? 0)) : null,
      m.rapid ?? null,
      m.questions.length ? avg(m.questions.map((id) => ((m.ratings[id] ?? 1) - 1) / 4)) : null,
    ],
  };
  const areas = (Object.keys(READINESS_WEIGHTS) as Area[]).map((area) => {
    const xs = parts[area].filter((x): x is number => x !== null);
    const score = avg(xs);
    return { area, score, note: score >= 0.8 ? 'Ready' : score >= 0.65 ? 'Nearly there' : 'Focus here' };
  });
  const overall = areas.reduce((s, a) => s + a.score * READINESS_WEIGHTS[a.area], 0);
  return { overall, areas };
}
