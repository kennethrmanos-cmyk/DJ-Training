import type { Progress } from '../lib/types';
import type { SessionSources } from '../lib/session';
import { academyModules } from '../content';
import { nextLessonRefs } from '../lib/academy';
import { nextSimRef } from '../lib/simProgress';
import { challenges, fixPuzzles } from '../content/simulator/challenges';

// Tells the session builder which lessons, tickets and drills exist and which
// are next. Tickets and interview drills arrive in Phase 4; until then sessions
// fall back to flashcards and quizzes for those slots.
export function sessionSources(p: Progress): SessionSources {
  return {
    nextLessons: (count) => nextLessonRefs(p, academyModules, count),
    nextTicket: () => null,
    shift: () => null,
    nextInterviewDrill: () => null,
    nextSimulator: () => nextSimRef(p, challenges, fixPuzzles),
  };
}
