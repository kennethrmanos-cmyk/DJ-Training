import type { Module } from '../types';
import { S } from './sources';

export const m1: Module = {
  id: 'dj1',
  track: 'academy',
  number: 1,
  title: 'What DeepJudge is and why firms buy it',
  summary: 'The problem DeepJudge solves, how it fits with iManage, CoCounsel Legal and Copilot, and what has changed lately.',
  lessons: [
    {
      id: 'dj1-1',
      title: 'The problem: a firm that can’t find its own work',
      minutes: 6,
      pages: [
        {
          heading: 'Institutional knowledge is buried',
          blocks: [
            { type: 'p', text: 'A law firm’s most valuable asset is its own past work: briefs that won, motions that worked, deposition outlines for an expert who testifies again and again, reporting letters a carrier liked. That work sits in the document management system (DMS), usually **iManage**, spread across thousands of matters.' },
            { type: 'p', text: 'Traditional DMS search matches exact words in titles and profile fields. If the author named a file “Def MSJ draft v3,” you won’t find it by searching for “qualified immunity summary judgment.” So lawyers rebuild work the firm already has, or email around asking “has anyone done this before?”' },
            { type: 'example', title: 'Insurance-defense example', text: 'An associate in a new office gets a §1983 case. The firm has won summary judgment on qualified immunity a dozen times in other offices. Without good search, she starts from a blank page and bills the carrier for research the firm already did.' },
          ],
        },
        {
          heading: 'What DeepJudge is',
          blocks: [
            { type: 'p', text: 'DeepJudge is AI-powered enterprise search built for law firms. Its core product, **Knowledge Search**, indexes documents **where they already live**: the DMS, Microsoft 365, SharePoint, email, intranets. Nothing is moved or migrated.' },
            { type: 'list', items: [
              'Lawyers search in natural language and get the most relevant documents, with the key paragraph previewed.',
              'It reads the **whole document**, not just the title and profile.',
              'It automatically classifies documents into a large taxonomy and detects near-duplicates and redlines.',
              'Results follow each user’s existing DMS permissions and ethical walls.',
            ] },
            { type: 'p', text: 'On top of search sit **AI Workflows** (summaries, document Q&A, matter overviews and custom multi-step workflows), so “the natural result of searching is working.”' },
          ],
        },
        {
          heading: 'Who makes it',
          blocks: [
            { type: 'list', items: [
              'Founded by ex-Google search engineers with AI PhDs from ETH Zurich.',
              'CEO **Paulina Grnarova**, CTO **Yannic Kilcher** (who also explains AI concepts in DeepJudge’s short “Yannic Explains” videos).',
              'Customers include Freshfields, Gunderson Dettmer, ArentFox Schiff, Holland & Knight, Greenberg Traurig, Cozen O’Connor, Dykema, Vorys, Homburger and CMS Switzerland.',
              'DeepJudge says it does **not** train AI models on customer data.',
            ] },
            { type: 'tip', title: 'Say it in one sentence', text: 'DeepJudge is Google-quality search over the firm’s own documents, which respects who is allowed to see what, plus AI tools that work with what you find.' },
          ],
        },
      ],
      sources: [S.product, S.security, S.tgir, S.customers, S.guide],
    },
    {
      id: 'dj1-2',
      title: 'How it fits: iManage, CoCounsel Legal and Copilot',
      minutes: 7,
      pages: [
        {
          heading: 'Four tools, four jobs',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'iManage (the DMS)', text: 'Where documents are stored, versioned and secured. The source of truth for permissions and ethical walls.' },
              { label: 'DeepJudge', text: 'Finds the firm’s own work product across the DMS and other systems, then lets you work with it (Workflows, Assistant).' },
              { label: 'CoCounsel Legal (Thomson Reuters)', text: 'AI for legal research, drafting and document analysis, grounded in Westlaw and Practical Law content. Can pull in DeepJudge results.' },
              { label: 'Microsoft Copilot', text: 'AI across Microsoft 365: Outlook, Teams, Word, OneDrive and SharePoint content.' },
            ] },
          ],
        },
        {
          heading: 'When should a user reach for which?',
          blocks: [
            { type: 'list', items: [
              '**“Have we done this before?”** (prior briefs, motions, depo outlines, coverage opinions): DeepJudge.',
              '**“What does the law say?”** (cases, statutes, research memos): CoCounsel Legal / Westlaw.',
              '**“Use our prior brief plus current law to draft something”**: find it in DeepJudge, then bring it into CoCounsel Legal.',
              '**“Summarize this Teams thread / draft this email / what did I miss in my inbox?”**: Copilot.',
              '**Client data into ChatGPT, Claude or Gemini?** No: only firm-approved tools.',
            ] },
            { type: 'confirm', text: 'Exactly which tools and plugins are deployed, and the firm’s AI-use policy, vary by firm. Confirm the local setup and policy.' },
          ],
        },
        {
          heading: 'The Thomson Reuters partnership',
          blocks: [
            { type: 'p', text: 'In **October 2025** DeepJudge and Thomson Reuters partnered: TR sells DeepJudge alongside CoCounsel Legal, and DeepJudge search is built into CoCounsel. It is a partnership, not an acquisition; DeepJudge remains its own product.' },
            { type: 'p', text: 'Inside CoCounsel, users can bring firm documents found by DeepJudge into a chat without downloading or re-uploading them. Sign-in uses existing DeepJudge credentials, and **existing permissions and ethical walls still apply**. Module 7 covers the exact steps.' },
            { type: 'tip', text: 'Why it matters for support: tickets will come in through CoCounsel too (“it keeps asking me to sign in to DeepJudge”). You need to know both sides of the integration.' },
          ],
        },
      ],
      sources: [S.hron, S.trUse, S.product, S.guide],
    },
    {
      id: 'dj1-3',
      title: 'Why a multi-office firm buys it, and what’s new',
      minutes: 6,
      pages: [
        {
          heading: 'What a multi-office litigation firm gets',
          blocks: [
            { type: 'list', items: [
              '**Consistent work across offices:** every office can find and reuse the best prior work, not just its own.',
              '**Faster ramp-up:** an associate new to a practice area can find how the firm has handled it before.',
              '**Earlier risk spotting:** patterns across matters (same plaintiff’s firm, same expert, same judge) become visible.',
              '**More predictable costs for clients:** less time rebuilding existing work. That matters when carriers scrutinize every 0.1 hour of research.',
            ] },
          ],
        },
        {
          heading: 'At Firm',
          firm: true,
          blocks: [
            { type: 'p', text: 'A 2026 Thomson Reuters case study covers Firm: **CoCounsel Legal deployed firmwide in early 2026, integrated with DeepJudge**, with Westlaw Advantage behind the research. Hundreds of attorneys across many offices and states. Firm rose to **a higher spot on the Am Law 200** in 2026, one of the biggest jumps.' },
            { type: 'p', text: 'Managing Partner **the managing partner**: “Our firm has a **shared-knowledge philosophy** that’s really integral to who we are… DeepJudge in CoCounsel Legal allows us to utilize that platform throughout the country.” COO **the COO**: “To grow successfully, we have to give great service to our clients.”' },
            { type: 'p', text: 'Stated goals: consistent quality across offices as the firm grows, preserving institutional knowledge, faster ramp-up for associates in unfamiliar practice areas, and more predictable costs for clients. the managing partner also appears in a customer video on DeepJudge’s Customers page.' },
            { type: 'tip', text: 'Use the phrase “shared-knowledge philosophy” in the interview. It shows you read their own story.' },
          ],
        },
        {
          heading: 'Timeline: what’s new',
          blocks: [
            { type: 'list', items: [
              '**Mar 2025:** AI Workflows: built-in workflows plus a low-code/no-code builder for custom multi-step workflows.',
              '**Oct 2025:** Thomson Reuters partnership; DeepJudge integrated into CoCounsel Legal.',
              '**Mar 2026:** SuperSearch, an intent-based mode for cross-matter questions and patterns, with no tagging or setup.',
              '**2026:** Agent Skills: firm best practices turned into repeatable AI workflows.',
              '**Dec 2026:** Dynamic Collections: collections defined by substance that keep adding relevant new work automatically.',
            ] },
            { type: 'tip', text: 'A platform admin tests and announces releases like these before users see them. Knowing the recent ones shows you follow the product.' },
          ],
        },
      ],
      sources: [S.firmCase, S.customers, S.lawnextWorkflows, S.hron, S.supersearch, S.agentSkills, S.dynamicCollections],
    },
  ],
  quiz: [
    {
      id: 'dj1-q1',
      prompt: 'A partner asks why DeepJudge needed no “data migration” project. What’s the best answer?',
      options: [
        'It indexes documents where they already live (the DMS and other systems) instead of copying them into a new repository.',
        'It only searches documents uploaded to the DeepJudge web app.',
        'It replaced iManage, so the documents moved automatically.',
        'It searches the public internet, so firm documents aren’t needed.',
      ],
      answer: 0,
      explanation: 'Knowledge Search indexes content in place: the DMS, Microsoft 365, SharePoint, email and intranets. Nothing is moved, and iManage stays the system of record.',
    },
    {
      id: 'dj1-q2',
      prompt: 'An attorney wants current case law on a statute of limitations question. Which tool is the best first stop?',
      options: ['DeepJudge', 'CoCounsel Legal / Westlaw', 'Microsoft Copilot', 'The iManage profile search'],
      answer: 1,
      explanation: 'Current law comes from legal research tools: CoCounsel Legal, grounded in Westlaw. DeepJudge finds the firm’s own prior work, which is great for “how have we argued this before?”',
    },
    {
      id: 'dj1-q3',
      prompt: 'What is the relationship between Thomson Reuters and DeepJudge?',
      options: [
        'Thomson Reuters acquired DeepJudge in 2025.',
        'They are competitors with no integration.',
        'A partnership (since Oct 2025): TR sells DeepJudge with CoCounsel Legal, and DeepJudge search is integrated into CoCounsel.',
        'DeepJudge is a Westlaw feature.',
      ],
      answer: 2,
      explanation: 'It’s a partnership with a product integration and a reselling arrangement. DeepJudge remains its own product.',
    },
    {
      id: 'dj1-q4',
      prompt: 'Which statement about DeepJudge and customer data is accurate?',
      options: [
        'DeepJudge trains its models on each firm’s documents.',
        'DeepJudge says it does not train on customer data, and results respect existing permissions and ethical walls.',
        'All firms share one index so they can learn from each other.',
        'Documents are copied to DeepJudge’s servers and deleted from iManage.',
      ],
      answer: 1,
      explanation: 'DeepJudge’s security page says it does not train on customer data, permissions are continuously synchronized with source systems, and it can be hosted in DeepJudge’s cloud, the firm’s cloud or on premises.',
    },
    {
      id: 'dj1-q5',
      prompt: 'Why does better internal search matter especially to an insurance defense firm?',
      options: [
        'Carriers pay more for research time.',
        'Carrier billing guidelines often limit research and administrative time, so reusing prior work saves time the firm may not be able to bill.',
        'Insurance defense firms don’t use a DMS.',
        'Carriers require every brief to be written from scratch.',
      ],
      answer: 1,
      explanation: 'Carriers scrutinize bills and often cap or cut research time. Finding and reusing the firm’s prior work quickly keeps quality high without unbillable hours.',
    },
  ],
  explainBack: {
    prompt: 'A 30-year partner stops you in the hallway: “What is DeepJudge, and why should I care?” Answer in three or four plain sentences.',
    modelAnswer: [
      'It’s like Google for our own work: it searches everything the firm has filed in iManage and finds the best prior briefs, motions and memos, even when you don’t know the file name.',
      'It only shows you what you already have access to, so ethical walls and permissions stay in place.',
      'You save time on research the carrier may not pay for, and you start from the firm’s best work instead of a blank page.',
      'And it plugs into CoCounsel, so you can take what you find straight into drafting.',
    ],
  },
  recap: [
    'DeepJudge = AI search over the firm’s own documents, indexed where they live (no migration).',
    'It reads whole documents, classifies them, detects duplicates and redlines, and respects DMS permissions and ethical walls.',
    'iManage stores; DeepJudge finds and works with firm knowledge; CoCounsel Legal does research and drafting with Westlaw; Copilot covers Microsoft 365.',
    'Thomson Reuters partnership since Oct 2025: DeepJudge search inside CoCounsel Legal, same permissions.',
    'Recent releases: AI Workflows (Mar 2025), SuperSearch (Mar 2026), Agent Skills, Dynamic Collections (Dec 2026).',
  ],
};
