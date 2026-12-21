import type { Module } from '../types';
import { S } from './sources';

export const m8: Module = {
  id: 'dj8',
  track: 'academy',
  number: 8,
  title: 'Security and permissions',
  summary: 'How DeepJudge keeps DMS permissions and ethical walls, why two people get different results, what to do if someone sees something they shouldn’t, and the security facts attorneys ask about.',
  lessons: [
    {
      id: 'dj8-1',
      title: 'Permission-aware by design',
      minutes: 6,
      pages: [
        {
          heading: 'DeepJudge doesn’t create its own permissions',
          blocks: [
            { type: 'p', text: 'DeepJudge indexes documents where they live (iManage, SharePoint, email and so on) and **keeps the source system’s permissions**. Access rights are **continuously synchronized** with the source systems, including **ethical walls**. Each user sees only what they could open in the DMS.' },
            { type: 'list', items: [
              'iManage default security: **Public**, **Private** (only the author and people granted access) or **View** (others can read but not edit).',
              'Access rights per user or group: Read Only, Read/Write, Full Access, No Access.',
              '**Ethical walls** (often managed in a tool such as Intapp Walls or iManage Security Policy Manager) block a person or group from a client or matter entirely.',
            ] },
            { type: 'tip', text: 'Plain-English line for attorneys: “DeepJudge can only show you what you could already open in iManage. It just finds it faster.”' },
          ],
        },
        {
          heading: 'Why two people get different results',
          blocks: [
            { type: 'list', items: [
              '**Permissions:** a Private memo, a restricted workspace, or an ethical wall.',
              '**Filters:** leftover filters or pre-sets on one person’s screen.',
              '**Timing:** a document saved minutes ago may be indexed for one search and not yet for another.',
              '**The query:** slightly different words, quotes or Boolean Mode.',
            ] },
            { type: 'example', text: 'Try it in the Search Simulator: search `Lakeshore mediation` as Marcus, then switch **View as** to Jordan (walled). The mediation statement disappears.' },
          ],
        },
      ],
      sources: [S.security, S.guide, S.trPartnership],
    },
    {
      id: 'dj8-2',
      title: '“I can see something I shouldn’t”',
      minutes: 7,
      pages: [
        {
          heading: 'Treat it as a security incident (P1)',
          blocks: [
            { type: 'p', text: 'If an associate reports seeing results from a matter they’re walled off from, this is the most serious ticket you’ll get. Confidentiality (ABA Model Rule 1.6) and the client relationship are at stake.' },
            { type: 'list', ordered: true, items: [
              'Thank them for reporting it. Tell them **not to open, download, forward or screenshot** the content, and to close it.',
              'Capture only what’s needed: who, when, the search, the matter shown (by name or number, not content).',
              '**Escalate immediately** under the firm’s incident process: IT security, Conflicts/Risk or the General Counsel’s office, and your supervisor.',
              'Help check the source: is the wall/permission right in the DMS? Did a recent change, group or sync cause it? Bring in the vendor through the agreed channel.',
              'Don’t “fix” it quietly yourself, and don’t discuss it widely. Document everything and follow up when it’s resolved.',
            ] },
            { type: 'warn', text: 'The opposite case, “my colleague can see it and I can’t”, is usually **working as designed**. Never work around a wall by forwarding documents.' },
          ],
        },
        {
          heading: 'Other permission tickets',
          blocks: [
            { type: 'pairs', rows: [
              { label: '“I can’t find my own memo”', text: 'Check filters, then the DMS: is it filed, profiled, and saved recently? Private documents still appear for their author.' },
              { label: 'New lateral partner', text: 'Access only after conflicts clear and walls are in place. Provisioning follows the joiner process (Module 9).' },
              { label: 'Departing attorney', text: 'Access is removed through the leaver process (disable the account/group in Entra ID). Don’t delete their documents.' },
              { label: 'Shared search link', text: 'Each person who opens it sees only what they can access.' },
            ] },
          ],
        },
      ],
      sources: [S.aba, S.guide, S.typicalSetup],
    },
    {
      id: 'dj8-3',
      title: 'Security facts attorneys ask about',
      minutes: 6,
      pages: [
        {
          heading: 'What DeepJudge publishes',
          blocks: [
            { type: 'list', items: [
              '**SOC 2 Type II** and **ISO 27001** certified.',
              'Hosting in **DeepJudge’s cloud, the firm’s own cloud, or on premises**, with a choice of AI model and where it runs (residency).',
              '**Encryption** in transit and at rest; intrusion detection.',
              '**Detailed, configurable audit logs**, so the firm can monitor usage.',
              'The firm controls what DeepJudge **crawls and indexes** and makes available to AI applications.',
              '**DeepJudge does not train on your data.**',
            ] },
            { type: 'confirm', text: 'How the firm hosts DeepJudge and which model it uses are deployment choices. Typical setup: confirm with the firm.' },
          ],
        },
        {
          heading: 'Answering a nervous partner',
          blocks: [
            { type: 'example', title: '“Is the AI learning from our client files?”', text: '“No. DeepJudge says it does not train on our data. It searches our documents in place, under our existing iManage permissions and walls, and it’s SOC 2 Type II and ISO 27001 certified. If you’d like the details, I can get you the security documentation through IT.”' },
            { type: 'tip', text: 'Never overpromise. If you don’t know, say you’ll find out from IT security or the vendor, and follow up within 24 hours.' },
          ],
        },
      ],
      sources: [S.security],
    },
  ],
  quiz: [
    {
      id: 'dj8-q1',
      prompt: 'Where do DeepJudge’s document permissions come from?',
      options: [
        'An admin sets them by hand in DeepJudge',
        'They’re synchronized from the source systems (e.g., iManage), including ethical walls',
        'Everyone sees everything',
        'From each user’s Outlook folders',
      ],
      answer: 1,
      explanation: 'DeepJudge keeps the source system’s permissions and walls, continuously synchronized.',
    },
    {
      id: 'dj8-q2',
      prompt: 'An associate says search shows results from a matter she is walled off from. What do you tell her first?',
      options: [
        'Forward me the documents so I can check.',
        'Don’t open, download or forward anything, and close it; I’m escalating this now.',
        'That’s normal.',
        'Clear your filters.',
      ],
      answer: 1,
      explanation: 'Contain first (no further access or spreading), then escalate immediately as a security incident.',
    },
    {
      id: 'dj8-q3',
      prompt: 'Which is NOT a reason two attorneys get different results for the same search?',
      options: ['Different DMS permissions', 'A leftover filter', 'One of them is on a newer laptop', 'An ethical wall'],
      answer: 2,
      explanation: 'Results follow permissions, filters, timing and the query, not the hardware.',
    },
    {
      id: 'dj8-q4',
      prompt: 'Does DeepJudge train its models on the firm’s data?',
      options: ['Yes, nightly', 'Only on emails', 'No: DeepJudge states it does not train on customer data', 'Only if the partner agrees'],
      answer: 2,
      explanation: 'From DeepJudge’s security page: “DeepJudge does not train on your data.”',
    },
    {
      id: 'dj8-q5',
      prompt: 'Which certifications does DeepJudge publish?',
      options: ['HIPAA and PCI', 'SOC 2 Type II and ISO 27001', 'FedRAMP High', 'None'],
      answer: 1,
      explanation: 'SOC 2 Type II and ISO 27001.',
    },
  ],
  explainBack: {
    prompt: 'A partner asks, “Why can my associate see documents in DeepJudge that I can’t?” Answer in plain English.',
    modelAnswer: [
      'DeepJudge shows each person exactly what they could already open in iManage, using the same permissions and ethical walls.',
      'So the difference is almost always access (a Private document or a restricted workspace), a leftover filter, or timing for a brand-new document.',
      'If you believe you should have access, the fix is in iManage permissions, which I can help request. I won’t share documents around a wall.',
    ],
  },
  recap: [
    'DeepJudge keeps source-system permissions and ethical walls, continuously synchronized.',
    'Different results = permissions, filters, timing or the query.',
    'Someone sees what they shouldn’t: contain (don’t open/forward), escalate immediately, document. P1.',
    '“My colleague sees it and I don’t” is usually working as designed. Never work around a wall.',
    'SOC 2 Type II, ISO 27001, encryption, configurable audit logs, flexible hosting, no training on firm data.',
    'Unsure? Say you’ll find out, and follow up within 24 hours.',
  ],
};
