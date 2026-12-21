import type { Module } from '../types';
import { L } from './sources';

export const l1: Module = {
  id: 'lv1',
  track: 'level1',
  area: 'legal',
  number: 1,
  title: 'Foundations: insurance defense and the legal world',
  summary: 'Who the client is in insurance defense, the practice areas, how carriers are billed, how a defense case moves (and what it puts in the DMS), and the ethics rules that touch technology.',
  lessons: [
    {
      id: 'lv1-1',
      title: 'Insurance defense: who the client is',
      minutes: 7,
      pages: [
        {
          heading: 'The tripartite relationship',
          blocks: [
            { type: 'p', text: 'Insurance defense firms defend people and businesses who are being sued, and an **insurance carrier usually pays** for that defense. That creates a three-way relationship, called the **tripartite relationship**:' },
            { type: 'pairs', rows: [
              { label: 'The insured', text: 'The defendant: a business, professional or public entity that bought the policy. Defense counsel’s ethical duties run to the insured.' },
              { label: 'The carrier', text: 'The insurance company. It hires and pays defense counsel, sets billing guidelines and expects regular reports. Its **claims professional (adjuster)** manages the file.' },
              { label: 'Defense counsel', text: 'The law firm, often on the carrier’s approved list (**panel counsel**). It defends the insured and reports to the carrier.' },
            ] },
            { type: 'tip', text: 'Why it matters for a tech role: every matter has a carrier, a claim number and an adjuster. Those show up in documents, emails and DMS profiles, and attorneys will search for them in DeepJudge (e.g. “prior reporting letters to this carrier on dog-bite claims”).' },
          ],
        },
        {
          heading: 'Coverage vocabulary',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'Duty to defend', text: 'The carrier pays for the defense. It is broad: triggered when the complaint’s allegations could fall within coverage.' },
              { label: 'Duty to indemnify', text: 'The carrier pays a covered judgment or settlement. Narrower; depends on the actual facts.' },
              { label: 'Reservation of rights (ROR)', text: 'The carrier agrees to defend but reserves the right to deny coverage later.' },
              { label: 'Policy limits', text: 'The most the policy will pay. Exposure above limits is a big deal for the insured.' },
              { label: 'SIR / deductible', text: 'A self-insured retention is an amount the insured pays itself before the policy responds (similar in effect to a deductible).' },
              { label: 'Excess carrier', text: 'A carrier whose policy sits above the primary policy and pays after the primary limits are used up.' },
              { label: 'Tender', text: 'Formally handing a claim to a carrier (or another party) and asking it to defend and/or indemnify.' },
            ] },
          ],
        },
        {
          heading: 'Coverage counsel vs. defense counsel',
          blocks: [
            { type: 'p', text: '**Defense counsel** defends the insured against the plaintiff. **Coverage counsel** advises on whether the policy covers the claim. If the carrier and insured disagree about coverage, the carrier may file a **declaratory judgment action** asking a court to decide.' },
            { type: 'warn', text: 'Defense counsel and coverage counsel are kept separate on the same claim, because defense counsel’s loyalty runs to the insured. In a DMS, that separation is often enforced with security and **ethical walls**, which DeepJudge respects.' },
          ],
        },
        {
          heading: 'At Firm',
          firm: true,
          blocks: [
            { type: 'p', text: 'the firm is an Am Law 200 firm that is mostly insurance defense litigation: hundreds of attorneys in many offices and states, a large headquarters. Clients are mostly insurers and the businesses, professionals and public entities being sued. Attorneys bill carriers hourly under strict billing guidelines.' },
            { type: 'tip', text: 'Your claims and coverage background is a real asset here: you already speak the carrier’s language.' },
          ],
        },
      ],
      sources: [L.dutyToDefend, L.ror, L.declaratory, L.practice, L.firmCase],
    },
    {
      id: 'lv1-2',
      title: 'The practice areas',
      minutes: 6,
      pages: [
        {
          heading: 'Six practice areas you’ll hear about',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'Professional liability', text: 'Claims against professionals (lawyers, accountants, architects, insurance agents) for mistakes in their work.' },
              { label: 'Employment', text: 'Discrimination, harassment, retaliation and wage-and-hour claims against employers.' },
              { label: 'Insurance coverage', text: 'Whether a policy covers a claim: coverage opinions, ROR letters, declaratory judgment actions.' },
              { label: 'Construction', text: 'Defects, delays and injuries on projects; many parties and contracts, lots of experts.' },
              { label: 'Government liability', text: 'Defending cities, counties, police and officials, often in civil-rights suits.' },
              { label: 'General liability', text: 'Premises liability, auto, product and other injury claims.' },
            ] },
          ],
        },
        {
          heading: 'Government liability in two minutes',
          blocks: [
            { type: 'list', items: [
              '**Section 1983** (42 U.S.C. § 1983): a civil suit against someone who, acting under state law (“color of law”), violated a person’s federal rights, e.g. an excessive-force claim against an officer.',
              '**Qualified immunity**: protects government officials from personal liability unless they violated a **clearly established** right that a reasonable official would have known about. Often raised in a motion to dismiss or a motion for summary judgment.',
              '**Sovereign immunity**: a government can’t be sued without its consent (with exceptions set by statute).',
            ] },
            { type: 'example', title: 'What attorneys will search for', text: '“Our best MSJ briefs on qualified immunity in excessive-force cases from the last three years”: a perfect DeepJudge query with a document-type filter (motion/brief) and a date filter.' },
          ],
        },
      ],
      sources: [L.s1983, L.qi, L.sovereign, L.practice],
    },
    {
      id: 'lv1-3',
      title: 'Carrier billing and why speed matters',
      minutes: 7,
      pages: [
        {
          heading: 'How carriers pay for defense',
          blocks: [
            { type: 'list', items: [
              'Attorneys bill **by the hour in 0.1-hour (6-minute) increments**.',
              'Each carrier has **litigation and billing guidelines**: what it will and won’t pay for, who must approve what, and reporting deadlines.',
              '**Block billing** (several tasks lumped in one entry) is usually banned. Each task gets its own entry.',
              'Bills go in electronically in the **LEDES** format, and each entry carries **UTBMS** task and activity codes.',
              'Carriers expect an **initial case report** and a **budget** early, then regular updates. Many send bills to **third-party bill auditors** who cut entries that break the guidelines.',
            ] },
          ],
        },
        {
          heading: 'UTBMS codes you might see',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'L110', text: 'Fact Investigation/Development' },
              { label: 'L120', text: 'Analysis/Strategy' },
              { label: 'L240', text: 'Dispositive Motions' },
              { label: 'L300 (L310–L350)', text: 'Discovery: written discovery, document production, depositions, expert discovery, discovery motions' },
              { label: 'A102', text: 'Research (activity)' },
              { label: 'A103', text: 'Draft/revise (activity)' },
              { label: 'A104', text: 'Review/analyze (activity)' },
            ] },
          ],
        },
        {
          heading: 'Why a search tool matters to an insurance defense firm',
          blocks: [
            { type: 'p', text: 'Carriers often **limit or refuse to pay for research and administrative time**, and they cap hours on routine tasks. So when an attorney spends an hour hunting for a brief the firm already wrote, that hour is often unbillable, or the carrier cuts it.' },
            { type: 'p', text: 'A tool that finds the firm’s best prior work in minutes means **faster, more consistent work at the same rates**, and more predictable costs for clients. That is the business case for DeepJudge in insurance defense.' },
            { type: 'warn', text: 'Never give billing advice. “Can I bill for the time DeepJudge saved me?” goes to the Billing team and the carrier’s guidelines, not to the help desk.' },
          ],
        },
      ],
      sources: [L.utbms, L.utbmsOrg, L.ledes, L.practice],
    },
    {
      id: 'lv1-4',
      title: 'How a defense case moves (and what lands in the DMS)',
      minutes: 7,
      pages: [
        {
          heading: 'The life of a lawsuit',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'Complaint', text: 'Plaintiff files; the carrier assigns the case. DMS: complaint, assignment letter, conflicts check, new matter workspace.' },
              { label: 'Answer', text: 'Defense responds (and may move to dismiss). DMS: answer, affirmative defenses, initial case report to the carrier, budget.' },
              { label: 'Discovery', text: 'Interrogatories, requests for production, depositions, experts. DMS: discovery requests and responses, document productions, deposition outlines and transcripts, expert reports.' },
              { label: 'Motions', text: 'Motions to compel, motions for summary judgment (MSJ), motions in limine. DMS: briefs, exhibits, orders.' },
              { label: 'Mediation / settlement', text: 'Most cases settle. DMS: mediation statements, settlement evaluations, reporting letters.' },
              { label: 'Trial and appeal', text: 'Rare but document-heavy. DMS: trial notebooks, jury instructions, appellate briefs.' },
            ] },
          ],
        },
        {
          heading: 'Why this helps you support DeepJudge',
          blocks: [
            { type: 'list', items: [
              'Knowing the document types tells you which **document-type filter** to suggest (e.g. Litigation → Motion to Compel under the SALI-based AI-Predicted Property).',
              'Reporting letters to carriers and initial case reports are gold for “how did we evaluate a similar claim?” searches.',
              'Deposition outlines for an expert who testified before are a classic reuse case.',
            ] },
            { type: 'tip', text: 'When a user says “I need our MSJ on X,” you can coach them: keywords for the issue, a document-type filter for motions, a date filter, and drop the “please find me…” phrasing.' },
          ],
        },
      ],
      sources: [L.frcp, L.msj, L.guide],
    },
    {
      id: 'lv1-5',
      title: 'Ethics that touch technology',
      minutes: 7,
      pages: [
        {
          heading: 'The rules behind “why we can’t just…”',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'Confidentiality (ABA Model Rule 1.6)', text: 'Lawyers must protect client information and make reasonable efforts to prevent unauthorized access or disclosure. This is why client data never goes into public AI tools.' },
              { label: 'Tech competence (Rule 1.1, Comment 8)', text: 'Lawyers must keep up with the benefits and risks of relevant technology. Training on DeepJudge is part of that duty.' },
              { label: 'Attorney-client privilege', text: 'Protects confidential lawyer-client communications made for legal advice. Careless sharing can waive it.' },
              { label: 'Work product', text: 'Protects materials prepared in anticipation of litigation (strategy memos, outlines).' },
            ] },
          ],
        },
        {
          heading: 'Conflicts, walls and holds',
          blocks: [
            { type: 'list', items: [
              '**Conflicts check**: before taking a new matter (or hiring a lateral), the firm checks for conflicts with existing clients. A lateral’s access waits until conflicts are cleared.',
              '**Ethical wall**: blocks specific people from specific matters (e.g. a lateral who worked for the other side). In the DMS, walls are often enforced by a wall tool such as Intapp Walls or iManage Security Policy Manager, and DeepJudge respects them.',
              '**Legal hold**: when litigation is expected, relevant documents must be preserved, not deleted. Records and the General Counsel’s office manage holds.',
            ] },
            { type: 'warn', title: 'If a user sees a walled document', text: 'Treat it as a P1 security incident: tell them not to open, copy or forward it, record what they saw and when, and escalate immediately to IT security / General Counsel and the vendor as the firm’s process says.' },
          ],
        },
      ],
      sources: [L.aba, L.privilege, L.workProduct, L.wall, L.legalHold],
    },
  ],
  quiz: [
    { id: 'lv1-q1', prompt: 'In insurance defense, who does defense counsel’s duty of loyalty run to?', options: ['The carrier, because it pays the bills', 'The insured (the defendant)', 'The plaintiff', 'The third-party bill auditor'], answer: 1, explanation: 'The carrier hires and pays defense counsel, but counsel’s ethical duties run to the insured. That’s the heart of the tripartite relationship.' },
    { id: 'lv1-q2', prompt: 'A carrier agrees to defend but says it may deny coverage later. What is that letter called?', options: ['A tender', 'A declaratory judgment', 'A reservation of rights', 'An initial case report'], answer: 2, explanation: 'A reservation of rights (ROR) letter accepts the defense while reserving the right to contest coverage.' },
    { id: 'lv1-q3', prompt: 'Which is broader?', options: ['The duty to indemnify', 'The duty to defend', 'They are always identical', 'Neither applies to insurance defense'], answer: 1, explanation: 'The duty to defend is triggered when allegations could be covered; the duty to indemnify depends on the actual facts and is narrower.' },
    { id: 'lv1-q4', prompt: 'Why does a tool that helps attorneys find prior work quickly matter so much to an insurance defense firm?', options: ['Carriers pay extra for AI tools', 'Carriers often limit research and administrative time, so faster reuse keeps work efficient and costs predictable', 'It replaces the need for billing guidelines', 'It lets attorneys block bill'], answer: 1, explanation: 'Carrier guidelines cap or cut research and admin time. Finding the firm’s prior work fast means faster, consistent work within those limits.' },
    { id: 'lv1-q5', prompt: 'What does UTBMS code L240 cover?', options: ['Depositions', 'Dispositive motions', 'Fact investigation', 'Appeal'], answer: 1, explanation: 'L240 is Dispositive Motions (e.g. an MSJ). L330 is depositions, L110 fact investigation, L500 appeal.' },
    { id: 'lv1-q6', prompt: 'A police officer sued under § 1983 argues the right wasn’t “clearly established.” Which defense is that?', options: ['Sovereign immunity', 'Qualified immunity', 'Duty to defend', 'Work product'], answer: 1, explanation: 'Qualified immunity shields officials unless they violated a clearly established right a reasonable official would have known.' },
    { id: 'lv1-q7', prompt: 'Which ethics rule says lawyers must keep up with the benefits and risks of relevant technology?', options: ['Rule 1.6', 'Rule 1.1, Comment 8', 'Rule 3.3', 'Rule 5.5'], answer: 1, explanation: 'ABA Model Rule 1.1, Comment 8 adds technology to the duty of competence. Rule 1.6 is confidentiality.' },
    { id: 'lv1-q8', prompt: 'A user can see search results from a matter they’re walled off from. First move?', options: ['Ask them to forward a screenshot so you can see it', 'Tell them not to open or share it, record what happened, and escalate immediately as a security incident', 'Close it as “working as designed”', 'Wait for the next release'], answer: 1, explanation: 'A wall breach is a P1 security incident. Don’t spread the content; document and escalate right away.' },
  ],
  explainBack: {
    prompt: 'Explain to a new IT colleague, in plain English, who the “client” is in insurance defense, and why carrier billing makes a tool like DeepJudge valuable.',
    modelAnswer: [
      'The insured (the business or person being sued) is the client; the carrier pays for the defense and gets reports. That three-way setup is the tripartite relationship.',
      'Carriers set billing guidelines: 0.1-hour entries, no block billing, LEDES bills with UTBMS codes, and they often limit research and admin time.',
      'So hours spent hunting for old work are often unpaid or cut. DeepJudge lets attorneys find the firm’s best prior work in minutes: faster, more consistent work and more predictable costs.',
    ],
  },
  recap: [
    '**Tripartite relationship:** carrier pays and supervises, insured is the client, defense counsel defends.',
    '**Coverage words:** duty to defend (broad) vs. indemnify (narrower), ROR, policy limits, SIR, excess, tender, declaratory judgment.',
    '**Practice areas:** professional liability, employment, coverage, construction, government liability (§ 1983, qualified and sovereign immunity), general liability.',
    '**Billing:** 0.1-hour entries, guidelines, no block billing, LEDES, UTBMS (L110, L120, L240, L300, A102–A104), case reports, budgets, bill audits.',
    '**Case flow → DMS:** complaint, answer, discovery, motions, mediation, trial, appeal; each stage leaves searchable documents.',
    '**Ethics:** Rule 1.6 confidentiality, Rule 1.1 Comment 8 tech competence, privilege, work product, conflicts, walls, legal holds.',
    '**Never give billing advice:** route it to Billing and the carrier guidelines.',
  ],
};
