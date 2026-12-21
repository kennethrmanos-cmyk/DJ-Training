// Every section of the app. `phase` is the build phase that delivers it;
// sections from later phases show a "coming soon" page until then.
export interface NavItem {
  path: string;
  label: string;
  icon: string;
  phase: number;
  description: string;
  /** Short label for the phone's bottom bar. */
  short?: string;
}

export const NAV: NavItem[] = [
  { path: '/', label: 'Home', icon: '🏠', phase: 1, description: 'Countdown, XP, and today\'s session' },
  { path: '/plan', label: 'Study plan', short: 'Plan', icon: '🗓️', phase: 1, description: 'Day-by-day plan to the last study day that rebalances itself' },
  { path: '/academy', label: 'DeepJudge Academy', short: 'Academy', icon: '🎓', phase: 2, description: 'Ten modules, beginner to admin and trainer' },
  { path: '/simulator', label: 'Search Simulator', icon: '🔎', phase: 3, description: 'A practice mock-up of DeepJudge-style search' },
  { path: '/tickets', label: 'Ticket Desk', icon: '🎧', phase: 4, description: 'Clock in and work a simulated support shift' },
  { path: '/interview', label: 'Interview Prep', icon: '💼', phase: 4, description: 'Role plays, technical rapid-fire, questions, pitch, mock interview' },
  { path: '/learn', label: 'Learning path', icon: '📚', phase: 5, description: 'Levels 1–5: legal, tech stack, support, adoption, final exam' },
  { path: '/cards', label: 'Flashcards', short: 'Cards', icon: '🃏', phase: 1, description: 'Four decks with spaced repetition' },
  { path: '/quiz', label: 'Quick quiz', short: 'Quiz', icon: '✅', phase: 1, description: 'Five questions plus anything due for review' },
  { path: '/glossary', label: 'Glossary', icon: '📖', phase: 1, description: 'Search every term' },
  { path: '/resources', label: 'Resources', icon: '🔗', phase: 2, description: 'DeepJudge guides and videos, with checkboxes' },
  { path: '/settings', label: 'Sync & settings', icon: '⚙️', phase: 1, description: 'Sign in to sync, backups, reset' },
];

/** The four tabs in the phone's bottom bar (plus "More"). */
export const PHONE_TABS = ['/', '/plan', '/academy', '/cards'];
