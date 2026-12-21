import type { Practice, SimDoc, SimUser } from './types';

// ALL FICTIONAL. Names, clients, carriers, matters and documents are invented
// for practice. Any resemblance to real people or cases is coincidental.

/** The simulator's "today", so date filters give the same results every time. */
export const SIM_TODAY = '2026-12-18';

export const simUsers: SimUser[] = [
  { id: 'partner', name: 'Dana Whitfield', role: 'Partner', office: 'Atlanta', walledFrom: [] },
  { id: 'associate', name: 'Marcus Lee', role: 'Associate', office: 'Dallas', walledFrom: [] },
  { id: 'paralegal', name: 'Priya Shah', role: 'Paralegal', office: 'Atlanta', walledFrom: [] },
  { id: 'walled', name: 'Jordan Ellis', role: 'Associate (walled off from Lakeshore v. Ridgeway)', office: 'Charlotte', walledFrom: ['m-ridgeway'] },
];

interface Matter {
  id: string;
  name: string;
  practice: Practice;
  client: string;
  office: string;
  partner: string;
  associate: string;
  claim: string;
  defense: string;
}

export const matters: Matter[] = [
  { id: 'm-harlan', name: 'Harlan v. Cobb Ridge County', practice: 'Government Liability', client: 'Southern Municipal Risk Pool', office: 'Atlanta', partner: 'Dana Whitfield', associate: 'Sofia Alvarez', claim: 'a §1983 excessive force claim against two sheriff’s deputies', defense: 'qualified immunity because no clearly established law prohibited the deputies’ use of force' },
  { id: 'm-okafor', name: 'Okafor v. Pinecrest Police Department', practice: 'Government Liability', client: 'Southern Municipal Risk Pool', office: 'Charlotte', partner: 'Elaine Marsh', associate: 'Jordan Ellis', claim: 'a §1983 deliberate indifference claim over medical care in the city jail', defense: 'no deliberate indifference and no Monell policy or custom' },
  { id: 'm-vance', name: 'Vance v. Delmar Township', practice: 'Government Liability', client: 'Keystone Ridge Casualty', office: 'Dallas', partner: 'Robert Okoye', associate: 'Marcus Lee', claim: 'a §1983 false arrest claim against township officers', defense: 'arguable probable cause and qualified immunity' },
  { id: 'm-brightwater', name: 'Brightwater Dental Group v. Harborline Mutual', practice: 'Insurance Coverage', client: 'Harborline Mutual Insurance', office: 'Atlanta', partner: 'Dana Whitfield', associate: 'Tom Becker', claim: 'a declaratory judgment action over coverage for a malpractice suit', defense: 'the insured’s untimely tender breached the policy’s notice condition and prejudiced the insurer' },
  { id: 'm-castellan', name: 'Harborline Mutual adv. Castellan Roofing', practice: 'Insurance Coverage', client: 'Harborline Mutual Insurance', office: 'Atlanta', partner: 'Dana Whitfield', associate: 'Tom Becker', claim: 'a tender from a general contractor seeking additional insured status', defense: 'the additional insured endorsement covers only ongoing operations' },
  { id: 'm-ridgeway', name: 'Lakeshore Condominium Ass’n v. Ridgeway Builders', practice: 'Construction', client: 'Ironleaf Indemnity', office: 'Dallas', partner: 'Robert Okoye', associate: 'Marcus Lee', claim: 'construction defect and water intrusion claims against the general contractor', defense: 'the defects trace to a waterproofing subcontractor and the economic loss rule bars tort claims' },
  { id: 'm-morales', name: 'Morales v. Sunbelt Logistics', practice: 'Employment', client: 'Bluewater Specialty Insurance', office: 'Atlanta', partner: 'Dana Whitfield', associate: 'Sofia Alvarez', claim: 'Title VII retaliation after an internal complaint', defense: 'a legitimate, documented, non-retaliatory reason for termination' },
  { id: 'm-chen', name: 'Chen v. Northgate Senior Living', practice: 'Employment', client: 'Bluewater Specialty Insurance', office: 'Charlotte', partner: 'Elaine Marsh', associate: 'Jordan Ellis', claim: 'ADA failure-to-accommodate and wrongful termination claims', defense: 'the employer engaged in the interactive process and offered reasonable accommodations' },
  { id: 'm-patterson', name: 'Patterson v. Greer & Lowe CPAs', practice: 'Professional Liability', client: 'Keystone Ridge Casualty', office: 'Atlanta', partner: 'Dana Whitfield', associate: 'Tom Becker', claim: 'accounting malpractice over a missed tax election', defense: 'the client’s own instructions and the statute of limitations' },
  { id: 'm-dunmore', name: 'Dunmore v. Halvorsen Architects', practice: 'Professional Liability', client: 'Keystone Ridge Casualty', office: 'Dallas', partner: 'Robert Okoye', associate: 'Marcus Lee', claim: 'architectural malpractice over a failed retaining wall', defense: 'the design met the standard of care and the contractor deviated from the plans' },
  { id: 'm-reyes', name: 'Reyes v. FreshWay Markets', practice: 'General Liability', client: 'Ironleaf Indemnity', office: 'Atlanta', partner: 'Dana Whitfield', associate: 'Sofia Alvarez', claim: 'a premises liability slip-and-fall claim in a grocery store', defense: 'no actual or constructive knowledge of the hazard' },
  { id: 'm-simmons', name: 'Simmons v. TriCounty Transit Authority', practice: 'General Liability', client: 'Southern Municipal Risk Pool', office: 'Charlotte', partner: 'Elaine Marsh', associate: 'Jordan Ellis', claim: 'an auto liability claim after a bus collision', defense: 'comparative fault and sovereign immunity damage caps' },
];

