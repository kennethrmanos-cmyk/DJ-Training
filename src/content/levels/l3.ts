import type { Module } from '../types';
import { L } from './sources';

export const l3: Module = {
  id: 'lv3',
  track: 'level3',
  area: 'support',
  number: 3,
  title: 'Tier 1 support: ticketing and troubleshooting',
  summary: 'ITIL basics (incident, request, problem, change), priority and SLAs, escalation tiers, good ticket notes and KB articles, and a repeatable troubleshooting playbook.',
  lessons: [
    {
      id: 'lv3-1',
      title: 'Ticketing fundamentals (ITIL basics)',
      minutes: 7,
      pages: [
        {
          heading: 'Four kinds of work',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'Incident', text: 'Something broke or got worse: an unplanned interruption or drop in quality. “Search returns nothing.” Goal: restore service fast.' },
              { label: 'Service request', text: 'A normal ask for something the service provides: access, training, a report. “Our lateral starts Monday.”' },
              { label: 'Problem', text: 'The underlying cause of one or more incidents. “Five users this week can’t see new documents”: find the root cause.' },
              { label: 'Change', text: 'Adding, modifying or removing something that could affect the service: a new release, a filter change, a new connector. Tested and communicated first.' },
            ] },
          ],
        },
        {
          heading: 'Priority = impact × urgency',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'P1 (critical)', text: 'Many users down, or a security/confidentiality incident (e.g. someone sees walled content). Act now.' },
              { label: 'P2 (high)', text: 'One important user or group blocked with a deadline, or degraded service for many.' },
              { label: 'P3 (medium)', text: 'One user affected, workaround exists.' },
              { label: 'P4 (low)', text: 'How-to questions, requests, nice-to-haves.' },
            ] },
            { type: 'p', text: 'An **SLA** (service level agreement) sets response and resolution targets. This role’s posting asks for **responding to users within 24 hours**; urgent tickets get much faster responses.' },
            { type: 'tip', text: '“Respond” means the user hears from you: acknowledged, next step, when they’ll hear back. It doesn’t mean solved.' },
          ],
        },
      ],
      sources: [L.itil, L.incident, L.serviceRequest, L.problem, L.change],
    },
    {
      id: 'lv3-2',
      title: 'Escalation, notes and the knowledge base',
      minutes: 7,
      pages: [
        {
          heading: 'Tiers and when to escalate',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'Tier 1', text: 'First contact: gather facts, fix known issues (filters, permissions explained, query coaching), use the KB, route correctly.' },
              { label: 'Tier 2', text: 'Deeper technical work: IT for identity/devices/network, internal admins for configuration.' },
              { label: 'Tier 3 / vendor', text: 'Product defects and platform issues: the vendor’s support team, with evidence attached.' },
            ] },
            { type: 'list', items: [
              'Escalate when it’s outside your access or knowledge, it’s a security issue, many users are hit, or you’ve hit your time box without progress.',
              'A good escalation stands alone: who, what, when, scope, steps to reproduce, what you tried, evidence, business impact.',
              'Escalating isn’t the end: keep the user updated and own the follow-up.',
            ] },
          ],
        },
        {
          heading: 'Ticket notes, closing and KB articles',
          blocks: [
            { type: 'example', title: 'A good closing note', text: 'User could not find a brief saved yesterday. Confirmed it was filed in iManage at 4:52 PM with Public security; it appeared in DeepJudge at 5:30 PM (normal indexing delay of up to about an hour). Explained the timing and showed the date filter. User confirmed found. Closing.' },
            { type: 'list', items: [
              'Close only when the user confirms (or after a stated follow-up window).',
              'Tag the category so trends show up in reports.',
              'If you answered the same question three times, write a **KB article**: symptom, cause, fix, screenshots, last reviewed date.',
              'Common ticketing tools: **ServiceNow**, **Jira Service Management**, **Freshservice**. Confirm which one the firm uses.',
            ] },
          ],
        },
      ],
      sources: [L.itil, L.knowledge, L.incident, L.typicalSetup],
    },
    {
      id: 'lv3-3',
      title: 'The troubleshooting playbook',
      minutes: 8,
      pages: [
        {
          heading: 'Seven steps, every time',
          blocks: [
            { type: 'list', ordered: true, items: [
              '**Reproduce**: see it yourself, or have the user share their screen. Get the exact query, filters and error text.',
              '**Scope**: one user, one office or everyone? One document or all searches?',
              '**Isolate**: user (filters, query), permissions (iManage security, walls), browser (cache, private window, another browser), network (VPN, office), or vendor (status page)?',
              '**Recent changes**: new release, new laptop, password reset, role change, new filter defaults?',
              '**Gather evidence**: screenshots, timestamps, browser and version, document numbers, a **HAR file** (a browser recording of network activity) for the vendor.',
              '**Resolve or escalate**: fix it, or hand it to the right tier with the evidence.',
              '**Document and follow up**: ticket note, KB update if it’ll recur, check back with the user.',
            ] },
          ],
        },
        {
          heading: 'DeepJudge-flavored examples',
          blocks: [
            { type: 'pairs', rows: [
              { label: '“Search suddenly returns nothing”', text: 'Works for the assistant? Then it’s this user: leftover filters. Clear them together.' },
              { label: '“Whole office says it’s down”', text: 'Scope it, check vendor status, open one parent incident, notify users, escalate to the vendor as a P1.' },
              { label: '“It’s really slow”', text: 'Get times, queries, browser, network; reproduce; capture a HAR file; vendor ticket.' },
            ] },
            { type: 'tip', text: 'Ask “what changed?” early. It solves a surprising number of tickets.' },
          ],
        },
      ],
      sources: [L.incident, L.problem, L.guide, L.typicalSetup],
    },
    {
      id: 'lv3-4',
      title: 'Talking to busy attorneys',
      minutes: 6,
      pages: [
        {
          heading: 'Support communication that works',
          blocks: [
            { type: 'list', items: [
              '**Acknowledge first**: “That’s frustrating with a filing tomorrow. Let’s fix it.”',
              '**Ask few, sharp questions**: what did you search, what did you expect, when did it last work?',
              '**Plain English, no jargon**: “It hides emails by default; tap the x on that tag” beats “pre-set exclusion filter.”',
              '**Set expectations**: what happens next and when they’ll hear back.',
              '**Teach one thing** while fixing it, so the ticket doesn’t come back.',
              '**Respect the billable hour**: offer a 5-minute fix now and a longer how-to later.',
            ] },
            { type: 'example', title: 'Saying “working as designed” kindly', text: '“Good news: nothing’s broken. DeepJudge shows each person only what they can open in iManage, so your colleague’s link shows you your own view. If you need that document, I’ll help you request access from the matter team.”' },
          ],
        },
      ],
      sources: [L.typicalSetup, L.guide],
    },
  ],
  quiz: [
    { id: 'lv3-q1', prompt: 'A lateral partner starts Monday and needs DeepJudge access. What kind of ticket is that?', options: ['Incident', 'Service request', 'Problem', 'Change'], answer: 1, explanation: 'It’s a normal request for something the service provides, not a break.' },
    { id: 'lv3-q2', prompt: 'Five users this week report new documents missing from search. Beyond fixing each one, what should you open?', options: ['A change', 'A problem record to find the root cause', 'Nothing; close each ticket', 'A service request'], answer: 1, explanation: 'Repeated incidents with a shared cause are a problem to investigate.' },
    { id: 'lv3-q3', prompt: 'How is priority usually set?', options: ['By the user’s seniority alone', 'Impact × urgency', 'First come, first served', 'By the vendor'], answer: 1, explanation: 'Priority combines how many people/how much is affected (impact) and how time-sensitive it is (urgency).' },
    { id: 'lv3-q4', prompt: 'Under a 24-hour response standard, what does “respond” mean?', options: ['The issue is solved', 'The user hears from you: acknowledged, next steps, when they’ll hear back', 'You assigned it to yourself', 'You escalated it'], answer: 1, explanation: 'A response is contact with a plan, not necessarily a fix.' },
    { id: 'lv3-q5', prompt: 'What is a HAR file used for?', options: ['Billing', 'Recording a browser’s network activity so the vendor can diagnose slowness or errors', 'Filing email into iManage', 'Ethical walls'], answer: 1, explanation: 'A HAR file captures what the browser sent and received, which vendors use for diagnosis.' },
    { id: 'lv3-q6', prompt: 'Search returns nothing for one attorney but works for their assistant. First thing to check?', options: ['Vendor outage', 'Leftover active filters on the attorney’s search', 'Reinstall Windows', 'Their billing codes'], answer: 1, explanation: 'Works for others → it’s user-specific. Leftover filters are the classic cause.' },
    { id: 'lv3-q7', prompt: 'Which belongs in a good escalation to the vendor?', options: ['“It’s broken, please fix”', 'Scope, steps to reproduce, what you tried, timestamps, screenshots/HAR, business impact', 'The user’s password', 'A copy of all client documents'], answer: 1, explanation: 'A standalone escalation with evidence gets fixed faster. Never send credentials or unnecessary client data.' },
    { id: 'lv3-q8', prompt: 'When should you close a ticket?', options: ['As soon as you reply', 'When the user confirms it’s fixed, or after a stated follow-up window', 'At the end of the day', 'Never'], answer: 1, explanation: 'Confirm with the user, then close with a clear note.' },
  ],
  explainBack: {
    prompt: 'Walk through your troubleshooting playbook out loud for: “A partner says DeepJudge can’t find anything.”',
    modelAnswer: [
      'Acknowledge and get specifics: the exact search, what they expected, when it last worked.',
      'Reproduce it with them; check for active filters (pre-sets and leftovers) and query style.',
      'Scope it: just them, or others too? If it works for colleagues, it’s their filters, query or permissions.',
      'Check the document side: is it filed in iManage, how is it secured, was it saved recently (indexing can take up to about an hour)?',
      'If it’s broader, check vendor status and escalate with evidence. Then write the note, update the KB if needed, and follow up.',
    ],
  },
  recap: [
    '**Incident** (broken) vs. **service request** (an ask) vs. **problem** (root cause) vs. **change** (planned modification).',
    '**Priority = impact × urgency**; security incidents are P1. Respond within 24 hours at most; respond means a plan, not a fix.',
    '**Tiers:** Tier 1 triage and known fixes → Tier 2 IT/admin → Tier 3 vendor. Escalations stand alone with evidence.',
    '**Playbook:** reproduce, scope, isolate, recent changes, evidence (HAR), resolve/escalate, document and follow up.',
    '**Notes and KB:** clear closing notes, confirm with the user, write KB articles for repeat questions.',
    '**Talking to attorneys:** acknowledge, few sharp questions, plain English, set expectations, teach one thing.',
  ],
};
