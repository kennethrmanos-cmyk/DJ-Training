import type { Progress } from '../lib/types';
import type { SessionSources } from '../lib/session';

// Tells the session builder which lessons, tickets and drills exist and which
// are next. Phase 1 has none yet, so sessions use flashcards and quizzes.
// Later phases fill these in from src/content/.
export function sessionSources(_p: Progress): SessionSources {
  return {
    nextLessons: () => [],
    nextTicket: () => null,
    shift: () => null,
    nextInterviewDrill: () => null,
  };
}
