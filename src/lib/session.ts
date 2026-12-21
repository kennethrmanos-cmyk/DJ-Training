import type { Area, DailySession, Device, SessionStep, TimeBudget } from './types';

// Builds "today's session" from the time you have. At least half of every
// session's minutes go to DeepJudge. Activities whose content hasn't been
// built yet fall back to flashcards and quizzes, so a session always works.

export const BUDGETS: Record<TimeBudget, { label: string; detail: string; minutes: string }> = {
  quick: { label: 'Quick hit', minutes: '10 min', detail: 'Flashcards plus a 5-question quiz' },
  standard: { label: 'Standard', minutes: '20–30 min', detail: 'A lesson, a quiz and a ticket' },
  deep: { label: 'Deep dive', minutes: '60–90 min', detail: 'A lesson block, a Ticket Desk shift and an interview drill' },
};

export interface ActivityRef {
  title: string;
  route: string;
  minutes: number;
  area: Area;
}

export interface SessionSources {
  /** Next unfinished lesson(s), DeepJudge first. Empty until lessons exist. */
  nextLessons: (count: number) => ActivityRef[];
  nextTicket: () => ActivityRef | null;
  shift: () => ActivityRef | null;
  nextInterviewDrill: () => ActivityRef | null;
  /** Next Search Simulator challenge or puzzle (Phase 3+). */
  nextSimulator?: () => ActivityRef | null;
}

export interface SessionInput {
  date: string;
  budget: TimeBudget;
  isPhone: boolean;
  weakest: Area;
  sources: SessionSources;
}

type Draft = Omit<SessionStep, 'id' | 'done'>;

const PHONE_KINDS: SessionStep['kind'][] = ['flashcards', 'quiz', 'lesson', 'interview'];

export function deviceFor(kind: SessionStep['kind']): Device {
  return PHONE_KINDS.includes(kind) ? 'phone' : 'laptop';
}

/** Areas that have a flashcard deck. Interview practice falls back to DeepJudge cards. */
function deckArea(area: Area): Area {
  return area === 'interview' ? 'deepjudge' : area;
}

const AREA_NAME: Record<Area, string> = {
  deepjudge: 'DeepJudge',
  legal: 'Legal & insurance',
  tech: 'Law firm tech',
  support: 'IT support',
  interview: 'Interview',
};

function cards(area: Area, minutes: number): Draft {
  const a = deckArea(area);
  const n = Math.max(5, Math.round(minutes * 2));
  return {
    kind: 'flashcards',
    title: `${AREA_NAME[a]} flashcards (${n} cards)`,
    area: a,
    minutes,
    device: 'phone',
    route: `/cards/study?deck=${a}&n=${n}`,
  };
}

function quiz(area: Area, n: number): Draft {
  const a = deckArea(area);
  return {
    kind: 'quiz',
    title: `${n}-question ${AREA_NAME[a]} quiz (plus anything due for review)`,
    area: a,
    minutes: n,
    device: 'phone',
    route: `/quiz?area=${a}&n=${n}`,
  };
}

function fromRef(kind: SessionStep['kind'], ref: ActivityRef): Draft {
  return { kind, title: ref.title, area: ref.area, minutes: ref.minutes, device: deviceFor(kind), route: ref.route };
}

export function buildSession(input: SessionInput): DailySession {
  const { budget, weakest, sources } = input;
  // The second slot goes to your weakest area; if that's DeepJudge, use IT support
  // so a quick session still mixes in some ticketing practice.
  const other: Area = weakest === 'deepjudge' || weakest === 'interview' ? 'support' : weakest;
  const drafts: Draft[] = [];

  if (budget === 'quick') {
    drafts.push(cards('deepjudge', 5));
    drafts.push(quiz(weakest, 5));
  } else if (budget === 'standard') {
    const [lesson] = sources.nextLessons(1);
    drafts.push(lesson ? fromRef('lesson', lesson) : cards('deepjudge', 10));
    drafts.push(quiz('deepjudge', 5));
    const ticket = sources.nextTicket();
    drafts.push(ticket ? fromRef('ticket', ticket) : cards(other, 8));
  } else {
    const lessons = sources.nextLessons(3);
    if (lessons.length) lessons.forEach((l) => drafts.push(fromRef('lesson', l)));
    else drafts.push(cards('deepjudge', 15));
    drafts.push(quiz('deepjudge', 10));
    const shift = sources.shift();
    drafts.push(shift ? fromRef('shift', shift) : cards(other, 15));
    const drill = sources.nextInterviewDrill();
    drafts.push(drill ? fromRef('interview', drill) : quiz(weakest === 'deepjudge' ? other : weakest, 10));
    const sim = sources.nextSimulator?.();
    drafts.push(sim ? fromRef('simulator', { ...sim, minutes: 10 }) : cards('deepjudge', 10));
  }

  ensureDeepJudgeHalf(drafts);

  // On a phone, put phone-friendly work first (but keep everything).
  const ordered = input.isPhone
    ? [...drafts.filter((d) => d.device === 'phone'), ...drafts.filter((d) => d.device !== 'phone')]
    : drafts;

  return {
    date: input.date,
    budget,
    steps: ordered.map((d, i) => ({ ...d, id: `${input.date}-${i}-${d.kind}`, done: false })),
  };
}

export function deepJudgeShare(steps: { area: Area; minutes: number }[]): number {
  const total = steps.reduce((s, x) => s + x.minutes, 0);
  const dj = steps.filter((x) => x.area === 'deepjudge').reduce((s, x) => s + x.minutes, 0);
  return total ? dj / total : 0;
}

/** Converts non-DeepJudge flashcard/quiz steps to DeepJudge until it's at least half the time. */
function ensureDeepJudgeHalf(drafts: Draft[]) {
  for (let i = drafts.length - 1; i >= 0 && deepJudgeShare(drafts) < 0.5; i--) {
    const d = drafts[i];
    if (d.area === 'deepjudge') continue;
    if (d.kind === 'flashcards') drafts[i] = cards('deepjudge', d.minutes);
    else if (d.kind === 'quiz') drafts[i] = quiz('deepjudge', d.minutes);
  }
}
