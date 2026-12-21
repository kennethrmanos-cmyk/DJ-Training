import type { Module } from '../types';
import { S } from './sources';

export const m5: Module = {
  id: 'dj5',
  track: 'academy',
  number: 5,
  title: 'Reading results',
  summary: 'Paragraph previews, relevance, duplicates, list and table views, what you can do with a result, collections and sharing, plus the search FAQ as a troubleshooting checklist.',
  lessons: [
    {
      id: 'dj5-1',
      title: 'Anatomy of the results page',
      minutes: 6,
      pages: [
        {
          heading: 'What each result shows',
          blocks: [
            { type: 'list', items: [
              '**Paragraph preview:** the most relevant paragraph of the document, so you can judge it without opening it.',
              '**Relevance level:** results are sorted by relevance, most pertinent first.',
              '**Metadata:** from the DMS (client, matter, author, dates) plus DeepJudge’s AI classifiers. Which fields appear depends on firm configuration.',
            ] },
          ],
        },
        {
          heading: 'Duplicates are grouped',
          blocks: [
            { type: 'p', text: 'DeepJudge automatically detects **duplicates** (and near-duplicates) and hides them behind an **indicator** on the result. Click it to expand and compare the copies or versions.' },
            { type: 'example', text: 'Ticket: “I only see one version of my brief; where are the others?” Show the user the duplicate indicator on that result and expand it.' },
          ],
        },
        {
          heading: 'List view vs. Table view',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'List view', text: 'Results with paragraph previews. Best for reading and judging relevance.' },
              { label: 'Table view', text: 'Sortable columns of metadata. Best for scanning many results, e.g. sorting by date to find the most recent.' },
            ] },
          ],
        },
      ],
      sources: [S.guide, S.product],
    },
    {
      id: 'dj5-2',
      title: 'From result to work: actions, collections, sharing',
      minutes: 7,
      pages: [
        {
          heading: 'What you can do with a result',
          blocks: [
            { type: 'list', items: [
              'Open it, or **open it in the DMS** (iManage)',
              'Copy text from the preview',
              'View its metadata',
              'Download it',
              'Send it to the **DeepJudge Assistant** to ask questions about it',
            ] },
            { type: 'tip', text: 'Inside a document preview, **Ctrl+F** searches within the document. Handy for long briefs and transcripts.' },
          ],
        },
        {
          heading: 'Collections and Workflows',
          blocks: [
            { type: 'p', text: 'Select results and **Add to Collection** to keep a working set (e.g. “Best QI MSJ briefs”). Or choose **Use in Workflow** to run an AI workflow on them, such as a summary or comparison.' },
            { type: 'p', text: '**Dynamic Collections** (launched Dec 2026) are defined by substance, not folders, and keep adding relevant new work automatically while respecting permissions and ethical walls. DeepJudge’s examples include analyzing litigation strategies and assessing regulatory exposure.' },
            { type: 'confirm', text: 'New features like Dynamic Collections may not be enabled everywhere yet. Confirm what’s turned on in the firm’s instance.' },
          ],
        },
        {
          heading: 'Sharing a search',
          blocks: [
            { type: 'p', text: 'To share a search, **copy the query URL**. Anyone who opens it runs the same search, but **sees only the documents they have access to**.' },
            { type: 'example', text: '“My colleague sent me her search link, but I see different documents.” Permissions working as designed. Explain kindly; it protects clients and ethical walls.' },
          ],
        },
      ],
      sources: [S.guide, S.dynamicCollections],
    },
    {
      id: 'dj5-3',
      title: 'The search FAQ as a Tier 1 checklist',
      minutes: 6,
      pages: [
        {
          heading: 'The answers you’ll give every week',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'What can I search?', text: 'Any document or email you can access in the DMS (plus other connected sources).' },
              { label: 'My file isn’t there', text: 'Files saved only on your own computer aren’t searchable. File it to the DMS.' },
              { label: 'I just saved it', text: 'New DMS documents take a few minutes up to about an hour to index.' },
              { label: 'Search stopped working, works for others', text: 'Check and clear active filters; then contact IT.' },
              { label: 'Colleague sees different results', text: 'Results follow each person’s DMS permissions.' },
              { label: 'Does it search the internet?', text: 'Not by default. Some workflows can reach approved external sources only if enabled.' },
              { label: 'Languages', text: 'English, German, Italian and French, detected automatically or set manually.' },
            ] },
          ],
        },
        {
          heading: 'A quick triage order',
          blocks: [
            { type: 'list', ordered: true, items: [
              '**Filters:** pre-sets, leftovers or saved filters hiding things?',
              '**Query:** chat-style sentence? Accidental Boolean Mode? Too many `+` terms?',
              '**Location:** is the document actually in the DMS, correctly profiled?',
              '**Timing:** filed within the last hour?',
              '**Permissions:** does this user have access in iManage? (Different results are often by design.)',
              '**Scope:** one user, one office, or everyone? Everyone means an outage, so escalate.',
            ] },
            { type: 'tip', text: 'Most “DeepJudge is broken” tickets are solved at steps 1–3 in a few minutes. That’s the Tier 1 sweet spot.' },
          ],
        },
      ],
      sources: [S.guide],
    },
  ],
  quiz: [
    {
      id: 'dj5-q1',
      prompt: '“I only see one copy of my brief, but I know there are several.” What should you show the user?',
      options: ['The Table view', 'The duplicate indicator on the result, which expands to show the other copies', 'The Boolean Mode switch', 'The Redline filter'],
      answer: 1,
      explanation: 'Duplicates are hidden behind an indicator on the result. Expanding it shows the duplicate versions.',
    },
    {
      id: 'dj5-q2',
      prompt: 'An attorney wants to find the most recent of 40 matching briefs quickly. Best view?',
      options: ['List view', 'Table view, sorted by date', 'Document preview', 'The Assistant'],
      answer: 1,
      explanation: 'Table view gives sortable metadata columns, ideal for sorting by date across many results.',
    },
    {
      id: 'dj5-q3',
      prompt: 'Which is NOT one of the actions on a search result?',
      options: ['Open it in the DMS', 'Send it to the DeepJudge Assistant', 'Change its ethical wall', 'Download it'],
      answer: 2,
      explanation: 'Users can open, copy text, view metadata, open in the DMS, download or send to the Assistant. Ethical walls are managed in the DMS/walls tool, never from search.',
    },
    {
      id: 'dj5-q4',
      prompt: 'A partner shares a search link with an associate who sees fewer documents. What do you tell the associate?',
      options: [
        'The link is broken; resend it.',
        'Shared links show each person only what they have access to, so it’s working as designed.',
        'Clear your browser cache.',
        'The partner’s results are wrong.',
      ],
      answer: 1,
      explanation: 'Sharing copies the query URL. Each viewer sees results filtered by their own permissions.',
    },
    {
      id: 'dj5-q5',
      prompt: 'Which languages does DeepJudge search support?',
      options: ['English only', 'English and Spanish', 'English, German, Italian and French', 'Every language'],
      answer: 2,
      explanation: 'English, German, Italian and French, detected automatically or set manually.',
    },
  ],
  explainBack: {
    prompt: 'List the triage order you’d follow for “I can’t find my document in DeepJudge,” and say why you check those things first.',
    modelAnswer: [
      'Filters first (pre-sets, leftovers, saved filters), then the query itself (chat-style, accidental Boolean, too many + terms).',
      'Then: is it really filed in iManage with the right profile, was it saved in the last hour, and does this user have access?',
      'Finally scope: one user or many. Most tickets are solved in the first three checks, and anything affecting many users is escalated fast.',
    ],
  },
  recap: [
    'Each result shows its most relevant paragraph, a relevance level and metadata (DMS + AI; fields vary by firm).',
    'Duplicates hide behind an indicator; expand it. List view to read, Table view to sort.',
    'Result actions: open, copy text, view metadata, open in DMS, download, send to Assistant. Ctrl+F inside previews.',
    'Add to Collection / Use in Workflow; Dynamic Collections (Dec 2026) grow automatically.',
    'Share a query by URL. Each person sees only what they can access.',
    'Triage: filters → query → location → timing → permissions → scope.',
  ],
};
