import type { Progress } from '../lib/types';
import type { SessionSources } from '../lib/session';
import { academyModules, levelModules } from '../content';
import { rolePlays } from '../content/interview/roleplays';
import { nextRolePlayRef, rolePlayBest } from '../lib/roleplay';
import { ratingFor } from '../lib/interview';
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
    // DeepJudge Academy first; a deep dive's last lesson slot goes to the next Level lesson.
    nextLessons: (count) => {
      const levels = count >= 3 ? nextLessonRefs(p, levelModules, 1) : [];
      const academy = nextLessonRefs(p, academyModules, count - levels.length);
      const out = [...academy, ...levels];
      return out.length < count ? [...out, ...nextLessonRefs(p, levelModules, count).filter((r) => !out.some((o) => o.route === r.route))].slice(0, count) : out;
    },
    nextTicket: () => nextTicketRef(p, tickets),
    shift: () => shiftRef(),
    // Role plays are a big part of the real interview: keep them at least half of drills.
    nextInterviewDrill: () => {
      const played = rolePlays.filter((r) => rolePlayBest(p, r.id) !== null).length;
      const rated = interviewQuestions.filter((q) => ratingFor(p, q.id) !== null).length;
      return played <= rated ? nextRolePlayRef(p, rolePlays) : nextDrillRef(p, interviewQuestions);
    },
    nextSimulator: () => nextSimRef(p, challenges, fixPuzzles),
  };
}