const M = Object.fromEntries(matters.map((m) => [m.id, m])) as Record<string, Matter>;

let seq = 2140000;
function doc(matterId: string, d: Omit<SimDoc, 'practice' | 'client' | 'matter' | 'matterId' | 'office' | 'docNum' | 'kind'> & Partial<Pick<SimDoc, 'office' | 'kind' | 'docNum'>>): SimDoc {
  const m = M[matterId];
  seq += 137;
  return {
    kind: 'document',
    office: m.office,
    docNum: `${seq}.1`,
    ...d,
    practice: m.practice,
    client: m.client,
    matter: m.name,
    matterId,
  };
}

// ---------- Hand-written documents (used by challenges and puzzles) ----------
const keyDocs: SimDoc[] = [
  // Harlan: qualified immunity MSJ (final, filed copy, and a newer redlined draft)
  doc('m-harlan', {
    id: 'harlan-msj', docNum: '2148831.4', title: 'Defendants’ Motion for Summary Judgment on Qualified Immunity', type: 'Motion for Summary Judgment',
    author: 'Dana Whitfield', date: '2026-10-14', dupGroup: 'harlan-msj',
    paragraphs: [
      'Deputies Ortiz and Kemp are entitled to qualified immunity on Plaintiff’s §1983 excessive force claim. Plaintiff cannot show that the deputies violated a constitutional right, and in any event no clearly established law put every reasonable officer on notice that a single takedown of a resisting arrestee was unlawful.',
      'Under Graham v. Connor, the reasonableness of force is judged from the perspective of a reasonable officer on the scene. The undisputed body-camera video shows Plaintiff pulling away and reaching toward his waistband before the takedown.',
      'Because Plaintiff identifies no materially similar case decided before the incident, summary judgment on qualified immunity is required.',
    ],
  }),
  doc('m-harlan', {
    id: 'harlan-msj-filed', docNum: '2148832.1', title: 'Defendants’ Motion for Summary Judgment on Qualified Immunity (as filed)', type: 'Motion for Summary Judgment',
    author: 'Priya Shah', date: '2026-10-15', dupGroup: 'harlan-msj',
    paragraphs: [
      'Deputies Ortiz and Kemp are entitled to qualified immunity on Plaintiff’s §1983 excessive force claim. Plaintiff cannot show that the deputies violated a constitutional right, and no clearly established law put every reasonable officer on notice that the takedown was unlawful.',
      'Filed copy with court stamp, ECF No. 48.',
    ],
  }),
  doc('m-harlan', {
    id: 'harlan-msj-draft', docNum: '2148831.6', title: 'Defendants’ Amended Motion for Summary Judgment – DRAFT with partner edits', type: 'Motion for Summary Judgment',
    author: 'Sofia Alvarez', date: '2026-12-02', redline: true,
    paragraphs: [
      '[Tracked changes] Deputies Ortiz and Kemp are entitled to qualified immunity on Plaintiff’s §1983 excessive force claim. [DW comment: tighten the clearly established analysis.]',
      'Draft amended motion following the court’s order permitting supplemental briefing on the body-camera footage.',
    ],
  }),
  doc('m-harlan', {
    id: 'harlan-mtc', title: 'Motion to Compel Plaintiff’s Medical Authorizations', type: 'Motion to Compel',
    author: 'Sofia Alvarez', date: '2026-08-21',
    paragraphs: [
      'Defendants move to compel Plaintiff to execute HIPAA authorizations. Plaintiff claims ongoing shoulder injuries from the takedown but refuses to authorize release of his treatment records.',
      'Defendants conferred in good faith as required by the local rules before filing this motion.',
    ],
  }),
  doc('m-harlan', {
    id: 'harlan-strategy', title: 'Strategy Memo – Settlement Authority Recommendation', type: 'Research Memo',
    author: 'Dana Whitfield', date: '2026-11-30', privateTo: 'partner',
    paragraphs: [
      'Privileged and confidential. This memo recommends settlement authority to request from the Risk Pool if the qualified immunity motion is denied.',
      'Exposure analysis assumes the excessive force claim survives and the case proceeds to mediation in the first quarter.',
    ],
  }),
  // Vance: an older QI MSJ in a false arrest case
  doc('m-vance', {
    id: 'vance-msj', title: 'Motion for Summary Judgment – Qualified Immunity and Arguable Probable Cause', type: 'Motion for Summary Judgment',
    author: 'Robert Okoye', date: '2025-06-03',
    paragraphs: [
      'The officers had at least arguable probable cause to arrest Plaintiff, which entitles them to qualified immunity on the §1983 false arrest claim.',
      'Even if probable cause were lacking, the law was not clearly established that the officers’ reliance on a witness identification was unreasonable.',
    ],
  }),
  doc('m-vance', {
    id: 'vance-memo', title: 'Research Memo: Clearly Established Law for Warrantless Arrests', type: 'Research Memo',
    author: 'Marcus Lee', date: '2025-04-10',
    paragraphs: [
      'This memo surveys circuit precedent on when the law is “clearly established” for warrantless arrests based on witness identifications, for use in the qualified immunity motion.',
      'Courts require a materially similar prior decision; general statements of the probable cause standard are not enough.',
    ],
  }),
  // Okafor: motion to compel (2025), motion to dismiss, and the "just saved" brief
  doc('m-okafor', {
    id: 'okafor-mtc', title: 'Motion to Compel Plaintiff’s Jail Medical Records Authorization', type: 'Motion to Compel',
    author: 'Jordan Ellis', date: '2025-09-22',
    paragraphs: [
      'The City moves to compel Plaintiff to authorize release of his pre-incarceration medical records, which bear directly on his deliberate indifference claim and alleged damages.',
      'Plaintiff’s objections that the request is overbroad fail because the request is limited to the five years before booking.',
    ],
  }),
  doc('m-okafor', {
    id: 'okafor-mtd', title: 'Motion to Dismiss Monell Claims', type: 'Motion to Dismiss',
    author: 'Elaine Marsh', date: '2026-03-09',
    paragraphs: [
      'Plaintiff’s Monell claim fails because the complaint identifies no official policy or widespread custom of deliberate indifference to detainees’ medical needs.',
      'A single incident cannot establish a municipal custom.',
    ],
  }),
  doc('m-okafor', {
    id: 'okafor-brief-new', title: 'Defendants’ Response Brief Opposing Plaintiff’s Motion for Sanctions', type: 'Response Brief',
    author: 'Marcus Lee', date: SIM_TODAY, justSaved: true,
    paragraphs: [
      'Plaintiff’s motion for sanctions should be denied. Defendants preserved all jail video under a litigation hold issued the day after the incident, and no spoliation occurred.',
      'Just saved to the DMS. It becomes searchable once indexing finishes.',
    ],
  }),
  // Brightwater: coverage opinion (semantic: “untimely tender”), budget email and attachment
  doc('m-brightwater', {
    id: 'brightwater-opinion', title: 'Coverage Opinion: Untimely Tender and Prejudice Under the Brightwater Policy', type: 'Coverage Opinion',
    author: 'Dana Whitfield', date: '2026-05-19',
    paragraphs: [
      'You asked whether Harborline may deny coverage because Brightwater Dental Group waited eleven months after service of the malpractice suit to tender the claim.',
      'The policy’s notice condition requires notice “as soon as practicable.” An untimely tender alone does not void coverage; the insurer must also show it was prejudiced by the delay, for example by losing the chance to investigate or to participate in early settlement.',
      'We conclude Harborline has a strong position on prejudice because a default was entered before the tender, and we recommend reserving rights while the declaratory judgment action proceeds.',
    ],
  }),
  doc('m-brightwater', {
    id: 'brightwater-budget-email', kind: 'email', title: 'RE: Brightwater – Litigation Budget Approved', type: 'Email',
    author: 'Karen Doyle (Harborline Mutual)', date: '2026-08-04',
    paragraphs: [
      'Dana, I’ve reviewed the revised litigation budget and approved it at $48,500 through dispositive motions. Please keep research time within the guidelines and flag anything over budget before it is incurred.',
      'Karen Doyle, Senior Claims Professional, Harborline Mutual',
    ],
  }),
  doc('m-brightwater', {
    id: 'brightwater-budget-attachment', kind: 'attachment', title: 'Brightwater Litigation Budget (email attachment)', type: 'Budget',
    author: 'Tom Becker', date: '2026-08-01',
    paragraphs: ['Phase budget by UTBMS task code: L110 Fact Investigation, L120 Analysis/Strategy, L210 Pleadings, L310 Written Discovery, L240 Dispositive Motions. Total $48,500.'],
  }),
  doc('m-castellan', {
    id: 'castellan-opinion', title: 'Coverage Opinion: Additional Insured Status for Castellan Roofing', type: 'Coverage Opinion',
    author: 'Tom Becker', date: '2025-08-12',
    paragraphs: [
      'The general contractor tendered the construction defect suit to Harborline as a putative additional insured under Castellan Roofing’s policy.',
      'The additional insured endorsement is limited to liability arising out of Castellan’s ongoing operations, so completed-operations claims fall outside it.',
    ],
  }),
  // Dunmore: plaintiff's expert Dr. Alan Whitcomb
  doc('m-dunmore', {
    id: 'whitcomb-outline', title: 'Deposition Outline – Dr. Alan Whitcomb, P.E. (Plaintiff’s Engineering Expert)', type: 'Deposition Outline',
    author: 'Marcus Lee', date: '2026-04-02',
    paragraphs: [
      'Goals: lock in Dr. Whitcomb’s opinions on the retaining wall design, establish what he did not review, and lay the foundation for a Daubert challenge.',
      'Topics: qualifications and prior testimony; site visit timing; the contractor’s deviations from the plans; soil boring data he ignored; billing and compensation.',
    ],
  }),
  doc('m-dunmore', {
    id: 'whitcomb-report', title: 'Plaintiff’s Expert Report of Dr. Alan Whitcomb, P.E.', type: 'Expert Report',
    author: 'Robert Okoye', date: '2026-02-11',
    paragraphs: [
      'Dr. Whitcomb opines that the retaining wall design failed to account for hydrostatic pressure and fell below the standard of care for licensed architects.',
      'Received from opposing counsel with Plaintiff’s expert disclosures.',
    ],
  }),
  doc('m-dunmore', {
    id: 'whitcomb-email', kind: 'email', title: 'Scheduling Dr. Whitcomb’s deposition', type: 'Email',
    author: 'Marcus Lee', date: '2026-03-18',
    paragraphs: ['Opposing counsel offered April 14 or 16 for Dr. Whitcomb’s deposition. I’ll circulate the outline by the end of next week.'],
  }),
  // Motions to compel in other years (for the "motions to compel from 2024 / 2025" tasks)
  doc('m-morales', {
    id: 'morales-mtc', title: 'Motion to Compel Production of Plaintiff’s Text Messages', type: 'Motion to Compel',
    author: 'Sofia Alvarez', date: '2025-02-18',
    paragraphs: [
      'Sunbelt moves to compel production of text messages between Plaintiff and coworkers about the internal complaint, which are central to the retaliation claim and the timeline of events.',
      'Plaintiff produced only screenshots and refused to produce the native messages.',
    ],
  }),
  doc('m-patterson', {
    id: 'patterson-mtc', title: 'Motion to Compel Production of Engagement Files', type: 'Motion to Compel',
    author: 'Tom Becker', date: '2024-07-09',
    paragraphs: [
      'Defendants move to compel Plaintiff to produce the complete engagement files and correspondence with successor accountants, which bear on causation and the statute of limitations defense.',
    ],
  }),
  // Chen: mediation statement final + duplicate copy + redline draft
  doc('m-chen', {
    id: 'chen-mediation', title: 'Mediation Statement – Chen v. Northgate Senior Living', type: 'Mediation Statement',
    author: 'Elaine Marsh', date: '2026-07-22', dupGroup: 'chen-mediation',
    paragraphs: [
      'Northgate engaged in the interactive process for months, offered two reasonable accommodations, and documented each meeting. Plaintiff declined both.',
      'Northgate is prepared to discuss a resolution that reflects the strength of its defense on the failure-to-accommodate claim.',
    ],
  }),
  doc('m-chen', {
    id: 'chen-mediation-copy', title: 'Mediation Statement – Chen v. Northgate (sent to mediator)', type: 'Mediation Statement',
    author: 'Priya Shah', date: '2026-07-23', dupGroup: 'chen-mediation',
    paragraphs: ['Northgate engaged in the interactive process for months, offered two reasonable accommodations, and documented each meeting. Copy as sent to the mediator.'],
  }),
  doc('m-chen', {
    id: 'chen-mediation-draft', title: 'Mediation Statement – Chen (draft with client comments)', type: 'Mediation Statement',
    author: 'Jordan Ellis', date: '2026-07-20', redline: true,
    paragraphs: ['[Tracked changes] Northgate engaged in the interactive process… [Client comment: add the March accommodation offer.]'],
  }),
  // Contracts for the AI-Predicted Class filter
  doc('m-reyes', {
    id: 'reyes-settlement', title: 'Settlement Agreement and Release – Reyes v. FreshWay Markets', type: 'Contract', aiClass: 'Settlement Agreement',
    author: 'Sofia Alvarez', date: '2025-10-28',
    paragraphs: [
      'In exchange for payment of the settlement sum, Plaintiff releases FreshWay Markets and its insurer from all claims arising from the slip-and-fall incident in the produce aisle.',
      'The parties agree to a confidentiality clause, no admission of liability, and dismissal with prejudice within ten days of payment.',
    ],
  }),
  doc('m-simmons', {
    id: 'simmons-settlement', title: 'Settlement Agreement – Simmons v. TriCounty Transit Authority', type: 'Contract', aiClass: 'Settlement Agreement',
    author: 'Elaine Marsh', date: '2026-01-15',
    paragraphs: ['Release of all claims arising from the bus collision, subject to the statutory damages cap for public transit authorities.'],
  }),
  doc('m-patterson', {
    id: 'patterson-tolling', title: 'Tolling Agreement – Patterson / Greer & Lowe', type: 'Contract', aiClass: 'Tolling Agreement',
    author: 'Tom Becker', date: '2024-01-12',
    paragraphs: ['The parties agree to toll the statute of limitations on any malpractice claim through June 30 while they explore resolution.'],
  }),
  doc('m-ridgeway', {
    id: 'ridgeway-subcontract', title: 'Subcontract Agreement – Ridgeway Builders and Apex Waterproofing', type: 'Contract', aiClass: 'Subcontract',
    author: 'Robert Okoye', date: '2024-03-15',
    paragraphs: ['Apex Waterproofing agrees to indemnify Ridgeway Builders for claims arising from its waterproofing work and to name Ridgeway as an additional insured.'],
  }),
  // Ridgeway (walled matter)
  doc('m-ridgeway', {
    id: 'ridgeway-mediation', title: 'Mediation Statement – Lakeshore Condominium Ass’n v. Ridgeway Builders', type: 'Mediation Statement',
    author: 'Robert Okoye', date: '2026-09-30',
    paragraphs: [
      'The water intrusion at Lakeshore traces to Apex Waterproofing’s membrane installation, not Ridgeway’s work. The economic loss rule bars the Association’s negligence claims.',
    ],
  }),
  doc('m-reyes', {
    id: 'reyes-icr', title: 'Initial Case Report to Ironleaf Indemnity – Reyes v. FreshWay Markets', type: 'Initial Case Report',
    author: 'Sofia Alvarez', date: '2025-03-04',
    paragraphs: [
      'Summary of the premises liability claim: Plaintiff alleges she slipped on spilled water near the produce misting system. The store’s inspection logs show the area was checked eleven minutes earlier.',
      'Initial liability assessment, budget and recommended discovery plan follow.',
    ],
  }),
];

