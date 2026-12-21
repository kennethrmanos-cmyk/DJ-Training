import type { PlanItem } from './types';

// The study plan, in learning order. Priority 1 = must do before the interview
// (Ticket Desk, interview prep, core DeepJudge search skills). When time runs
// short, the planner drops priority 3 first, then 2.
export const planItems: PlanItem[] = [
  { id: 'p-cards-start', title: 'Starter flashcards: DeepJudge deck', area: 'deepjudge', minutes: 15, priority: 1, device: 'phone', route: '/cards/study?deck=deepjudge&n=20', phase: 1 },
  { id: 'p-dj-1', title: 'Academy 1: What DeepJudge is and why firms buy it', area: 'deepjudge', minutes: 20, priority: 2, device: 'phone', route: '/academy/dj1', phase: 2, moduleIds: ['dj1'] },
  { id: 'p-dj-2', title: 'Academy 2: How AI search works', area: 'deepjudge', minutes: 20, priority: 2, device: 'phone', route: '/academy/dj2', phase: 2, moduleIds: ['dj2'] },
  { id: 'p-dj-3', title: 'Academy 3: Searching like a pro', area: 'deepjudge', minutes: 20, priority: 1, device: 'phone', route: '/academy/dj3', phase: 2, moduleIds: ['dj3'] },
  { id: 'p-dj-4', title: 'Academy 4: Filters', area: 'deepjudge', minutes: 20, priority: 1, device: 'phone', route: '/academy/dj4', phase: 2, moduleIds: ['dj4'] },
  { id: 'p-dj-5', title: 'Academy 5: Reading results', area: 'deepjudge', minutes: 15, priority: 2, device: 'phone', route: '/academy/dj5', phase: 2, moduleIds: ['dj5'] },
  { id: 'p-sim-1', title: 'Search Simulator: challenges and "Fix my search"', area: 'deepjudge', minutes: 30, priority: 1, device: 'laptop', route: '/simulator', phase: 3, badgeId: 'badge-search-pro' },
  { id: 'p-dj-8', title: 'Academy 8: Security and permissions', area: 'deepjudge', minutes: 15, priority: 1, device: 'phone', route: '/academy/dj8', phase: 3, moduleIds: ['dj8'] },
  { id: 'p-dj-6', title: 'Academy 6: Workflows, the Assistant and Agent Skills', area: 'deepjudge', minutes: 20, priority: 2, device: 'phone', route: '/academy/dj6', phase: 3, moduleIds: ['dj6'] },
  { id: 'p-dj-7', title: 'Academy 7: DeepJudge inside CoCounsel Legal', area: 'deepjudge', minutes: 10, priority: 2, device: 'phone', route: '/academy/dj7', phase: 3, moduleIds: ['dj7'] },
  { id: 'p-tix-1', title: 'Ticket Desk shift #1', area: 'support', minutes: 45, priority: 1, device: 'laptop', route: '/tickets', phase: 4 },
  { id: 'p-iq-1', title: 'Interview questions: about you and DeepJudge scenarios', area: 'interview', minutes: 30, priority: 1, device: 'phone', route: '/interview', phase: 4 },
  { id: 'p-iq-explainer', title: '60-second explainer and DeepJudge demo script', area: 'interview', minutes: 25, priority: 1, device: 'phone', route: '/interview', phase: 4 },
  { id: 'p-dj-9', title: 'Academy 9: Admin view', area: 'deepjudge', minutes: 20, priority: 2, device: 'phone', route: '/academy/dj9', phase: 3, moduleIds: ['dj9'] },
  { id: 'p-dj-10', title: 'Academy 10: Teaching DeepJudge', area: 'deepjudge', minutes: 20, priority: 2, device: 'phone', route: '/academy/dj10', phase: 3, moduleIds: ['dj10'] },
  { id: 'p-tix-2', title: 'Ticket Desk shift #2', area: 'support', minutes: 45, priority: 2, device: 'laptop', route: '/tickets', phase: 4 },
  { id: 'p-iq-2', title: 'Role plays: first pass through all three characters', area: 'interview', minutes: 30, priority: 1, device: 'phone', route: '/interview/roleplays', phase: 5 },
  { id: 'p-rapid-1', title: 'Technical rapid-fire: first round (10 questions)', area: 'interview', minutes: 10, priority: 1, device: 'phone', route: '/interview/rapid?n=10', phase: 5 },
  { id: 'p-l3', title: 'Level 3: Ticketing and the troubleshooting playbook', area: 'support', minutes: 30, priority: 2, device: 'phone', route: '/learn/lv3', phase: 5, moduleIds: ['lv3'] },
  { id: 'p-l2', title: 'Level 2: iManage, Microsoft 365 and AI literacy', area: 'tech', minutes: 30, priority: 2, device: 'phone', route: '/learn/lv2', phase: 5, moduleIds: ['lv2'] },
  { id: 'p-pitch', title: 'Pitch builder, 30-60-90 plan, questions to ask', area: 'interview', minutes: 25, priority: 1, device: 'phone', route: '/interview/pitch', phase: 5 },
  { id: 'p-l4', title: 'Level 4: Access management and adoption', area: 'support', minutes: 30, priority: 2, device: 'phone', route: '/learn/lv4', phase: 5, moduleIds: ['lv4'] },
  { id: 'p-rapid-2', title: 'Technical rapid-fire: second round (10 questions)', area: 'interview', minutes: 10, priority: 1, device: 'phone', route: '/interview/rapid?n=10', phase: 5 },
  { id: 'p-l1', title: 'Level 1: Insurance defense and carrier billing', area: 'legal', minutes: 35, priority: 3, device: 'phone', route: '/learn/lv1', phase: 5, moduleIds: ['lv1'] },
  { id: 'p-cards-all', title: 'Flashcard review: all four decks', area: 'deepjudge', minutes: 15, priority: 3, device: 'phone', route: '/cards', phase: 1 },
  // Final three days: role plays, technical rapid-fire and the tech-admin answer.
  { id: 'p-final-gap-1', title: 'Your answer to “not much tech admin”: practice until you rate it 5', area: 'interview', minutes: 15, priority: 1, device: 'phone', route: '/interview/q/iq-tech-admin-gap', phase: 5, fixedDate: '2030-01-12' },
  { id: 'p-final-rp-1', title: 'Role plays: the four attorney scenarios', area: 'interview', minutes: 35, priority: 1, device: 'phone', route: '/interview/roleplays', phase: 5, fixedDate: '2030-01-12' },
  { id: 'p-final-rapid-1', title: 'Technical rapid-fire: all questions, out loud', area: 'interview', minutes: 25, priority: 1, device: 'phone', route: '/interview/rapid?n=99', phase: 5, fixedDate: '2030-01-12' },
  { id: 'p-mock-1', title: 'Mock interview day, part 1: exam warm-up and three role plays', area: 'interview', minutes: 45, priority: 1, device: 'phone', route: '/interview/mock', phase: 5, fixedDate: '2030-01-13' },
  { id: 'p-final-rp-2', title: 'Role plays: the paralegal and manager scenarios', area: 'interview', minutes: 30, priority: 1, device: 'phone', route: '/interview/roleplays', phase: 5, fixedDate: '2030-01-13' },
  { id: 'p-final-rapid-2', title: 'Technical rapid-fire: only the ones you missed', area: 'interview', minutes: 10, priority: 1, device: 'phone', route: '/interview/rapid?n=99&missed=1', phase: 5, fixedDate: '2030-01-13' },
  { id: 'p-mock-2', title: 'Mock interview day, part 2: rapid-fire, five timed questions, readiness score', area: 'interview', minutes: 30, priority: 1, device: 'phone', route: '/interview/mock', phase: 5, fixedDate: '2030-01-14' },
  { id: 'p-final-gap-2', title: 'Final run: the tech-admin answer and your 60–90 second pitch', area: 'interview', minutes: 15, priority: 1, device: 'phone', route: '/interview/q/iq-tech-admin-gap', phase: 5, fixedDate: '2030-01-14' },
  { id: 'p-final-rp-3', title: 'Replay your two lowest-scoring role plays', area: 'interview', minutes: 20, priority: 1, device: 'phone', route: '/interview/roleplays', phase: 5, fixedDate: '2030-01-14' },
  { id: 'p-final-ask', title: 'Pick your questions to ask; skim the level recaps', area: 'interview', minutes: 10, priority: 2, device: 'phone', route: '/interview/ask', phase: 5, fixedDate: '2030-01-14' },
];
