import type { Module } from '../types';
import { l1 } from './l1';
import { l2 } from './l2';
import { l3 } from './l3';
import { l4 } from './l4';

/** Learning path Levels 1–4 (Level 5 is Interview Prep plus the final exam). */
export const levelModules: Module[] = [l1, l2, l3, l4];
