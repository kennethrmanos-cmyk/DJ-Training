import type { Flashcard } from '../types';

export const techCards: Flashcard[] = [
  { id: 'tech-imanage', deck: 'tech', term: 'iManage Work', definition: 'A document management system (DMS): matter-centric workspaces, document numbers and versions, profile metadata and security. DeepJudge searches across it.', firmNote: 'iManage is the DMS at Firm.' },
  { id: 'tech-docnum', deck: 'tech', term: 'Document number and version', definition: 'iManage identifies documents by number and version, e.g. 1234567.2 is version 2 of document 1234567.' },
  { id: 'tech-profile', deck: 'tech', term: 'Profile metadata', definition: 'Fields saved with an iManage document: client, matter, author, class and more. DeepJudge filters use this metadata.' },
  { id: 'tech-ethical-wall', deck: 'tech', term: 'Ethical wall', definition: 'A barrier blocking specific people from a matter\'s documents (e.g. because of a conflict). Often enforced by a wall tool such as Intapp Walls; DeepJudge respects the DMS permissions it creates.' },
  { id: 'tech-entra', deck: 'tech', term: 'Entra ID', definition: "Microsoft's identity service (formerly Azure AD): users, security groups, sign-in, MFA and enterprise app assignment." },
  { id: 'tech-sso', deck: 'tech', term: 'Single sign-on (SSO)', definition: 'One firm login opens many apps, using SAML or OIDC. Users assigned to an app in Entra can sign in; others get "access denied".' },
  { id: 'tech-scim', deck: 'tech', term: 'SCIM provisioning', definition: 'A standard for automatically creating, updating and disabling user accounts in an app based on the identity system (e.g. Entra groups).' },
  { id: 'tech-conditional-access', deck: 'tech', term: 'Conditional Access', definition: 'Entra rules that allow or block sign-in based on conditions like device, location or risk, often requiring MFA.' },
  { id: 'tech-cocounsel', deck: 'tech', term: 'CoCounsel Legal', definition: "Thomson Reuters' AI assistant for research, drafting and document analysis. DeepJudge can be integrated into it.", firmNote: 'Firm deployed CoCounsel Legal firmwide in early 2026, with DeepJudge integrated.' },
  { id: 'tech-copilot-vs-dj', deck: 'tech', term: 'Copilot vs. DeepJudge', definition: "Copilot mainly works across Microsoft 365 content (email, Teams, OneDrive, SharePoint). DeepJudge is built to search the DMS, where the firm's work product lives." },
  { id: 'tech-litify', deck: 'tech', term: 'Litify', definition: 'Legal case management built on Salesforce.', firmNote: 'Firm may use a case management system such as Litify. Confirm at Firm.', confirmAtFirm: true },
];
