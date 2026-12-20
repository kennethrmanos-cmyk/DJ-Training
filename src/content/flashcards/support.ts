import type { Flashcard } from '../types';

export const supportCards: Flashcard[] = [
  { id: 'support-incident-request', deck: 'support', term: 'Incident vs. service request', definition: 'An incident is something broken or degraded ("search is down"). A service request is a normal ask ("give the new partner access").' },
  { id: 'support-problem', deck: 'support', term: 'Problem', definition: 'The underlying cause of one or more incidents. Problem management finds and fixes the root cause.' },
  { id: 'support-change', deck: 'support', term: 'Change', definition: 'A planned modification to a system (e.g. a vendor release), tested and communicated before users see it.' },
  { id: 'support-priority', deck: 'support', term: 'Priority = impact × urgency', definition: 'How many people are affected and how fast it must be fixed decide priority, P1 (critical) to P4 (low).', example: 'A whole office down is P1; one user\'s cosmetic glitch is P4.' },
  { id: 'support-sla', deck: 'support', term: 'SLA', definition: 'Service level agreement: committed response and resolution times.', firmNote: 'The Firm posting asks for responding to users within 24 hours.' },
  { id: 'support-tiers', deck: 'support', term: 'Tier 1 / 2 / 3', definition: 'Tier 1 takes first contact and resolves common issues; Tier 2 handles deeper technical work; Tier 3 is engineering or the vendor.' },
  { id: 'support-har', deck: 'support', term: 'HAR file', definition: "A recording of a browser's network traffic that vendors use to diagnose slow or failing web apps." },
  { id: 'support-kb', deck: 'support', term: 'KB article', definition: 'A knowledge-base article documenting a fix or how-to, so the next person (or the user) can solve it faster.' },
  { id: 'support-scope', deck: 'support', term: 'Scope the issue', definition: 'Ask: one user, one office or everyone? Scope tells you whether it\'s a user problem, a local issue or an outage.' },
  { id: 'support-security-incident', deck: 'support', term: 'Seeing a walled-off document', definition: "A security incident (P1): tell the user not to open or forward the content, and escalate immediately per the firm's process." },
];
