import type { Module } from '../types';
import { L } from './sources';

export const l2: Module = {
  id: 'lv2',
  track: 'level2',
  area: 'tech',
  number: 2,
  title: 'The tech stack: iManage, Microsoft 365 and AI literacy',
  summary: 'The systems DeepJudge sits on: iManage Work, Microsoft 365 and Entra ID sign-in, plus plain-English AI literacy and when to use Copilot, CoCounsel Legal or DeepJudge. The DeepJudge deep dive is in the Academy.',
  lessons: [
    {
      id: 'lv2-1',
      title: 'iManage Work 101',
      minutes: 8,
      pages: [
        {
          heading: 'How iManage organizes documents',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'Library (database)', text: 'A top-level store of documents. Large firms may have more than one.' },
              { label: 'Workspace', text: 'Usually **one per client-matter**, with folders inside (Correspondence, Pleadings, Discovery, Research…).' },
              { label: 'Document number and version', text: 'Every document has a number and a version, e.g. **1234567.2** is version 2 of document 1234567.' },
              { label: 'Profile', text: 'Metadata saved with each document: client, matter, author, document class/type, description, dates. DeepJudge shows DMS metadata on results.' },
              { label: 'Check-in / check-out', text: 'Checking out locks a document for editing; checking in saves it back (often as a new version).' },
              { label: 'Filing email', text: 'Users file emails from Outlook into the matter workspace, which makes them DMS documents (and searchable).' },
            ] },
          ],
        },
        {
          heading: 'Security: who can see what',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'Public', text: 'Default security that lets everyone with library access open it (subject to access rights).' },
              { label: 'Private', text: 'Only the author/owner and people or groups explicitly granted access can see it.' },
              { label: 'View', text: 'Everyone can view; only specific people or groups can edit.' },
            ] },
            { type: 'p', text: 'Access rights on a document or workspace: **Read Only**, **Read/Write**, **Full Access**, **No Access**. Rights are usually granted to **groups** (a practice group, a matter team) rather than one person at a time.' },
            { type: 'p', text: '**Ethical walls** sit on top, often managed by a wall tool such as **Intapp Walls** or **iManage Security Policy Manager**, and they block specific people from specific matters.' },
            { type: 'tip', text: 'DeepJudge keeps iManage’s native permissions and walls. So “why can’t I find it?” is often an iManage question: is it filed, is it Private to someone else, is the user on the matter?' },
          ],
        },
      ],
      sources: [L.imanage, L.imanageDocs, L.security, L.guide],
    },
    {
      id: 'lv2-2',
      title: 'Microsoft 365 and identity',
      minutes: 8,
      pages: [
        {
          heading: 'Entra ID and single sign-on',
          blocks: [
            { type: 'list', items: [
              '**Entra ID** (formerly Azure AD) is Microsoft’s identity service: user accounts, **security groups** and sign-in.',
              '**Single sign-on (SSO)**: users sign in to apps like DeepJudge with their firm account through **SAML** or **OpenID Connect (OIDC)**.',
              '**MFA** adds a second factor (Authenticator app, text). **Conditional Access** policies decide when sign-in is allowed (device, location, risk).',
              'Each SaaS app is an **enterprise application** in Entra. With “assignment required,” only assigned users or groups can sign in, so “access denied” often means **not in the group**.',
              '**SCIM provisioning** creates, updates and disables app accounts automatically based on group membership.',
            ] },
          ],
        },
        {
          heading: 'The rest of Microsoft 365',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'Outlook add-ins', text: 'Admins can deploy add-ins to users or groups centrally from the Microsoft 365 admin center. A “missing” add-in can be a deployment, Outlook version or cache issue.' },
              { label: 'Teams', text: 'Chat, meetings and channels. Users may send support requests this way.' },
              { label: 'SharePoint / OneDrive', text: 'Intranet sites and files. DeepJudge can connect to SharePoint Online and OneDrive if the firm enables those sources (confirm with the firm).' },
            ] },
            { type: 'example', title: 'Ticket: new partner gets “access denied”', text: 'Check the DeepJudge group in Entra, license assignment, whether they’re using the firm account, and Conditional Access. Fix the assignment, then have them try a private browser window.' },
          ],
        },
      ],
      sources: [L.entra, L.saml, L.conditionalAccess, L.scim, L.addins, L.typicalSetup],
    },
    {
      id: 'lv2-3',
      title: 'AI literacy in plain English',
      minutes: 7,
      pages: [
        {
          heading: 'Search vs. generation',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'Keyword / Boolean search', text: 'Finds exact words and logic (AND, OR, NOT). Precise, but misses documents that say the same thing in other words.' },
              { label: 'Semantic search', text: 'Finds meaning and concepts, so “dog bite” can match “canine attack.” DeepJudge reads the whole document, not just titles.' },
              { label: 'Large language model (LLM)', text: 'Generates text by predicting likely words. Fluent, but it can be confidently wrong.' },
              { label: 'RAG (retrieval-augmented generation)', text: 'Search first, then the LLM answers from the retrieved documents and cites them. That’s how DeepJudge workflows work.' },
            ] },
          ],
        },
        {
          heading: 'Hallucinations and the firm AI policy',
          blocks: [
            { type: 'list', items: [
              'A **hallucination** is an AI output that sounds right but isn’t supported, like a case citation that isn’t in the source.',
              'Citing sources is the safety net: **always check the answer against the source documents**.',
              'Client data goes only into **firm-approved tools**, never public AI tools like a personal ChatGPT account (Rule 1.6 confidentiality).',
            ] },
            { type: 'tip', text: 'One-line version for attorneys: “AI finds and drafts; you verify and sign.”' },
          ],
        },
      ],
      sources: [L.hallucinations, L.product, L.aba],
    },
    {
      id: 'lv2-4',
      title: 'Copilot, CoCounsel Legal, DeepJudge and Litify',
      minutes: 7,
      pages: [
        {
          heading: 'Which tool when',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'Microsoft Copilot', text: 'Works across your Microsoft 365 content: email, Teams chats and meetings, Word, Excel, PowerPoint. “Summarize this thread,” “draft a reply,” “recap this meeting.”' },
              { label: 'CoCounsel Legal', text: 'Thomson Reuters’ legal AI assistant for research, drafting and document analysis, with Westlaw content.' },
              { label: 'DeepJudge', text: 'Searches the firm’s own work product where it lives (the DMS and other connected sources), with permissions respected. “Find our best prior work on X.” It can also feed documents into CoCounsel.' },
            ] },
            { type: 'example', title: 'Quick test', text: '“What did the client say in yesterday’s email?” → Copilot. “What’s the law on X in Georgia?” → CoCounsel. “Have we briefed X before, and what did we argue?” → DeepJudge (then CoCounsel to analyze it).' },
          ],
        },
        {
          heading: 'At Firm',
          firm: true,
          blocks: [
            { type: 'p', text: 'Per the Thomson Reuters case study, Firm deployed CoCounsel Legal firmwide in early 2026 with DeepJudge integrated, and you were told the firm uses Copilot heavily. Firm’s Litify job postings suggest it uses Litify for case management.' },
            { type: 'confirm', text: 'Confirm at Firm: which tool the firm recommends for which task, and whether Litify is in use.' },
          ],
        },
        {
          heading: 'Litify basics',
          blocks: [
            { type: 'p', text: '**Litify** is legal case and practice management built on **Salesforce**: matters, intake, tasks, documents and reporting. If a firm uses it, matter data may live there while documents live in the DMS.' },
            { type: 'confirm', text: 'Confirm with the firm whether Litify is used and how it connects to the DMS. Typical setup only.' },
            { type: 'tip', text: 'Salesforce admin experience (objects, fields, page layouts, users and profiles) transfers directly to Litify.' },
          ],
        },
      ],
      sources: [L.copilot, L.trPartnership, L.litify, L.firmCase],
    },
  ],
  quiz: [
    { id: 'lv2-q1', prompt: 'What does the document number 1234567.3 mean in iManage?', options: ['Matter 1234567, folder 3', 'Version 3 of document 1234567', 'Document 3 in workspace 1234567', 'Library 3'], answer: 1, explanation: 'iManage numbers each document and appends the version after the dot.' },
    { id: 'lv2-q2', prompt: 'A document’s default security is Private. Who can see it?', options: ['Everyone in the library', 'Only the author/owner and people or groups explicitly granted access', 'Everyone, read-only', 'Only IT'], answer: 1, explanation: 'Private means only the owner and explicit grants. Public lets everyone with library access in; View lets everyone read.' },
    { id: 'lv2-q3', prompt: 'A new user gets “access denied” signing in to an SSO app that has “assignment required” turned on. Most likely cause?', options: ['Their browser is too new', 'They aren’t assigned (directly or through a group) to the enterprise app', 'DeepJudge is down for everyone', 'Their documents aren’t indexed yet'], answer: 1, explanation: 'With assignment required, only assigned users or groups can sign in. Check the group membership and license.' },
    { id: 'lv2-q4', prompt: 'What does SCIM provisioning do?', options: ['Encrypts documents', 'Automatically creates, updates and disables app accounts from the identity system', 'Scans for malware', 'Indexes the DMS'], answer: 1, explanation: 'SCIM keeps app accounts in step with Entra users and groups.' },
    { id: 'lv2-q5', prompt: 'What is retrieval-augmented generation (RAG)?', options: ['Training a model on all firm data', 'Searching for relevant documents first, then having the LLM answer from them with citations', 'A Boolean operator', 'A billing code'], answer: 1, explanation: 'RAG grounds the answer in retrieved sources, which is why you can (and must) check the citations.' },
    { id: 'lv2-q6', prompt: 'An attorney wants a summary of a long email thread with opposing counsel. Best first tool?', options: ['DeepJudge', 'Copilot in Outlook', 'A public chatbot', 'Litify'], answer: 1, explanation: 'Copilot works across the user’s Microsoft 365 content like Outlook threads. DeepJudge is for finding firm work product across the DMS.' },
    { id: 'lv2-q7', prompt: 'Which statement about semantic search is right?', options: ['It only matches exact words', 'It matches meaning, so different wording for the same concept can still be found', 'It ignores document content', 'It requires Boolean operators'], answer: 1, explanation: 'Semantic search finds concepts, not just exact words.' },
    { id: 'lv2-q8', prompt: 'Litify is built on which platform?', options: ['Microsoft SharePoint', 'Salesforce', 'iManage', 'ServiceNow'], answer: 1, explanation: 'Litify runs on Salesforce, so Salesforce admin skills transfer.' },
  ],
  explainBack: {
    prompt: 'A partner asks, “Why do I need DeepJudge if I already have Copilot and CoCounsel?” Answer in three or four plain-English sentences.',
    modelAnswer: [
      'Copilot is great for your own Microsoft 365 content: email, Teams, Word.',
      'CoCounsel is for legal research and drafting with Westlaw behind it.',
      'DeepJudge searches the firm’s own work product in the DMS, the briefs, outlines and reports your colleagues already wrote, and only shows what you’re allowed to see.',
      'Use DeepJudge to find our best prior work, then CoCounsel or a workflow to analyze it. And always check the sources.',
    ],
  },
  recap: [
    '**iManage:** libraries → matter workspaces → folders; numbers and versions (1234567.2); profiles; check-in/out; filed email.',
    '**Security:** Public / Private / View defaults; Read Only, Read/Write, Full Access, No Access; groups; walls via a wall tool.',
    '**Entra ID:** SSO (SAML/OIDC), MFA, Conditional Access, enterprise apps with group assignment, SCIM provisioning.',
    '**M365:** admin-deployed Outlook add-ins, Teams, SharePoint/OneDrive.',
    '**AI literacy:** keyword vs. semantic, LLMs, RAG, hallucinations; verify against the sources; approved tools only.',
    '**Which tool:** Copilot = your M365 content; CoCounsel = legal research and drafting; DeepJudge = the firm’s own work product.',
    '**Litify** = case management on Salesforce (confirm with the firm).',
  ],
};
