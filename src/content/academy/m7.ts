import type { Module } from '../types';
import { S } from './sources';

export const m7: Module = {
  id: 'dj7',
  track: 'academy',
  number: 7,
  title: 'DeepJudge inside CoCounsel Legal',
  summary: 'How firm knowledge from DeepJudge gets into a CoCounsel Legal chat: the newer automatic flow with “Refine in DeepJudge”, the older Attach flow, limits, and the tickets they cause.',
  lessons: [
    {
      id: 'dj7-1',
      title: 'Why the two products fit together',
      minutes: 5,
      pages: [
        {
          heading: 'Research plus firm knowledge',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'CoCounsel Legal (Thomson Reuters)', text: 'AI assistant for research, drafting and document analysis, connected to Westlaw content.' },
              { label: 'DeepJudge', text: 'Permission-aware search over the firm’s own work: briefs, memos, opinions, emails in the DMS.' },
              { label: 'Together', text: 'An attorney can draft with the law (Westlaw) and with what the firm has already done (DeepJudge) in one chat.' },
            ] },
            { type: 'p', text: 'Thomson Reuters and DeepJudge announced a partnership in October 2025. It is a partnership, not an acquisition: Thomson Reuters offers DeepJudge alongside CoCounsel, and DeepJudge search is built into CoCounsel Legal.' },
          ],
        },
        {
          heading: 'At Firm',
          firm: true,
          blocks: [
            { type: 'p', text: 'Per the Thomson Reuters case study, Firm deployed **CoCounsel Legal** firmwide in early 2026 and integrated **DeepJudge** into it, so attorneys can use the firm’s internal knowledge alongside Westlaw research. Supporting that connection is likely part of the job.' },
            { type: 'confirm', text: 'Which CoCounsel flow Firm’s attorneys see (the newer automatic one or the older Attach menu) is a great question for interview day.' },
          ],
        },
      ],
      sources: [S.trPartnership, S.hron, S.firmCase],
    },
    {
      id: 'dj7-2',
      title: 'The two flows, step by step',
      minutes: 7,
      pages: [
        {
          heading: 'Newer flow: automatic, with “Refine in DeepJudge”',
          blocks: [
            { type: 'p', text: 'Prerequisite: an active DeepJudge subscription. (Not available in Thomson Reuters’ FedRAMP environment.)' },
            { type: 'list', ordered: true, items: [
              'In the CoCounsel Legal chat, **describe the documents you want**. You don’t need to say “DeepJudge”: CoCounsel searches the firm’s DeepJudge repository automatically and shows matches in the chat.',
              '**Review** the documents it shows and **select** the ones that fit. They’re added to the conversation.',
              'Not the right ones? Select **Refine in DeepJudge**. In DeepJudge, use the agent chat to search, select documents or collections, then select **Add to CoCounsel** to send them back.',
              'Prompt CoCounsel to work with them. Answers include **citations linked to the DeepJudge documents**, which you can compare side by side with the source.',
            ] },
            { type: 'warn', text: 'Limit: **up to 200 documents** at once. A collection with more than 200 documents can’t be processed. Narrow it first.' },
          ],
        },
        {
          heading: 'Older flow: the Attach dropdown',
          blocks: [
            { type: 'list', ordered: true, items: [
              'Start a new CoCounsel chat.',
              'Open the **Attach** dropdown and choose **DeepJudge search**.',
              '**Sign in** to DeepJudge if prompted.',
              'Search, select documents, and they’re attached to the chat. (Older help text mentioned a small file limit, around 10 files.)',
            ] },
            { type: 'confirm', text: 'Both flows appear in Thomson Reuters help material, and the newer one replaced the older one. Typical setup: confirm with the firm which one users see before writing a tip sheet.' },
          ],
        },
      ],
      sources: [S.trUse, S.trSearchOld],
    },
    {
      id: 'dj7-3',
      title: 'CoCounsel + DeepJudge tickets',
      minutes: 6,
      pages: [
        {
          heading: '“CoCounsel keeps asking me to sign in to DeepJudge”',
          blocks: [
            { type: 'list', ordered: true, items: [
              'Scope it: one user or many? Since when? Which browser?',
              'Have them sign in once through the prompt and complete MFA. Check that they’re in the right DeepJudge/SSO group and have a license.',
              'Try a fresh browser session (private window). Blocked third-party cookies and pop-ups are common culprits for embedded sign-ins.',
              'Still looping? Gather evidence (time, screenshots, browser version, a HAR file if asked) and escalate to IT/identity, then to the vendor. Many users = a P2 or higher incident.',
            ] },
          ],
        },
        {
          heading: 'Other common ones',
          blocks: [
            { type: 'pairs', rows: [
              { label: '“CoCounsel didn’t find our brief”', text: 'Same triage as search: is it in the DMS, indexed (under an hour old?), and can this user access it? Then try Refine in DeepJudge with better keywords.' },
              { label: '“It says my collection is too big”', text: 'Over 200 documents. Narrow with filters (date, matter, type) or split into smaller collections.' },
              { label: '“My colleague’s chat shows documents I can’t open”', text: 'Permissions follow each user. Working as designed. Don’t share around a wall.' },
              { label: '“The answer cited the wrong document”', text: 'Compare the citation side by side, verify, and report the example.' },
            ] },
            { type: 'tip', text: 'Know who owns what: CoCounsel issues go to Thomson Reuters support, DeepJudge issues to DeepJudge, sign-in issues often to the firm’s identity team first.' },
          ],
        },
      ],
      sources: [S.trUse, S.guide, S.typicalSetup],
    },
  ],
  quiz: [
    {
      id: 'dj7-q1',
      prompt: 'In the newer CoCounsel Legal flow, what does an attorney do when the automatically found documents aren’t right?',
      options: ['Start over in Westlaw', 'Select “Refine in DeepJudge”, search there, then “Add to CoCounsel”', 'Email the documents to CoCounsel', 'Call Thomson Reuters'],
      answer: 1,
      explanation: 'Refine in DeepJudge opens DeepJudge’s agent chat; selected documents or collections go back with Add to CoCounsel.',
    },
    {
      id: 'dj7-q2',
      prompt: 'How many documents can be sent to CoCounsel Legal at once in the newer flow?',
      options: ['10', '50', '200', 'Unlimited'],
      answer: 2,
      explanation: 'Up to 200; a larger collection can’t be processed.',
    },
    {
      id: 'dj7-q3',
      prompt: 'In the older flow, how did a user bring in DeepJudge results?',
      options: ['Attach dropdown → DeepJudge search', 'Drag files from the desktop', 'Paste a share link', 'Through Outlook'],
      answer: 0,
      explanation: 'Start a chat, open Attach, choose DeepJudge search, and sign in if prompted.',
    },
    {
      id: 'dj7-q4',
      prompt: 'What is the relationship between Thomson Reuters and DeepJudge?',
      options: ['TR acquired DeepJudge', 'A partnership (since Oct 2025) that builds DeepJudge into CoCounsel Legal', 'Competitors with no connection', 'DeepJudge owns CoCounsel'],
      answer: 1,
      explanation: 'It is a partnership, not an acquisition.',
    },
    {
      id: 'dj7-q5',
      prompt: 'Many users report CoCounsel repeatedly asking them to sign in to DeepJudge since this morning. Best first move?',
      options: [
        'Tell each user to clear cookies and close the tickets.',
        'Treat it as a wider incident: confirm scope, gather evidence, alert IT/identity and the vendor, and update users.',
        'Wait a week.',
        'Turn off the integration yourself.',
      ],
      answer: 1,
      explanation: 'Many users at once means something changed centrally. Scope, escalate with evidence, communicate.',
    },
  ],
  explainBack: {
    prompt: 'Walk an attorney through getting three prior coverage opinions into a CoCounsel Legal chat, using the newer flow.',
    modelAnswer: [
      'In the CoCounsel chat, describe what you want: “our prior coverage opinions on late notice.” CoCounsel searches DeepJudge automatically.',
      'Select the right three. If they aren’t there, click Refine in DeepJudge, search with keywords, select them, and click Add to CoCounsel.',
      'Then prompt: “Compare the conclusions on prejudice.” Check each linked citation side by side. Remember the 200-document limit.',
    ],
  },
  recap: [
    'CoCounsel Legal = research and drafting with Westlaw; DeepJudge = the firm’s own knowledge. Partnership since Oct 2025.',
    'Newer flow: describe documents in chat → select → Refine in DeepJudge → Add to CoCounsel. Up to 200 docs.',
    'Older flow: Attach → DeepJudge search → sign in → select.',
    'Answers cite DeepJudge documents; compare side by side.',
    'Sign-in loops: scope, retry cleanly, check group/license, escalate with evidence.',
    'Know who owns the issue: TR, DeepJudge, or the firm’s identity team.',
  ],
};
