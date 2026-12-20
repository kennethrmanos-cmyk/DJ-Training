import type { Deck, Flashcard } from '../types';
import { deepjudgeCards } from './deepjudge';
import { legalCards } from './legal';
import { techCards } from './tech';
import { supportCards } from './support';

export const decks: Deck[] = [
  { id: 'deepjudge', title: 'DeepJudge', area: 'deepjudge', description: 'Search, operators, filters, results, workflows, admin and troubleshooting.' },
  { id: 'legal', title: 'Legal & insurance defense', area: 'legal', description: 'Carriers, coverage, billing and how a defense case moves.' },
  { id: 'tech', title: 'Law firm tech', area: 'tech', description: 'iManage, Microsoft 365 and Entra ID, CoCounsel, Copilot, Litify.' },
  { id: 'support', title: 'IT support & ticketing', area: 'support', description: 'ITIL basics, priorities, SLAs, escalation and troubleshooting.' },
];

export const flashcards: Flashcard[] = [...deepjudgeCards, ...legalCards, ...techCards, ...supportCards];

export const cardsById: Record<string, Flashcard> = Object.fromEntries(flashcards.map((c) => [c.id, c]));
