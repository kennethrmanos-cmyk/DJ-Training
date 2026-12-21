import type { Module } from '../types';
import { S } from './sources';

export const m4: Module = {
  id: 'dj4',
  track: 'academy',
  number: 4,
  title: 'Filters',
  summary: 'Pre-set filters (the #1 cause of “I can’t find anything”), metadata, date and exclusion filters, and the AI filters: AI-Predicted Class, SALI properties and Redline.',
  lessons: [
    {
      id: 'dj4-1',
      title: 'Pre-set filters: the #1 support issue',
      minutes: 6,
      pages: [
        {
          heading: 'Three ways to apply a filter',
          blocks: [
            { type: 'list', ordered: true, items: [
              'From the **query box**: start typing a filter and pick it from autocomplete.',
              'From the **filter menu on the left** after you search.',
              'By **clicking a metadata value** shown on a result (e.g. click the client name to filter to that client).',
            ] },
          ],
        },
        {
          heading: 'Pre-set filters are on by default',
          blocks: [
            { type: 'p', text: '**Pre-set filters** sit just below the main search bar and apply automatically. By default they **exclude**:' },
            { type: 'list', items: ['**Redlined documents** (drafts with tracked changes)', '**Email attachments**', '**Emails**'] },
            { type: 'p', text: 'This keeps results clean, but it surprises users. To include those documents, remove the pre-set filter by clicking its **“x”**.' },
            { type: 'warn', text: '“Why don’t emails show up?” and “I can’t find the attachment from that email” are almost always the pre-set filters doing their job.' },
          ],
        },
        {
          heading: '“It works for my assistant but not for me”',
          blocks: [
            { type: 'p', text: 'The guide’s FAQ answer: if search suddenly returns nothing but works for colleagues, **check for active filters and clear them** first. Only then contact IT.' },
            { type: 'list', ordered: true, items: [
              'Ask the user to look just under the search bar and in the left filter menu for anything active.',
              'Clear filters (remove each with its x) and rerun the same query.',
              'Still nothing? Compare with a colleague’s identical search, check for Boolean Mode, then escalate.',
            ] },
            { type: 'p', text: 'The guide also covers **saving filters** for reuse. A saved filter applied and forgotten is another way users end up with “no results.”' },
            { type: 'confirm', text: 'How saved filters and default pre-sets are configured can vary by firm configuration. Confirm the local defaults.' },
          ],
        },
      ],
      sources: [S.guide],
    },
    {
      id: 'dj4-2',
      title: 'Metadata, date and exclusion filters',
      minutes: 5,
      pages: [
        {
          heading: 'DMS metadata filters',
          blocks: [
            { type: 'p', text: 'Results carry metadata from the DMS profile: typically **client, matter, author, document type/class, and dates**. The guide calls these “frequently used DMS filters.” Exactly which fields appear **depends on the firm’s configuration**.' },
            { type: 'example', text: 'A partner wants only her own prior work: filter Author = her name. A KM attorney wants everything for one carrier: filter Client = the carrier.' },
          ],
        },
        {
          heading: 'Dates and exclusions',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'Date filters', text: 'Narrow by when documents were created or modified, e.g. **created in the last two months**. Better than typing a year into the query.' },
              { label: 'Exclusion filters', text: '**Remove** results that match a value instead of keeping them, e.g. exclude one client, or exclude a document type you don’t want.' },
            ] },
            { type: 'tip', text: 'Filters beat words for structure. Put the concept in the query box, and put who, when and what kind in filters.' },
          ],
        },
      ],
      sources: [S.guide],
    },
    {
      id: 'dj4-3',
      title: 'AI filters: Class, SALI properties and Redline',
      minutes: 7,
      pages: [
        {
          heading: 'Why AI filters exist',
          blocks: [
            { type: 'p', text: 'DMS metadata is only as good as whoever profiled the document. A motion might be profiled as “Pleading,” “Correspondence” or nothing useful. **AI filters read the content** and tag documents by what they actually are.' },
          ],
        },
        {
          heading: 'The three AI filters',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'AI-Predicted Class', text: 'Sorts **contracts** into **280+ types** based on content. More relevant for transactional work than litigation.' },
              { label: 'AI-Predicted Property (SALI)', text: 'Tags **every document type** using a streamlined classification derived from the **SALI** taxonomy, e.g. **Litigation → Motion to Dismiss** or **Motion to Compel**. This is the one litigators will use most.' },
              { label: 'Redline filter', text: 'Hides drafts with **tracked changes**, so results show clean documents.' },
            ] },
            { type: 'p', text: '**SALI** (Standards Advancement for the Legal Industry) is an open, industry-standard taxonomy for legal work, so the labels are consistent rather than invented by each firm.' },
          ],
        },
        {
          heading: 'Putting it together',
          blocks: [
            { type: 'example', title: 'Challenge', text: '“Find our most recent MSJ brief on qualified immunity in a §1983 case, not a draft.” Query `qualified immunity 1983 summary judgment`. AI-Predicted Property: the summary-judgment motion type. Keep the redline pre-set on. Sort by date.' },
            { type: 'tip', text: 'When a user’s document “should be there” but isn’t, check whether an AI filter or the Redline pre-set is hiding it. A draft with tracked changes is invisible by default.' },
          ],
        },
      ],
      sources: [S.guide, S.product, S.sali],
    },
  ],
  quiz: [
    {
      id: 'dj4-q1',
      prompt: 'A user asks why none of their emails appear in DeepJudge results. Most likely cause?',
      options: [
        'Emails are never indexed.',
        'The pre-set filters exclude emails by default; remove that filter with its “x”.',
        'The user lacks a license.',
        'Boolean Mode is on.',
      ],
      answer: 1,
      explanation: 'Pre-set filters exclude emails, email attachments and redlines by default. Removing the pre-set filter brings them back (subject to permissions).',
    },
    {
      id: 'dj4-q2',
      prompt: '“Search returns nothing for me but works for my assistant.” First step?',
      options: ['Reinstall the browser', 'Open a vendor P1 ticket', 'Check for active filters and clear them', 'Reset the user’s password'],
      answer: 2,
      explanation: 'The guide’s own FAQ: check for and clear active filters first, then contact IT if it persists.',
    },
    {
      id: 'dj4-q3',
      prompt: 'Which AI filter is most useful for finding a firm’s prior Motions to Compel, regardless of how they were profiled?',
      options: ['AI-Predicted Class', 'AI-Predicted Property (SALI)', 'Redline filter', 'Date filter'],
      answer: 1,
      explanation: 'AI-Predicted Property tags every document type using a SALI-derived taxonomy, including Litigation → Motion to Compel. AI-Predicted Class is for contract types.',
    },
    {
      id: 'dj4-q4',
      prompt: 'Roughly how many contract types does AI-Predicted Class recognize?',
      options: ['About 20', '80+', '280+', 'Over 5,000'],
      answer: 2,
      explanation: 'AI-Predicted Class sorts contracts into 280+ types.',
    },
    {
      id: 'dj4-q5',
      prompt: 'An attorney can’t find a draft brief that has tracked changes in it. What’s hiding it?',
      options: ['The Redline pre-set filter', 'An ethical wall', 'Index lag', 'The Table view'],
      answer: 0,
      explanation: 'Redlined documents (tracked changes) are excluded by default. Removing that pre-set filter will show them.',
    },
  ],
  explainBack: {
    prompt: 'Write the two or three sentences you’d use on the phone with an attorney who says “DeepJudge can’t find anything anymore.”',
    modelAnswer: [
      'Let’s check your filters first: look just under the search bar and in the menu on the left. If anything is active from an earlier search, click its x to clear it.',
      'Also, by default emails, email attachments and drafts with tracked changes are hidden, so if that’s what you’re after, we’ll remove that pre-set.',
      'If it’s still empty after that, I’ll compare with my own search and escalate it right away.',
    ],
  },
  recap: [
    'Filters can be applied from the query box (autocomplete), the left menu, or by clicking metadata on a result.',
    'Pre-set filters exclude redlines, email attachments and emails by default; remove one with its “x”.',
    '“Nothing found, works for colleagues” → check and clear active (or saved) filters first.',
    'DMS metadata filters (client, matter, author, type, dates) vary by firm configuration; date and exclusion filters narrow further.',
    'AI-Predicted Class (280+ contract types), AI-Predicted Property (SALI document types, e.g. Motion to Compel), Redline filter (hides tracked changes).',
  ],
};
