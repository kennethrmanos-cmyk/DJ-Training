import type { Flashcard } from '../types';

export const legalCards: Flashcard[] = [
  { id: 'legal-tripartite', deck: 'legal', term: 'Tripartite relationship', definition: 'The three-way relationship in insurance defense between the insurance carrier, the insured (the defendant) and defense counsel the carrier hires to defend the insured.' },
  { id: 'legal-duty-defend', deck: 'legal', term: 'Duty to defend vs. duty to indemnify', definition: 'The duty to defend means the insurer pays for the defense and is broader (triggered by allegations that could be covered). The duty to indemnify means it pays a covered judgment or settlement.' },
  { id: 'legal-ror', deck: 'legal', term: 'Reservation of rights', definition: 'A letter in which the insurer agrees to defend but reserves the right to deny coverage later.' },
  { id: 'legal-panel-counsel', deck: 'legal', term: 'Panel counsel', definition: 'Law firms approved by an insurer to handle defense assignments for its insureds.' },
  { id: 'legal-sir', deck: 'legal', term: 'SIR (self-insured retention)', definition: 'An amount the insured must pay itself before the policy responds, similar in effect to a deductible.' },
  { id: 'legal-tender', deck: 'legal', term: 'Tender', definition: 'Formally handing a claim or lawsuit to an insurer (or another party) and asking it to defend and/or indemnify.' },
  { id: 'legal-dj-action', deck: 'legal', term: 'Declaratory judgment action', definition: 'A lawsuit asking a court to declare rights, e.g. whether a policy covers a claim. Handled by coverage counsel, not defense counsel.' },
  { id: 'legal-utbms', deck: 'legal', term: 'UTBMS codes', definition: 'Standard task/activity codes on legal bills, e.g. L110 Fact Investigation, L120 Analysis/Strategy, L300 Discovery, A103 Draft/Revise, A104 Review/Analyze.' },
  { id: 'legal-block-billing', deck: 'legal', term: 'Block billing', definition: 'Lumping several tasks into one time entry. Usually banned by carrier billing guidelines; carriers want each task in 0.1-hour increments.' },
  { id: 'legal-ledes', deck: 'legal', term: 'LEDES', definition: 'A standard electronic billing format carriers use to receive and audit legal bills.' },
];
