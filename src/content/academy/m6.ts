import type { Module } from '../types';
import { S } from './sources';

export const m6: Module = {
  id: 'dj6',
  track: 'academy',
  number: 6,
  title: 'Workflows, the Assistant and Agent Skills',
  summary: 'Going from search to work: built-in Workflows, the Assistant, custom workflows and Agent Skills, with insurance defense examples, plus how to check AI output.',
  lessons: [
    {
      id: 'dj6-1',
      title: '“The natural result of searching is working”',
      minutes: 7,
      pages: [
        {
          heading: 'Search finds it, Workflows work on it',
          blocks: [
            { type: 'p', text: 'DeepJudge’s guide puts it simply: **the natural result of searching is working**. Search narrows millions of documents to the handful that matter. Then an AI tool (a **Workflow**) reads those documents and does something with them: summarize, compare, extract, draft.' },
            { type: 'pairs', rows: [
              { label: 'Search', text: 'Google-style keywords and concepts. Finds documents. No chatting.' },
              { label: 'Workflows / Assistant', text: 'Chat-style instructions (“summarize the key holdings”). Works on documents you picked or that DeepJudge retrieved.' },
            ] },
            { type: 'tip', text: 'When a user types “please summarize all our qualified immunity briefs” into the **search** bar, they are in the wrong place. Search first, select the results, then **Use in Workflow** or send them to the Assistant.' },
          ],
        },
        {
          heading: 'Built-in workflows (launched March 2025)',
          blocks: [
            { type: 'p', text: 'DeepJudge launched **AI Workflows** in March 2025: ready-made AI applications built on top of its search engine, plus a **no-code / low-code builder** for custom multi-step workflows.' },
            { type: 'list', items: [
              '**Document summaries:** a short summary of a long brief, deposition or report.',
              '**Client or matter overviews:** what have we done for this client or on this matter?',
              '**Clause-variation analysis:** how has this clause been drafted across agreements? For example, has opposing counsel agreed to this clause before?',
              '**Knowledge Search answers:** “have we done this before?” questions answered from the firm’s own work, with sources.',
            ] },
            { type: 'confirm', text: 'Which workflows are switched on, and their exact names, depend on the firm’s configuration. Typical setup: confirm with the firm.' },
          ],
        },
        {
          heading: 'Insurance defense examples',
          blocks: [
            { type: 'example', title: 'Prior MSJ on a defense', text: 'Search `qualified immunity summary judgment`, sort by newest, select the two best motions, then run a summary workflow: “List the arguments and the key cases each motion relies on.”' },
            { type: 'example', title: 'Expert deposition outline', text: 'Search the expert’s name plus `deposition outline`. Find prior outlines and transcripts for the same expert, then ask a workflow to pull out the topics and admissions from earlier depositions.' },
            { type: 'example', title: 'Prior coverage analyses', text: 'Search `coverage opinion late notice`. Concept search finds opinions that say “untimely tender”. Then compare the conclusions across opinions with a workflow.' },
            { type: 'example', title: 'Reporting to a carrier', text: 'Select the latest pleadings and deposition summaries on a matter and draft a status report outline for the claims professional, then edit it yourself.' },
          ],
        },
      ],
      sources: [S.guide, S.workflowsNews, S.lawnextWorkflows, S.product],
    },
    {
      id: 'dj6-2',
      title: 'The Assistant, custom workflows and Agent Skills',
      minutes: 7,
      pages: [
        {
          heading: 'The DeepJudge Assistant',
          blocks: [
            { type: 'p', text: 'The **Assistant** is the chat side of DeepJudge. From a search result you can **send a document to the Assistant** and ask questions about it. Answers are grounded in the firm’s documents and cite them.' },
            { type: 'list', items: [
              'Good: “What arguments did we make about clearly established law in this motion?”',
              'Good: “Summarize the expert’s opinions in this report in five bullets.”',
              'Not a fit: “Find every brief on X”. That’s a search, so use the search bar.',
            ] },
            { type: 'warn', text: 'DeepJudge doesn’t search the internet by default. Some workflows can reach **approved external sources only if the firm enables them**. A request to “let it search the web” is a governance decision, not a setting the help desk flips.' },
          ],
        },
        {
          heading: 'Custom workflows and Agent Skills',
          blocks: [
            { type: 'p', text: 'The **workflow builder** lets a firm turn a multi-step process into a reusable tool. DeepJudge describes it as low-code / no-code: firms can adapt built-in workflows and build new ones without waiting on a software team.' },
            { type: 'p', text: '**Agent Skills** (newer) turn the firm’s best practices into structured, repeatable AI workflows. DeepJudge pitches them as moving firms “from ad-hoc prompting” to operationalized AI that scales across teams.' },
            { type: 'example', text: 'A practice group’s checklist for a new §1983 case (find prior MSJs on qualified immunity, the judge’s prior rulings, our expert outlines) becomes a Skill everyone runs the same way.' },
            { type: 'confirm', text: 'Who may build or publish workflows and Skills is a governance decision. In a platform admin role your job is usually to **support, document and train** on approved workflows, and to route requests for new ones to Innovation/KM, not to build them yourself. Confirm at the firm.' },
          ],
        },
        {
          heading: 'Connecting other AI tools',
          blocks: [
            { type: 'p', text: 'DeepJudge positions its search as the “retrieval backbone” for other AI tools. Its ecosystem page lists AI platforms such as **Thomson Reuters (CoCounsel)**, **Harvey**, **Legora**, **Microsoft Copilot**, **Claude**, **OpenAI** and **Perplexity**, plus more through its **MCP server**. In every case, results stay permission-aware.' },
            { type: 'tip', text: 'Interview line: “DeepJudge is the firm’s memory. CoCounsel, Copilot or a workflow is the worker. My job is to make sure people use the memory well and safely.”' },
          ],
        },
      ],
      sources: [S.guide, S.agentSkills, S.adaptAgents, S.ecosystem],
    },
    {
      id: 'dj6-3',
      title: 'Checking AI output (and supporting users who don’t)',
      minutes: 6,
      pages: [
        {
          heading: 'Why sources matter',
          blocks: [
            { type: 'p', text: 'Workflows and the Assistant cite the documents they used. That’s retrieval-augmented generation (Module 2): the model answers from retrieved firm documents instead of from memory, which cuts down on hallucinations without removing them.' },
            { type: 'list', items: [
              '**Always open the cited source** before relying on an answer.',
              'Check that the cited paragraph actually says what the answer claims.',
              'Check the document is the final version, not a draft or a duplicate from another matter.',
              'The lawyer is responsible for the work product, not the tool (ABA Model Rule 1.1, Comment 8: technology competence).',
            ] },
          ],
        },
        {
          heading: 'Ticket: “The summary cited a case that isn’t in the document”',
          blocks: [
            { type: 'list', ordered: true, items: [
              'Acknowledge quickly (within 24 hours at the latest) and thank them for catching it.',
              'Get specifics: which workflow, which documents, the exact output, and a screenshot.',
              'Reproduce it if you can, and check the cited source side by side.',
              'Coach: AI output is a first draft. Verify every citation before it goes in a filing or a carrier report.',
              'Report the pattern to the vendor with the evidence, and tell Innovation/KM if it’s a template or Skill problem.',
              'Follow up with the user, and add the example to training (“why we check sources”).',
            ] },
            { type: 'warn', text: 'Never “fix” it by telling the user the tool is always right, or by quietly editing output for them. Being open about what AI gets wrong builds trust and adoption.' },
          ],
        },
      ],
      sources: [S.hallucinations, S.contextRot, S.aba],
    },
  ],
  quiz: [
    {
      id: 'dj6-q1',
      prompt: 'An attorney types “please summarize every qualified immunity brief we’ve filed” into the DeepJudge search bar. What’s the best coaching?',
      options: [
        'Turn on Boolean Mode.',
        'Search with keywords first (qualified immunity summary judgment), select the results, then use a Workflow or the Assistant to summarize them.',
        'Search only works on titles, so type a title.',
        'DeepJudge can’t summarize documents.',
      ],
      answer: 1,
      explanation: 'Search finds (Google-style), Workflows and the Assistant work (chat-style). “The natural result of searching is working.”',
    },
    {
      id: 'dj6-q2',
      prompt: 'Which is a built-in DeepJudge AI Workflow type described at launch?',
      options: ['Time entry billing', 'Clause-variation analysis', 'E-filing with the court', 'Conflict checks'],
      answer: 1,
      explanation: 'Launch workflows included document summaries, client/matter overviews and clause-variation analysis, plus a no-code builder.',
    },
    {
      id: 'dj6-q3',
      prompt: 'A partner asks you to “switch on internet search” in DeepJudge workflows. What do you do?',
      options: [
        'Turn it on in their profile.',
        'Tell them it’s impossible.',
        'Explain DeepJudge doesn’t search the internet by default; external sources are only available where the firm approves and enables them, so route the request through Innovation/governance.',
        'Ask the vendor to turn it on for everyone.',
      ],
      answer: 2,
      explanation: 'Approved external sources are a governance decision. The admin captures the use case and routes it.',
    },
    {
      id: 'dj6-q4',
      prompt: 'What are Agent Skills?',
      options: [
        'Keyboard shortcuts',
        'A way to turn firm best practices into structured, repeatable AI workflows',
        'An attorney certification',
        'A filter for AI-generated documents',
      ],
      answer: 1,
      explanation: 'Agent Skills package institutional know-how into repeatable workflows, moving beyond ad-hoc prompting.',
    },
    {
      id: 'dj6-q5',
      prompt: 'A workflow answer cites a case that isn’t in the source document. What’s the most important first step for the user?',
      options: [
        'Use the answer anyway; the AI cited it.',
        'Open the cited source and verify it before relying on anything, then report the example.',
        'Delete the document.',
        'Run the workflow ten more times.',
      ],
      answer: 1,
      explanation: 'Sources exist so you can check them. The lawyer is responsible for the work product; report the pattern so the vendor can look into it.',
    },
  ],
  explainBack: {
    prompt: 'Explain to a second-year associate the difference between DeepJudge Search and DeepJudge Workflows, with one insurance defense example.',
    modelAnswer: [
      'Search is for finding: type keywords and concepts like in Google, filter, and pick the right documents.',
      'Workflows and the Assistant are for working on what you found: summarize, compare, extract or draft, using chat-style instructions, with citations back to the documents.',
      'Example: search “qualified immunity summary judgment”, sort by newest, select our two best motions, then ask a workflow to list the arguments and key cases. Check every citation before using it.',
    ],
  },
  recap: [
    '“The natural result of searching is working”: search finds, Workflows and the Assistant work.',
    'Built-in workflows (Mar 2025): summaries, client/matter overviews, clause-variation analysis; plus a no-code builder.',
    'Agent Skills: firm best practices as repeatable AI workflows.',
    'No internet by default; approved external sources only if enabled (a governance decision).',
    'AI output is a draft: open the cited source, verify, report patterns to the vendor.',
    'The admin supports, documents and trains on approved workflows; new builds go to Innovation/KM.',
  ],
};
