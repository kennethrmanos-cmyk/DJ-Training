import type { Module } from '../types';
import { m1 } from './m1';
import { m2 } from './m2';
import { m3 } from './m3';
import { m4 } from './m4';
import { m5 } from './m5';

/** DeepJudge Academy modules, in order. Add new modules here. */
export const academyModules: Module[] = [m1, m2, m3, m4, m5];

/** Modules planned for a later phase (shown as "coming soon"). */
export const academyUpcoming: { number: number; title: string; phase: number }[] = [
  { number: 6, title: 'Workflows, the Assistant and Agent Skills', phase: 3 },
  { number: 7, title: 'DeepJudge inside CoCounsel Legal', phase: 3 },
  { number: 8, title: 'Security and permissions', phase: 3 },
  { number: 9, title: 'The admin view', phase: 3 },
  { number: 10, title: 'Teaching DeepJudge', phase: 3 },
];
