import type { Track } from './types';
import { academyModules } from './academy';

// Learning tracks. lessonIds get filled in as each phase adds lessons.
export const tracks: Track[] = [
  { id: 'academy', title: 'DeepJudge Academy', area: 'deepjudge', phase: 2, lessonIds: academyModules.flatMap((m) => m.lessons.map((l) => l.id)) },
  { id: 'level1', title: 'Level 1 · Foundations', area: 'legal', phase: 5, lessonIds: [] },
  { id: 'level2', title: 'Level 2 · The tech stack', area: 'tech', phase: 5, lessonIds: [] },
  { id: 'level3', title: 'Level 3 · Tier 1 support', area: 'support', phase: 5, lessonIds: [] },
  { id: 'level4', title: 'Level 4 · Admin and adoption', area: 'support', phase: 5, lessonIds: [] },
  { id: 'level5', title: 'Level 5 · Interview ready', area: 'interview', phase: 4, lessonIds: [] },
];
