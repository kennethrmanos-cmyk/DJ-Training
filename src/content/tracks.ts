import type { Track } from './types';
import { academyModules } from './academy';
import { levelModules } from './levels';

const lessonsOf = (id: string) => levelModules.filter((m) => m.id === id).flatMap((m) => m.lessons.map((l) => l.id));

// Learning tracks. Level 5 has no lessons: it's Interview Prep plus the final exam.
export const tracks: Track[] = [
  { id: 'academy', title: 'DeepJudge Academy', area: 'deepjudge', phase: 2, lessonIds: academyModules.flatMap((m) => m.lessons.map((l) => l.id)) },
  { id: 'level1', title: 'Level 1 · Foundations', area: 'legal', phase: 5, lessonIds: lessonsOf('lv1') },
  { id: 'level2', title: 'Level 2 · The tech stack', area: 'tech', phase: 5, lessonIds: lessonsOf('lv2') },
  { id: 'level3', title: 'Level 3 · Tier 1 support', area: 'support', phase: 5, lessonIds: lessonsOf('lv3') },
  { id: 'level4', title: 'Level 4 · Admin and adoption', area: 'support', phase: 5, lessonIds: lessonsOf('lv4') },
  { id: 'level5', title: 'Level 5 · Interview ready', area: 'interview', phase: 5, lessonIds: [] },
];
