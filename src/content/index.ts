// One place to import all training content from.
export { decks, flashcards, cardsById } from './flashcards';
export { tracks } from './tracks';
export { planItems } from './studyPlan';
export { academyModules, academyUpcoming } from './academy';
export { levelModules } from './levels';
import { academyModules } from './academy';
import { levelModules } from './levels';
/** Every module with lessons: the DeepJudge Academy, then Learning path Levels 1–4. */
export const allModules = [...academyModules, ...levelModules];
export { resourceGroups } from './resources';

/** The build phase the app is currently on. Features from later phases show as "coming soon". */
export const CURRENT_PHASE = 5;
