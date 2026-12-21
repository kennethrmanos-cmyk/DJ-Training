// One place to import all training content from.
export { decks, flashcards, cardsById } from './flashcards';
export { tracks } from './tracks';
export { planItems } from './studyPlan';
export { academyModules, academyUpcoming } from './academy';
export { resourceGroups } from './resources';

/** The build phase the app is currently on. Features from later phases show as "coming soon". */
export const CURRENT_PHASE = 2;
