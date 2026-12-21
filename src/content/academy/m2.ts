import type { Module } from '../types';
import { S } from './sources';

export const m2: Module = {
  id: 'dj2',
  track: 'academy',
  number: 2,
  title: 'How AI search works, in plain English',
  summary: 'Keyword vs. semantic search, indexing and sync timing, permission-aware results, and why AI answers must be checked against sources.',
  lessons: [
    {
      id: 'dj2-1',
      title: 'Keyword search vs. semantic search',
      minutes: 6,
      pages: [
        {
          heading: 'Keyword search: exact words',
          blocks: [
            { type: 'p', text: 'Classic DMS and Boolean search match **exact words**. Search `late notice` and you get documents containing those words. You miss the brief that says “untimely notice of claim” or “failure to give prompt notice.”' },
            { type: 'p', text: 'Keyword search is precise and predictable, which is why litigators like Boolean. But it only finds what you already know how to phrase.' },
          ],
        },
        {
          heading: 'Semantic search: meaning and intent',
          blocks: [
            { type: 'p', text: '**Semantic search** compares meaning, not just spelling. DeepJudge’s search is semantic and intent-based: it reads the whole document and ranks results by how well they match what you’re looking for.' },
            { type: 'example', text: 'Query: `coverage denied late notice prejudice`. Semantic search can surface a coverage opinion discussing “untimely tender” and “the insurer must show it was prejudiced by the delay,” even though the exact words differ.' },
            { type: 'p', text: 'DeepJudge sorts results by **relevance**, with the most pertinent at the top. The guide doesn’t explain how relevance is calculated. Don’t promise users more than that.' },
          ],
        },
        {
          heading: 'So which should users type?',
          blocks: [
            { type: 'list', items: [
              'Type **keywords and concepts**, like Google: parties, doctrines, statutes, document types, distinctive phrases.',
              'Don’t type chat requests (“please find me…”). That’s what Workflows and the Assistant are for.',
              'Need precision? Use operators (`+`, `-`, `"phrase"`) or Boolean Mode. Module 3 covers both.',
            ] },
            { type: 'tip', text: 'A good way to explain it to attorneys: “It understands what you mean, so you don’t need the exact words. Give it the key concepts, not a sentence.”' },
          ],
        },
      ],
      sources: [S.guide, S.product],
    },
    {
      id: 'dj2-2',
      title: 'Indexing, sync timing and permission-aware results',
      minutes: 7,
      pages: [
        {
          heading: 'What an index is',
          blocks: [
            { type: 'p', text: 'Search engines don’t read every document at the moment you search. They build an **index** ahead of time, a map of what every document contains, and search that map. That’s why search is fast across millions of documents.' },
            { type: 'p', text: 'DeepJudge keeps its index in step with the source systems. New DMS documents usually take **a few minutes, up to about an hour**, to sync and become searchable.' },
            { type: 'warn', text: 'Files saved only on a user’s own computer (Desktop, Downloads) are **not** in the DMS, so they are never indexed and never searchable.' },
          ],
        },
        {
          heading: 'Permission-aware retrieval',
          blocks: [
            { type: 'p', text: 'DeepJudge doesn’t have its own idea of who can see what. It **mirrors the source system’s permissions**, which are continuously synchronized. If iManage says you can’t open a document, DeepJudge won’t show it to you, including through ethical walls.' },
            { type: 'list', items: [
              'Two colleagues running the same search can get **different results**. That’s working as designed.',
              'A shared search link shows each person only what they can access.',
              'A document marked Private to another user in iManage won’t appear for you, even if it exists.',
            ] },
          ],
        },
        {
          heading: 'Turning this into troubleshooting',
          blocks: [
            { type: 'pairs', rows: [
              { label: '“I saved it an hour ago and can’t find it.”', text: 'Is it actually filed in iManage (not just on the desktop)? Is the profile right? Who has access? Then: has enough time passed to index?' },
              { label: '“My colleague sees a document I don’t.”', text: 'Permissions working as designed. If the user believes they should have access, that’s an iManage access request, not a DeepJudge bug.' },
              { label: '“I can see a document from a matter I’m walled off from.”', text: 'Treat it as a **security incident**: don’t open or forward it, and escalate immediately.' },
            ] },
          ],
        },
      ],
      sources: [S.guide, S.security, S.product],
    },
    {
      id: 'dj2-3',
      title: 'RAG, hallucinations and why sources matter',
      minutes: 7,
      pages: [
        {
          heading: 'Retrieval-augmented generation (RAG)',
          blocks: [
            { type: 'p', text: 'When DeepJudge’s AI answers a question or summarizes, it uses **retrieval-augmented generation**: search first narrows millions of documents to the relevant few, then a large language model (LLM) reads only those and writes the answer, citing where each point came from.' },
            { type: 'list', ordered: true, items: [
              'Retrieve: search finds the relevant documents (respecting permissions).',
              'Augment: those documents are handed to the AI as context.',
              'Generate: the AI writes an answer grounded in that context, with citations.',
            ] },
            { type: 'p', text: 'DeepJudge says its architecture is **model-agnostic**: firms can choose which AI models run, and where.' },
          ],
        },
        {
          heading: 'Why AI still makes things up',
          blocks: [
            { type: 'p', text: 'LLMs generate the most plausible next words. Usually that’s right; sometimes it’s a confident, wrong **hallucination**: a case that doesn’t exist, or a holding the document never states.' },
            { type: 'p', text: 'Bigger context windows don’t fix this. Yannic Kilcher’s “context rot” explainer covers research showing models get worse as you stuff in more text. That’s why good **search** (retrieval) still matters.' },
            { type: 'warn', text: 'Rule for users: **every AI answer gets checked against the cited source document** before it goes in a brief, a reporting letter or an email to a client.' },
          ],
        },
        {
          heading: 'What this means for your job',
          blocks: [
            { type: 'list', items: [
              'When a user reports “the summary cited something that isn’t in the document,” verify against the source, coach the user, and report the pattern to the vendor with examples.',
              'In training, show the citations and model the habit of clicking through to the source.',
              'Under ABA Model Rule 1.1 (competence, Comment 8 on technology), lawyers must understand the tools they use. Checking AI output is part of that.',
            ] },
          ],
        },
      ],
      sources: [S.product, S.hallucinations, S.contextRot, S.security],
    },
  ],
  quiz: [
    {
      id: 'dj2-q1',
      prompt: 'A user searches “untimely notice” and DeepJudge returns a brief that only says “late tender of the claim.” Why?',
      options: [
        'It’s a bug: results should contain the exact words.',
        'Semantic search matches meaning and intent, not just exact words.',
        'Boolean Mode was on.',
        'The brief’s title contains the words.',
      ],
      answer: 1,
      explanation: 'Semantic, intent-based search reads whole documents and matches concepts, so different wording with the same meaning still ranks well.',
    },
    {
      id: 'dj2-q2',
      prompt: 'An associate filed a brief to iManage 10 minutes ago and can’t find it in DeepJudge. Which explanation is most likely if everything else checks out?',
      options: [
        'DeepJudge only indexes documents once a month.',
        'New DMS documents usually take a few minutes, up to about an hour, to sync and index.',
        'Briefs are excluded from search.',
        'She needs a new license.',
      ],
      answer: 1,
      explanation: 'Index sync is quick but not instant. First confirm it’s really in iManage with the right profile and security; then allow time to index.',
    },
    {
      id: 'dj2-q3',
      prompt: 'Two paralegals run the identical search and get different results. What is the most likely reason?',
      options: [
        'One of them has a corrupted browser cache.',
        'Results follow each person’s DMS permissions, so they can see different documents.',
        'DeepJudge randomizes results.',
        'One paralegal is on an older version of the app.',
      ],
      answer: 1,
      explanation: 'Permission-aware retrieval is working as designed. Different access means different results. (Leftover filters are the other common cause worth checking.)',
    },
    {
      id: 'dj2-q4',
      prompt: 'In retrieval-augmented generation (RAG), what happens first?',
      options: [
        'The AI writes an answer, then looks for sources to support it.',
        'Search retrieves the relevant documents; then the AI reads them and generates an answer with citations.',
        'The AI is retrained on the firm’s documents.',
        'The user uploads every document manually.',
      ],
      answer: 1,
      explanation: 'Retrieve, augment, generate. Search narrows to relevant documents first; the model answers from those, which is why citations are possible.',
    },
    {
      id: 'dj2-q5',
      prompt: 'A user says a DeepJudge summary cited a case that isn’t in the source document. Best first response?',
      options: [
        'Tell them AI is always right and the case must be somewhere.',
        'Have them stop using AI tools entirely.',
        'Verify against the source, explain that AI output must be checked, and report the pattern to the vendor with examples.',
        'Delete the document.',
      ],
      answer: 2,
      explanation: 'Hallucinations happen. Verify, educate (check every AI claim against the cited source) and give the vendor concrete examples so they can investigate.',
    },
  ],
  explainBack: {
    prompt: 'Explain to a paralegal, in plain English, why DeepJudge can find a document that doesn’t contain the words she typed, and why she should still check any AI summary against the source.',
    modelAnswer: [
      'DeepJudge searches by meaning, not just exact words. It has read the whole document ahead of time, so “late notice” can find “untimely tender.”',
      'When it writes a summary, it first finds the relevant documents and then has the AI read them, so the answer comes with citations.',
      'But AI can still get things wrong, so click through to the cited document and confirm before you rely on it.',
    ],
  },
  recap: [
    'Keyword search = exact words; semantic search = meaning and intent. DeepJudge reads whole documents and ranks by relevance.',
    'The index is built ahead of time; new DMS documents take minutes up to about an hour to appear.',
    'Desktop-only files are never searchable; only what’s in the DMS (and other connected systems).',
    'Results follow DMS permissions and ethical walls, so different people see different results by design.',
    'RAG: retrieve, then generate with citations. Always verify AI output against the source.',
  ],
};
