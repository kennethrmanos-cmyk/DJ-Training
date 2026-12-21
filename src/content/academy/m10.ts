import type { Module } from '../types';
import { S } from './sources';

export const m10: Module = {
  id: 'dj10',
  track: 'academy',
  number: 10,
  title: 'Teaching DeepJudge',
  summary: 'A 15-minute practice-group demo, a one-page quick-start tip sheet, the top 10 search tips, FAQ answers in plain English, and how to win over a skeptical partner.',
  lessons: [
    {
      id: 'dj10-1',
      title: 'The 15-minute practice-group demo',
      minutes: 7,
      pages: [
        {
          heading: 'Shape: hook, three wins, hands-on, follow-up',
          blocks: [
            { type: 'pairs', rows: [
              { label: '0–2 min: hook', text: 'Start with their work: “How long did it take to find our last qualified immunity MSJ?” Promise one thing: “You’ll leave able to find any prior brief in under a minute.”' },
              { label: '2–7 min: three wins', text: '1) A Google-style search with their terms. 2) Remove a pre-set filter to find an email. 3) Select results and Use in Workflow (or send them to CoCounsel).' },
              { label: '7–12 min: hands-on', text: 'Everyone runs one search on their own matter. Walk the room; fix filters live.' },
              { label: '12–15 min: questions + next step', text: 'Hand out the tip sheet; book office hours; name the group’s champion.' },
            ] },
            { type: 'tip', text: 'Use their practice area’s real document types (MSJs, coverage opinions, expert outlines, carrier reports). Keep it short; billable attorneys will give you 15 minutes, not 60.' },
          ],
        },
        {
          heading: 'Demo script (insurance defense group)',
          blocks: [
            { type: 'list', ordered: true, items: [
              '“Type like Google, not like ChatGPT.” Search `qualified immunity summary judgment`. Point out the paragraph preview and relevance.',
              '“Sort by newest; the draft with tracked changes is hidden by the Redline pre-set.” Show the duplicates indicator.',
              '“Looking for an email? Remove the Emails pre-set.” Search `budget approved`.',
              '“Click a client name to filter.” Then show Clear all filters: “if search ever finds nothing, check these chips first.”',
              '“Now put it to work.” Select two motions → Use in Workflow → “List the arguments and key cases.” Open a cited source.',
              '“You only ever see what you can open in iManage.”',
            ] },
          ],
        },
      ],
      sources: [S.guide, S.product],
    },
    {
      id: 'dj10-2',
      title: 'Tip sheet and top 10 search tips',
      minutes: 6,
      pages: [
        {
          heading: 'Top 10 search tips',
          blocks: [
            { type: 'list', ordered: true, items: [
              'Type keywords and concepts, like Google. Not “please find me…”.',
              'Search by meaning: “late notice” finds “untimely tender”.',
              'Nothing found? Check the filter chips and **Clear all filters**.',
              'Pre-sets hide emails, attachments and redlines. Remove one with its “x”.',
              '`+word` requires a word; `-word` excludes it (anywhere in the document).',
              '`"exact phrase"` only when the exact wording matters.',
              'AND / OR / NOT / NEAR in capitals switch on Boolean Mode: literal matching.',
              'Click a client, matter or author on a result to filter by it.',
              'Sort by newest or switch to Table view to scan many results.',
              'Found it? Add to Collection, share the link, or Use in Workflow, and check the sources.',
            ] },
          ],
        },
        {
          heading: 'The one-page quick-start tip sheet',
          blocks: [
            { type: 'list', items: [
              '**Top:** what DeepJudge is in one sentence and how to open it (web app, plugins, inside CoCounsel).',
              '**Middle:** three screenshots: the search bar, the filter chips, the results actions.',
              '**Side box:** the top 5 tips above.',
              '**Bottom:** “Can’t find it?” checklist (filters → words → saved in DMS? → saved over an hour ago? → access?) and how to reach support (24-hour response).',
            ] },
            { type: 'tip', text: 'Short how-to videos (2–3 minutes each) and a champion in each practice group make the tip sheet stick.' },
          ],
        },
      ],
      sources: [S.guide],
    },
    {
      id: 'dj10-3',
      title: 'FAQ answers and skeptical partners',
      minutes: 7,
      pages: [
        {
          heading: 'FAQ in plain English',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'What can I search?', text: 'Anything you can open in the DMS, including filed emails. Files only on your laptop aren’t searchable.' },
              { label: 'Why don’t I see what my colleague sees?', text: 'You each see only what you’re allowed to open. Also check your filters.' },
              { label: 'I just saved it. Where is it?', text: 'Give it a few minutes, up to about an hour, to be indexed.' },
              { label: 'Does it search the internet?', text: 'No, not by default. Some workflows can use approved external sources if the firm enables them.' },
              { label: 'Does the AI learn from our files?', text: 'No. DeepJudge doesn’t train on firm data.' },
              { label: 'What languages?', text: 'English, German, Italian and French.' },
              { label: 'How do I share a search?', text: 'Copy the link. Each person who opens it sees only what they can access.' },
            ] },
          ],
        },
        {
          heading: 'The skeptical senior partner',
          blocks: [
            { type: 'list', items: [
              '**Listen first:** what went wrong before? (“AI makes things up”, “I don’t have time”.)',
              '**What’s in it for them:** faster first drafts, less write-off on research time, consistency across offices, and carriers that limit research hours.',
              '**One win, on their matter, in 5 minutes:** find their best prior brief on a defense they use every week.',
              '**Address risk honestly:** permission-aware, no training on firm data, and sources to check every answer.',
              '**Use their people:** teach their paralegal or associate champion; let results spread.',
              '**Follow up** in a week with one tip that fits their practice.',
            ] },
            { type: 'example', text: '“I’m not asking you to change how you practice. Give me five minutes and one brief you wish you could find faster.”' },
          ],
        },
        {
          heading: 'At Firm',
          firm: true,
          blocks: [
            { type: 'p', text: 'Firm’s story is the **“shared-knowledge philosophy”**: every office working from the same knowledge. Tie training to that: “a Charlotte associate can reuse Atlanta’s best qualified immunity brief in a minute.” Also link it to the case study goals: faster ramp-up in unfamiliar practice areas, and consistent work for clients and carriers.' },
          ],
        },
      ],
      sources: [S.guide, S.security, S.firmCase],
    },
  ],
  quiz: [
    {
      id: 'dj10-q1',
      prompt: 'How should a 15-minute practice-group demo start?',
      options: [
        'With the vendor’s company history',
        'With a hook from their own work and one clear promise',
        'With a 40-slide deck',
        'With the admin settings',
      ],
      answer: 1,
      explanation: 'Start from their pain (finding prior work), promise one outcome, then show three quick wins.',
    },
    {
      id: 'dj10-q2',
      prompt: 'Which tip belongs at the top of a quick-start sheet’s “Can’t find it?” box?',
      options: ['Restart your computer', 'Check the filter chips and clear filters', 'Use Boolean Mode', 'Call the vendor'],
      answer: 1,
      explanation: 'Leftover filters and pre-sets are the #1 cause of “I can’t find anything.”',
    },
    {
      id: 'dj10-q3',
      prompt: 'A senior partner says, “AI makes things up; I won’t use it.” Best response?',
      options: [
        'Argue that AI never makes mistakes.',
        'Agree it can, explain that DeepJudge finds the firm’s own documents and every AI answer links to its sources, and offer a 5-minute win on their matter.',
        'Report them to the managing partner.',
        'Skip their group.',
      ],
      answer: 1,
      explanation: 'Acknowledge the risk honestly, show how sources reduce it, and earn trust with one useful win.',
    },
    {
      id: 'dj10-q4',
      prompt: 'Which adoption tactic fits busy billable attorneys best?',
      options: ['A mandatory 3-hour course', 'Short demos, 2–3 minute videos, office hours and a champion in each group', 'A 50-page manual', 'Emailing release notes'],
      answer: 1,
      explanation: 'Small, practical, practice-specific and peer-led.',
    },
    {
      id: 'dj10-q5',
      prompt: 'What is the plain-English answer to “Does DeepJudge search the internet?”',
      options: ['Yes, always', 'No, not by default; some workflows can use approved external sources if the firm enables them', 'Only Google', 'Only Westlaw'],
      answer: 1,
      explanation: 'Firm knowledge only by default; approved external sources are an opt-in.',
    },
  ],
  explainBack: {
    prompt: 'Give your 60-second pitch for a 15-minute DeepJudge session to an insurance defense practice group.',
    modelAnswer: [
      'Hook: “How long did it take to find our last MSJ on qualified immunity? Today you’ll find any prior brief in under a minute.”',
      'Three wins: a Google-style search with sort by newest; removing a pre-set to find an email; selecting results and using a workflow, then checking the source.',
      'Then everyone tries one search on their own matter, I hand out a one-page tip sheet, book office hours, and name a champion in the group.',
    ],
  },
  recap: [
    '15-minute demo: hook → three wins → hands-on → tip sheet and next step.',
    'Top tips: Google-style; meaning over exact words; check filter chips; pre-sets; + - "quotes"; Boolean in capitals.',
    'Tip sheet: one page, screenshots, top tips, a “Can’t find it?” checklist, how to get help.',
    'FAQ answers: DMS only, permissions, indexing time, no internet by default, no training on data, four languages, share by link.',
    'Skeptical partner: listen, what’s in it for them, one 5-minute win on their matter, honest about risk, follow up.',
  ],
};
