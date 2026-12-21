import type { Progress } from '../lib/types';
import type { SessionSources } from '../lib/session';
import { academyModules } from '../content';
import { nextLessonRefs } from '../lib/academy';
import { nextSimRef } from '../lib/simProgress';
import { challenges, fixPuzzles } from '../content/simulator/challenges';
import { tickets } from '../content/tickets/tickets';
import { nextTicketRef, shiftRef } from '../lib/tickets';
import { nextDrillRef } from '../lib/interview';
import { interviewQuestions } from '../content/interview/questions';

// Tells the session builder which lessons, tickets and drills exist and which
// are next.
export function sessionSources(p: Progress): SessionSources {
  return {
    nextLessons: (count) => nextLessonRefs(p, academyModules, count),
    nextTicket: () => nextTicketRef(p, tickets),
    shift: () => shiftRef(),
    nextInterviewDrill: () => nextDrillRef(p, interviewQuestions),
    nextSimulator: () => nextSimRef(p, challenges, fixPuzzles),
  };
}