// ---------- Templated documents, so the library feels like a real DMS ----------
const TEMPLATES: { type: string; title: (m: Matter) => string; text: (m: Matter) => string[]; offsetDays: number; by: 'partner' | 'associate' | 'paralegal'; kind?: 'email' }[] = [
  {
    type: 'Answer',
    title: (m) => `Answer and Affirmative Defenses – ${m.name}`,
    text: (m) => [`Defendant answers the complaint, which asserts ${m.claim}, and denies liability.`, `Affirmative defenses include ${m.defense}.`],
    offsetDays: 0,
    by: 'associate',
  },
  {
    type: 'Initial Case Report',
    title: (m) => `Initial Case Report to ${m.client} – ${m.name}`,
    text: (m) => [`This initial report summarizes ${m.claim}, our early liability assessment, and a proposed litigation budget for ${m.client}.`, `Our primary defense theme is ${m.defense}.`],
    offsetDays: 21,
    by: 'partner',
  },
  {
    type: 'Discovery Requests',
    title: (m) => `Defendant’s First Interrogatories and Requests for Production – ${m.name}`,
    text: (m) => [`Interrogatories and requests for production directed to Plaintiff concerning ${m.claim}, damages, and witnesses.`],
    offsetDays: 60,
    by: 'paralegal',
  },
  {
    type: 'Reporting Letter',
    title: (m) => `Quarterly Status Report to ${m.client} – ${m.name}`,
    text: (m) => [`Status update for the claims professional: discovery is ongoing, depositions are being scheduled, and we continue to develop the defense that ${m.defense}.`, 'Budget to date remains within the approved litigation budget.'],
    offsetDays: 150,
    by: 'associate',
  },
  {
    type: 'Email',
    kind: 'email',
    title: (m) => `${m.name.split(' v. ')[0]} – deposition scheduling`,
    text: (m) => [`Following up on deposition dates in ${m.name}. Please confirm availability for the corporate representative.`],
    offsetDays: 120,
    by: 'paralegal',
  },
];

