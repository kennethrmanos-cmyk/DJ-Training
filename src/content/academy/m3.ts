import type { Module } from '../types';
import { S } from './sources';

export const m3: Module = {
  id: 'dj3',
  track: 'academy',
  number: 3,
  title: 'Searching like a pro',
  summary: 'Writing Google-style queries, the three operators, and Boolean Mode, including how users switch it on by accident.',
  lessons: [
    {
      id: 'dj3-1',
      title: 'Google-style queries, not chat',
      minutes: 6,
      pages: [
        {
          heading: 'The #1 coaching point',
          blocks: [
            { type: 'p', text: 'DeepJudge Search is AI-powered, but it works **more like Google than ChatGPT**. Users get the best results by typing **keywords and concepts**, not polite sentences.' },
            { type: 'pairs', rows: [
              { label: 'Weak', text: '`please find me all the motions to compel from 2024`' },
              { label: 'Better', text: '`motion to compel discovery responses`, then add a **document-type filter** (Motion to Compel) and a **date filter** (2024).' },
            ] },
            { type: 'p', text: 'Words like “please find me all” add noise, and “from 2024” is better as a date filter than as text the engine tries to match.' },
          ],
        },
        {
          heading: 'Recipe for a strong query',
          blocks: [
            { type: 'list', ordered: true, items: [
              'Start with the **legal concept**: `qualified immunity excessive force summary judgment`.',
              'Add **distinctive specifics** if you know them: a statute (`1983`), a doctrine, an expert’s name, a court.',
              'Run it, then **narrow with filters** (document type, date, client/matter) rather than piling on words.',
              'Only then reach for operators if you need precision.',
            ] },
            { type: 'tip', text: 'If a user wants to **ask a question** (“what did we argue about notice prejudice in Georgia?”), that’s chat-style work. Point them to the Assistant or a Workflow over the documents they found.' },
          ],
        },
        {
          heading: 'Insurance-defense examples',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'Prior MSJ on a defense', text: '`summary judgment qualified immunity 1983 excessive force` + type: brief/motion' },
              { label: 'Expert depo outline', text: '`deposition outline` + the expert’s name in quotes' },
              { label: 'Prior coverage analysis', text: '`coverage opinion late notice prejudice` + type: opinion/memo' },
              { label: 'Carrier reporting letters', text: '`initial case report liability exposure` + client filter for the carrier' },
            ] },
          ],
        },
      ],
      sources: [S.guide],
    },
    {
      id: 'dj3-2',
      title: 'The three operators: +, - and "quotes"',
      minutes: 5,
      pages: [
        {
          heading: 'Usually optional, sometimes essential',
          blocks: [
            { type: 'p', text: 'The guide says operators are possible but **generally not necessary**: semantic search does most of the work. Use them when you need to force or forbid something.' },
            { type: 'pairs', rows: [
              { label: '`+term`', text: '**Requires** the word. `+spoliation sanctions` returns only results that mention spoliation.' },
              { label: '`-term`', text: '**Excludes** results with the word. `indemnity -construction` drops construction documents.' },
              { label: '`"exact phrase"`', text: 'Treats the words as **one phrase**. Combine with + or - to require or exclude it: `+"capital band"`, `-"necessary cookies"`.' },
            ] },
          ],
        },
        {
          heading: 'Practice',
          blocks: [
            { type: 'example', title: 'Require a phrase', text: 'An attorney needs briefs that quote “deliberate indifference” exactly: `+"deliberate indifference" medical care jail`.' },
            { type: 'example', title: 'Exclude noise', text: 'Searching for employment retaliation but getting Title IX documents: `retaliation termination -"Title IX"`.' },
            { type: 'warn', text: 'Too many `+` terms can make results disappear. If a user “gets nothing,” look for over-required terms before blaming the system.' },
          ],
        },
      ],
      sources: [S.guide],
    },
    {
      id: 'dj3-3',
      title: 'Boolean Mode (and how it switches on by accident)',
      minutes: 6,
      pages: [
        {
          heading: 'What triggers Boolean Mode',
          blocks: [
            { type: 'p', text: 'Typing **AND, OR, NOT, NEAR** or **parentheses** switches DeepJudge into **Boolean Mode**, and an indicator appears **above the search bar**.' },
            { type: 'p', text: 'In Boolean Mode the search follows the logic you typed. **AND and NOT take the place of the `+` and `-` operators.** That gives precise control, the way litigators are used to from Westlaw or the DMS.' },
            { type: 'example', text: '`("summary judgment" OR "MSJ") AND "qualified immunity" NOT draft`' },
          ],
        },
        {
          heading: 'The accidental-Boolean ticket',
          blocks: [
            { type: 'p', text: 'A user pastes `Smith and Jones (2023)` or types `breach AND` and suddenly results look strange or too narrow. A stray capitalized operator or parenthesis flipped them into Boolean Mode.' },
            { type: 'list', ordered: true, items: [
              'Ask the user to read you the exact query, or screen-share.',
              'Look for the **Boolean Mode indicator** above the search bar.',
              'Remove the stray AND/OR/NOT/NEAR or parentheses and rerun.',
              'Coach: “Type concepts. Only use capital AND/OR when you mean Boolean.”',
            ] },
            { type: 'confirm', text: 'Whether lowercase “and” triggers Boolean Mode, and how NEAR distances work, weren’t covered in the guide notes. Test it in the firm’s instance before teaching it.' },
          ],
        },
      ],
      sources: [S.guide],
    },
  ],
  quiz: [
    {
      id: 'dj3-q1',
      prompt: 'Which query will usually work best in DeepJudge?',
      options: [
        '`Could you please find me the motions to compel we filed last year?`',
        '`motion to compel discovery responses` plus a document-type filter and a date filter',
        '`motion*`',
        '`find motions`',
      ],
      answer: 1,
      explanation: 'Keywords and concepts in the box; document type and dates as filters. Chat-style sentences add noise.',
    },
    {
      id: 'dj3-q2',
      prompt: 'What does `-construction` do in a query?',
      options: ['Requires the word', 'Excludes results containing the word', 'Searches for the exact phrase', 'Switches on Boolean Mode'],
      answer: 1,
      explanation: '`-term` excludes. `+term` requires. Quotes make an exact phrase.',
    },
    {
      id: 'dj3-q3',
      prompt: 'How do you require an exact phrase?',
      options: ['`+capital band`', '`+"capital band"`', '`capital AND band`', '`(capital band)`'],
      answer: 1,
      explanation: 'Quotes make it one phrase, and + requires it. Parentheses or AND would switch on Boolean Mode.',
    },
    {
      id: 'dj3-q4',
      prompt: 'A user says “search is acting weird” after typing `Johnson (deposition) AND expert`. What happened?',
      options: [
        'The index is down.',
        'The parentheses and AND switched the search into Boolean Mode.',
        'Their permissions changed.',
        'Deposition transcripts aren’t searchable.',
      ],
      answer: 1,
      explanation: 'AND, OR, NOT, NEAR or parentheses switch on Boolean Mode (shown above the search bar). Remove them to go back to normal semantic search.',
    },
    {
      id: 'dj3-q5',
      prompt: 'In Boolean Mode, what replaces the `+` and `-` operators?',
      options: ['OR and NEAR', 'AND and NOT', 'Quotes', 'Filters'],
      answer: 1,
      explanation: 'AND requires and NOT excludes in Boolean Mode, replacing + and -.',
    },
  ],
  explainBack: {
    prompt: 'A paralegal typed `please find me all the motions to compel from 2024` and says the results are junk. Coach her in three short steps.',
    modelAnswer: [
      'Type it like Google, not like a request: `motion to compel discovery`.',
      'Use the filters instead of words for the rest: document type Motion to Compel, date 2024.',
      'If you need something exact, put it in quotes with a plus, like `+"motion to compel"`. Avoid capital AND/OR unless you mean Boolean.',
    ],
  },
  recap: [
    'Google, not ChatGPT: keywords and concepts in the box; questions go to the Assistant or Workflows.',
    'Use filters for document type, dates and matters instead of words.',
    '`+` requires, `-` excludes, `"quotes"` make a phrase; combine: `+"exact phrase"`.',
    'AND, OR, NOT, NEAR or parentheses switch on Boolean Mode, shown above the search bar; AND/NOT replace +/-.',
    'Weird results after pasting text? Look for accidental Boolean Mode.',
  ],
};
