import type { Module } from '../types';
import { L } from './sources';

export const l4: Module = {
  id: 'lv4',
  track: 'level4',
  area: 'support',
  number: 4,
  title: 'Admin and adoption',
  summary: 'Access management (joiners, movers, leavers, least privilege, audits), training and adoption for busy billable attorneys, working across IT, KM, Innovation, Records, Billing and the vendor, and release testing with change communication.',
  lessons: [
    {
      id: 'lv4-1',
      title: 'Access management',
      minutes: 7,
      pages: [
        {
          heading: 'Joiners, movers, leavers',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'Joiner', text: 'New hire or lateral. Conflicts cleared and walls set **first**, then add to the right Entra group, assign a license, confirm sign-in, schedule training, send the tip sheet.' },
              { label: 'Mover', text: 'Changes practice group, office or role. Update groups so access matches the new role, and remove what’s no longer needed.' },
              { label: 'Leaver', text: 'Removed through the firm’s offboarding process: account disabled, group removed. Firm data stays with the firm: **no exporting** history or documents.' },
            ] },
            { type: 'warn', text: 'A departing attorney asking to “export my DeepJudge history and documents” is a policy question for IT, Records and the General Counsel’s office, not something Tier 1 approves.' },
          ],
        },
        {
          heading: 'Least privilege, licensing and audits',
          blocks: [
            { type: 'list', items: [
              '**Least privilege**: people get the access their job needs, no more. Admin rights go to admins only.',
              '**Group-based access**: grant through Entra security groups, not one person at a time, so it’s consistent and auditable.',
              '**Licensing**: track seats; reclaim licenses from leavers and long-inactive users.',
              '**Access audits**: periodically compare who has access (and admin rights) with HR and role lists; fix the gaps and keep a record.',
            ] },
            { type: 'confirm', text: 'Typical setup. Confirm the firm’s actual provisioning flow (manual group adds vs. SCIM) and who approves access.' },
          ],
        },
      ],
      sources: [L.identity, L.leastPrivilege, L.entra, L.scim, L.typicalSetup],
    },
    {
      id: 'lv4-2',
      title: 'Training and adoption',
      minutes: 8,
      pages: [
        {
          heading: 'Formats that work for billable attorneys',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'Lunch-and-learns', text: '30 minutes, one practice group, their own examples. Hands-on beats slides.' },
              { label: 'Office hours', text: 'Drop-in times (in person and Teams) for quick questions.' },
              { label: 'Practice-group champions', text: 'One respected attorney or paralegal per group who uses it well and spreads tips.' },
              { label: 'One-page tip sheets', text: 'Top search tips, filters, “who to call.” Pinned in Teams and sent after every training.' },
              { label: 'Short how-to videos', text: '2–3 minutes each, one task per video.' },
            ] },
          ],
        },
        {
          heading: '“What’s in it for me?” and the skeptical partner',
          blocks: [
            { type: 'list', items: [
              'Lead with **their** problem: “Find your best prior MSJ on qualified immunity in two minutes,” not “AI-powered enterprise search.”',
              'Show it on **their** matters and documents, live.',
              'Respect time: a 10-minute personal session can win a partner more than a 1-hour group class.',
              'Acknowledge risks honestly: sources are cited, permissions are respected, and attorneys verify.',
              'Follow up with one tip a week.',
            ] },
            { type: 'p', text: 'A simple change model is **ADKAR**: Awareness (why), Desire (what’s in it for me), Knowledge (how), Ability (practice), Reinforcement (follow-up, champions, recognition).' },
          ],
        },
        {
          heading: 'Measuring adoption',
          blocks: [
            { type: 'list', items: [
              'Active users (weekly/monthly) by office and practice group, against licensed users.',
              'Searches per user, workflow runs, repeat usage after training.',
              'Ticket trends: what people get stuck on tells you what to train next.',
              'Stories: “found the prior expert outline in 3 minutes” sells better than charts.',
            ] },
            { type: 'confirm', text: 'Which usage analytics DeepJudge exposes to admins: confirm with the firm and vendor.' },
          ],
        },
      ],
      sources: [L.adkar, L.typicalSetup],
    },
    {
      id: 'lv4-3',
      title: 'Working across teams and with the vendor',
      minutes: 7,
      pages: [
        {
          heading: 'Who to involve',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'IT', text: 'Identity (Entra, MFA, Conditional Access), devices, Outlook add-in deployment, network.' },
              { label: 'Knowledge Management', text: 'Content quality, precedents, taxonomy, what should be searchable.' },
              { label: 'Innovation', text: 'New features, new workflows, pilots, governance of AI use.' },
              { label: 'Records', text: 'Retention, legal holds, leavers’ documents.' },
              { label: 'Billing', text: 'Any billing question, including how to record time spent with AI tools.' },
              { label: 'General Counsel / Risk', text: 'Confidentiality incidents, wall breaches, policy questions.' },
              { label: 'Vendor', text: 'Product defects, outages, performance, feature requests.' },
            ] },
          ],
        },
        {
          heading: 'Writing a vendor escalation',
          blocks: [
            { type: 'example', title: 'Template', text: 'Summary (one line) · Impact (how many users, offices, deadlines) · Priority requested · Started at (time zone) · Steps to reproduce · Expected vs. actual · What we’ve ruled out · Evidence attached (screenshots, HAR, IDs; no unnecessary client content) · Contact and availability.' },
            { type: 'tip', text: 'Keep the internal ticket updated with the vendor case number, and tell users what’s happening even when there’s no news yet.' },
          ],
        },
      ],
      sources: [L.incident, L.typicalSetup],
    },
    {
      id: 'lv4-4',
      title: 'Release testing, documentation and change communication',
      minutes: 7,
      pages: [
        {
          heading: 'Testing a release before users see it',
          blocks: [
            { type: 'list', ordered: true, items: [
              'Read the release notes; list what changes for users and admins.',
              'Write a short test checklist: core searches, operators and Boolean Mode, pre-set and AI filters, results views, sharing links, permissions (“View as”-style checks with test users), the Outlook/iManage plugins, the CoCounsel integration.',
              'Run **user acceptance testing (UAT)** with a few champions on real tasks.',
              'Log issues to the vendor with evidence; decide go/no-go with the team.',
            ] },
          ],
        },
        {
          heading: 'Docs and announcements',
          blocks: [
            { type: 'list', items: [
              'Update tip sheets, FAQs and KB articles **before** the change goes live.',
              'Announce in two or three sentences: what’s changing, when, what users should do, where to get help.',
              'Hold extra office hours the week of the change and watch ticket trends.',
            ] },
            { type: 'example', title: 'A two-sentence announcement', text: 'On Monday, DeepJudge moves the filter menu to the left side of the results page; your saved searches and filters work the same way. Questions? Join office hours Tuesday at noon or reply to this message.' },
          ],
        },
      ],
      sources: [L.uat, L.change, L.typicalSetup],
    },
  ],
  quiz: [
    { id: 'lv4-q1', prompt: 'A lateral partner starts Monday. What has to happen before you grant DeepJudge access?', options: ['Nothing; grant it now', 'Conflicts cleared and any ethical walls set', 'The partner completes training', 'The vendor approves'], answer: 1, explanation: 'Walls and conflicts come first so the new user never sees matters they shouldn’t.' },
    { id: 'lv4-q2', prompt: 'Why grant access through Entra groups instead of one user at a time?', options: ['It’s faster to type', 'Consistency, least privilege and easy audits', 'Vendors require it', 'It saves licenses automatically'], answer: 1, explanation: 'Group-based access is consistent, auditable and easy to change when people move.' },
    { id: 'lv4-q3', prompt: 'A departing attorney wants to export their DeepJudge history and documents. You…', options: ['Export it for them', 'Explain firm data stays with the firm and route to IT/Records/GC per policy', 'Ignore the request', 'Give them admin rights'], answer: 1, explanation: 'Firm data and work product stay with the firm; it’s a policy decision, not Tier 1’s.' },
    { id: 'lv4-q4', prompt: 'Best opener for a skeptical senior partner?', options: ['A 60-slide deck on AI', 'A 10-minute session on their own matter, finding something they need', 'An email with the user guide', 'Usage statistics for the whole firm'], answer: 1, explanation: 'Show their own problem solved quickly. That’s the “what’s in it for me.”' },
    { id: 'lv4-q5', prompt: 'In ADKAR, what does the R stand for?', options: ['Release', 'Reinforcement', 'Reporting', 'Relevance'], answer: 1, explanation: 'Awareness, Desire, Knowledge, Ability, Reinforcement.' },
    { id: 'lv4-q6', prompt: 'An attorney asks how to bill for time spent learning DeepJudge. Route to…', options: ['The vendor', 'Billing (and the carrier’s guidelines)', 'IT', 'Answer it yourself'], answer: 1, explanation: 'Billing questions go to Billing.' },
    { id: 'lv4-q7', prompt: 'When should tip sheets and KB articles be updated for a release?', options: ['A month after it ships', 'Before the change goes live', 'Only if users complain', 'Never; the vendor handles it'], answer: 1, explanation: 'Docs ready before go-live mean fewer tickets and less confusion.' },
    { id: 'lv4-q8', prompt: 'What is UAT?', options: ['Usage analytics tracking', 'User acceptance testing: real users trying real tasks before release', 'A type of SSO', 'A billing code'], answer: 1, explanation: 'UAT checks a change works for actual users before everyone gets it.' },
  ],
  explainBack: {
    prompt: 'How would you get a skeptical practice group to use DeepJudge? Answer as you would to your future supervisor.',
    modelAnswer: [
      'Start with their pain: find one real, recurring task (e.g. finding prior MSJs or expert outlines) and show it solved on their own matters.',
      'Win a champion in the group and give short, hands-on sessions; respect their time.',
      'Follow up with a one-page tip sheet, office hours and a tip a week.',
      'Measure it: active users, repeat use and ticket themes for that group, and share wins.',
      'Be honest about limits: verify sources; permissions are respected.',
    ],
  },
  recap: [
    '**Joiners/movers/leavers:** conflicts and walls before access; update groups on moves; leavers disabled, no exporting firm data.',
    '**Least privilege**, group-based access, license tracking, periodic access audits.',
    '**Adoption:** lunch-and-learns, office hours, champions, tip sheets, short videos; lead with “what’s in it for me.”',
    '**ADKAR:** Awareness, Desire, Knowledge, Ability, Reinforcement.',
    '**Measure:** active vs. licensed users, repeat use, ticket themes, stories.',
    '**Who to involve:** IT, KM, Innovation, Records, Billing, GC/Risk, vendor. Vendor escalations stand alone with evidence.',
    '**Releases:** read notes, test checklist, UAT with champions, update docs before go-live, short announcement, extra office hours.',
  ],
};