const START: Record<string, string> = {
  'm-harlan': '2025-10-01', 'm-okafor': '2025-04-14', 'm-vance': '2024-11-05', 'm-brightwater': '2026-01-20',
  'm-castellan': '2025-05-02', 'm-ridgeway': '2024-06-10', 'm-morales': '2024-09-16', 'm-chen': '2025-11-03',
  'm-patterson': '2023-12-04', 'm-dunmore': '2025-08-25', 'm-reyes': '2025-01-27', 'm-simmons': '2025-06-30',
};

function addDays(iso: string, n: number): string {
  const [y, mo, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, mo - 1, d + n));
  return dt.toISOString().slice(0, 10);
}

const PARALEGAL_BY_OFFICE: Record<string, string> = { Atlanta: 'Priya Shah', Dallas: 'Luis Ortega', Charlotte: 'Grace Kim' };

const generated: SimDoc[] = matters.flatMap((m) =>
  TEMPLATES.filter((t) => !(m.id === 'm-reyes' && t.type === 'Initial Case Report')).map((t, i) =>
    doc(m.id, {
      id: `${m.id.slice(2)}-${t.type.toLowerCase().replace(/[^a-z]+/g, '-')}-${i}`,
      title: t.title(m),
      type: t.type,
      kind: t.kind ?? 'document',
      author: t.by === 'partner' ? m.partner : t.by === 'associate' ? m.associate : PARALEGAL_BY_OFFICE[m.office],
      date: addDays(START[m.id], t.offsetDays),
      paragraphs: t.text(m),
    }),
  ),
);

export const simDocs: SimDoc[] = [...keyDocs, ...generated];
export const simDocsById: Record<string, SimDoc> = Object.fromEntries(simDocs.map((d) => [d.id, d]));
