import type { Module, PlanItem } from '../content/types';
import type { Progress } from './types';
import type { ActivityRef } from './session';
import type { McQuestion } from './flashQuiz';
import { getEntry, liveEntries } from './progress';
import { PASS_MARK } from './scoring';

export const quizIdFor = (m: Module) => `quiz-${m.id}`;
export const badgeFor = (m: Module) => `badge-${m.id}`;
export const explainKeyFor = (m: Module) => `explain-${m.id}`;
/** Academy modules live under /academy, Learning path levels under /learn. */
export const moduleBase = (m: Module) => (m.track === 'academy' ? '/academy' : '/learn');
export const moduleRoute = (m: Module) => `${moduleBase(m)}/${m.id}`;
export const lessonRoute = (m: Module, lessonId: string) => `${moduleRoute(m)}/${lessonId}`;
export const moduleLabel = (m: Module) => (m.track === 'academy' ? `Module ${m.number}` : `Level ${m.number}`);
export const moduleArea = (m: Module) => m.area ?? 'deepjudge';
/** Short prefix for session and resume titles. */
export const modulePrefix = (m: Module) => (m.track === 'academy' ? `Academy ${m.number}` : `Level ${m.number}`);

export interface ModuleStatus {
  lessonsDone: number;
  lessonsTotal: number;
  quizBest: number | null; // 0..1, null if never taken
  passed: boolean;
  explained: boolean;
  /** All lessons read and the quiz passed. */
  complete: boolean;
}

export function moduleStatus(p: Progress, m: Module): ModuleStatus {
  const lessonsDone = m.lessons.filter((l) => getEntry(p, 'lessons', l.id) === true).length;
  const quiz = getEntry(p, 'quizzes', quizIdFor(m));
  const passed = (quiz?.best ?? 0) >= PASS_MARK;
  const explained = !!getEntry(p, 'notes', explainKeyFor(m))?.trim();
  return {
    lessonsDone,
    lessonsTotal: m.lessons.length,
    quizBest: quiz ? quiz.best : null,
    passed,
    explained,
    complete: lessonsDone === m.lessons.length && passed,
  };
}

/** The next unread lessons, in Academy order. */
export function nextLessonRefs(p: Progress, modules: Module[], count: number): ActivityRef[] {
  const out: ActivityRef[] = [];
  for (const m of modules) {
    for (const l of m.lessons) {
      if (out.length >= count) return out;
      if (getEntry(p, 'lessons', l.id) !== true) {
        out.push({ title: `${modulePrefix(m)}: ${l.title}`, route: lessonRoute(m, l.id), minutes: l.minutes, area: moduleArea(m) });
      }
    }
  }
  return out;
}

/** Plan items that are done: ticked by hand, or their modules are complete. */
export function planDoneIds(p: Progress, items: PlanItem[], modules: Module[]): Set<string> {
  const done = new Set(liveEntries(p, 'planItems').filter(([, d]) => d).map(([id]) => id));
  const complete = new Set(modules.filter((m) => moduleStatus(p, m).complete).map((m) => m.id));
  for (const item of items) {
    if (item.moduleIds?.length && item.moduleIds.every((id) => complete.has(id))) done.add(item.id);
    if (item.badgeId && getEntry(p, 'badges', item.badgeId)) done.add(item.id);
  }
  return done;
}

/** Module quiz questions as multiple-choice questions, keyed "q:<id>" for spaced review. */
export function moduleQuestions(m: Module): McQuestion[] {
  return m.quiz.map((q) => ({ id: `q:${q.id}`, prompt: q.prompt, options: q.options, answer: q.answer, explanation: q.explanation }));
}

export function questionBank(modules: Module[]): Record<string, McQuestion> {
  return Object.fromEntries(modules.flatMap(moduleQuestions).map((q) => [q.id, q]));
}
