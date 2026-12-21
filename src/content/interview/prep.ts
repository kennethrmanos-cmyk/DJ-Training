// Generic, public scaffolding for the pitch builder, 30-60-90 plan and
// questions to ask. Personal versions live in src/private/ and load after
// sign-in. Nothing here names the interview firm.

export interface PitchSection {
  id: string;
  title: string;
  prompt: string;
  example: string;
}

export const PITCH_SECTIONS: PitchSection[] = [
  { id: 'hook', title: '1. Who I am (one line)', prompt: 'Your role and the one thing people come to you for.', example: 'I’m the person in my firm who keeps our legal systems running and teaches people to use them.' },
  { id: 'proof', title: '2. Proof (two or three facts)', prompt: 'Concrete admin, support and training examples with numbers.', example: 'I administer our case management system’s users, permissions and templates, and I built the onboarding videos and manual the whole firm now uses.' },
  { id: 'gap', title: '3. The tech-admin question, answered', prompt: 'Name the concern before they do, then answer it with evidence and what you’ve done to close the gap.', example: 'My title isn’t IT, but I’ve been the de facto admin for two platforms, and I’ve studied this platform’s search, filters, permissions and admin setup in depth.' },
  { id: 'why-role', title: '4. Why this role', prompt: 'Support, administration, training and adoption, not building new tools.', example: 'This role is exactly what I enjoy most: being the go-to person who makes a platform work for everyone.' },
  { id: 'why-firm', title: '5. Why this firm', prompt: 'Their platform commitment, their practice area, your fit.', example: 'You’ve already rolled the platform out firmwide, and insurance defense is the world I come from.' },
  { id: 'close', title: '6. Close', prompt: 'One forward-looking sentence.', example: 'I’d like to be the person your attorneys call first, and the reason they don’t need to call twice.' },
];

export const PLAN_306090 = {
  d30: [
    'Learn the setup: how DeepJudge is configured, provisioned (groups, SSO) and connected to iManage and CoCounsel.',
    'Shadow the team on tickets; learn the ticketing tool, SLAs and escalation paths to IT and the vendor.',
    'Read the existing KB, tip sheets and training material; list gaps.',
    'Meet key people: IT, Knowledge Management, Innovation, Records, a few practice-group leaders and heavy users.',
    'Handle Tier 1 tickets with review; start a personal log of repeat questions.',
  ],
  d60: [
    'Own the Tier 1 queue within the 24-hour response standard.',
    'Turn the top repeat questions into KB articles and a one-page tip sheet.',
    'Run first trainings: a practice-group lunch-and-learn and office hours.',
    'Learn the release process; help test the next vendor release.',
    'Start a simple monthly usage and ticket-trend summary.',
  ],
  d90: [
    'Run release testing and change communication for a release end to end.',
    'Recruit practice-group champions; target one low-adoption group with a tailored session.',
    'Propose two or three improvements from ticket trends (training, documentation, configuration).',
    'Report adoption and support metrics to my manager with recommendations.',
  ],
};

export interface AskQuestion {
  id: string;
  group: 'role' | 'setup' | 'adoption' | 'team';
  q: string;
  /** True when it fills in a "Typical setup: confirm" gap in the app. */
  confirms?: boolean;
}

export const ASK_GROUPS: Record<AskQuestion['group'], string> = {
  role: 'The role and success',
  setup: 'Platform setup (things the app marks “confirm”)',
  adoption: 'Training and adoption',
  team: 'Team and ways of working',
};

export const askQuestions: AskQuestion[] = [
  { id: 'ask-success-90', group: 'role', q: 'What would make you say, 90 days in, “this hire was the right call”?' },
  { id: 'ask-top-tickets', group: 'role', q: 'What are the most common DeepJudge tickets the team sees today?' },
  { id: 'ask-split', group: 'role', q: 'How is time split between support, administration, training and adoption work?' },
  { id: 'ask-ticketing-tool', group: 'setup', q: 'Which ticketing tool do you use, and how do users usually reach the team (portal, email, Teams, phone)?', confirms: true },
  { id: 'ask-provisioning', group: 'setup', q: 'How are users provisioned: Entra groups, SCIM, or manually? Who approves access?', confirms: true },
  { id: 'ask-plugins', group: 'setup', q: 'Which DeepJudge entry points are rolled out: the web app, the Outlook plugin, the iManage plugin, CoCounsel?', confirms: true },
  { id: 'ask-sources', group: 'setup', q: 'Which sources are connected besides iManage: SharePoint, email, others?', confirms: true },
  { id: 'ask-cocounsel', group: 'setup', q: 'Which CoCounsel flow do attorneys use with DeepJudge: Attach, or Refine in DeepJudge?', confirms: true },
  { id: 'ask-vendor', group: 'setup', q: 'How does the team work with the vendor: a named support contact, a portal, regular check-ins?', confirms: true },
  { id: 'ask-releases', group: 'setup', q: 'How are vendor releases tested and announced today?', confirms: true },
  { id: 'ask-metrics', group: 'adoption', q: 'Which usage metrics do you track today, and which practice groups are adopting fastest and slowest?', confirms: true },
  { id: 'ask-training', group: 'adoption', q: 'What training exists today, and what has worked best with busy partners?' },
  { id: 'ask-champions', group: 'adoption', q: 'Are there practice-group champions, or is that something you’d like built?' },
  { id: 'ask-team', group: 'team', q: 'How does the team split work, and how would I work with IT, Knowledge Management and Innovation day to day?' },
  { id: 'ask-onboarding', group: 'team', q: 'What does onboarding look like for this role during the first weeks on-site?' },
  { id: 'ask-next', group: 'team', q: 'What are the next steps in the process, and is there anything about my background I can clarify?' },
];
