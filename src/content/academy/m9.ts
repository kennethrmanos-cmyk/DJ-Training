import type { Module } from '../types';
import { S } from './sources';

export const m9: Module = {
  id: 'dj9',
  track: 'academy',
  number: 9,
  title: 'The admin view',
  summary: 'What a DeepJudge platform admin typically does: provisioning through SSO and Entra groups, connectors and index timing, usage analytics, release testing and working with the vendor. Typical setup: confirm with the firm.',
  lessons: [
    {
      id: 'dj9-1',
      title: 'Accounts, groups and sign-in',
      minutes: 7,
      pages: [
        {
          heading: 'Typical setup: SSO through Entra ID',
          blocks: [
            { type: 'confirm', text: 'Everything in this module is a typical enterprise setup, not DeepJudge’s documented admin console. Confirm the real setup with the firm.' },
            { type: 'list', items: [
              'Users sign in with **single sign-on (SSO)** through Microsoft **Entra ID** (formerly Azure AD), usually with MFA and Conditional Access.',
              'DeepJudge is an **enterprise application** in Entra. Access is granted by assigning a **security group** (e.g. “DeepJudge Users”) rather than individual people.',
              'Some firms use **SCIM provisioning** so users are created or disabled automatically when the group changes.',
              'Roles (user vs. admin) are typically assigned in the application or through another group.',
            ] },
          ],
        },
        {
          heading: 'Joiners, movers, leavers',
          blocks: [
            { type: 'pairs', rows: [
              { label: 'Joiner (e.g. lateral partner)', text: 'HR/new-hire ticket → conflicts cleared and walls set first → add to the DeepJudge group → confirm sign-in works → schedule a short training and send the tip sheet.' },
              { label: 'Mover (new practice group or office)', text: 'Update groups so access follows DMS permissions; check walls.' },
              { label: 'Leaver', text: 'Removed through the firm’s offboarding: disable the account / remove from the group. Never delete their work product.' },
            ] },
            { type: 'example', title: 'Ticket: new partner gets “access denied” at sign-in', text: 'Check: is the user in the DeepJudge group in Entra (and synced)? Do they have a license? Are they signing in with the firm account, not a personal one? Fix the assignment, have them try a private window, and confirm it works.' },
          ],
        },
      ],
      sources: [S.entra, S.typicalSetup, S.security],
    },
    {
      id: 'dj9-2',
      title: 'Connectors, indexing and usage analytics',
      minutes: 7,
      pages: [
        {
          heading: 'Connectors and sync timing',
          blocks: [
            { type: 'p', text: 'DeepJudge connects to knowledge sources where they live. Its ecosystem page lists **iManage**, **NetDocuments**, **SharePoint Online**, **OneDrive**, **Exchange**, **Teams**, **Google Drive**, network file shares, SQL databases, Snowflake and more. Files aren’t migrated.' },
            { type: 'list', items: [
              'New DMS documents usually take **a few minutes, up to about an hour** to sync and be indexed.',
              'Files saved only on a laptop are **never** searchable.',
              'The firm controls what is crawled and indexed. Adding a new source is a project with IT, KM and the vendor, not a quick toggle.',
            ] },
            { type: 'example', title: 'Ticket: “Nothing from last week is in DeepJudge”', text: 'That isn’t normal indexing delay. Check scope (one library? everyone?), confirm with a test document, and escalate to IT/vendor as a possible connector or sync problem.' },
          ],
        },
        {
          heading: 'Usage analytics and adoption reporting',
          blocks: [
            { type: 'p', text: 'DeepJudge offers detailed, configurable audit logs for monitoring usage. Useful adoption metrics to track (and to name in an interview):' },
            { type: 'list', items: [
              '**Active users** weekly/monthly, by office and practice group, against licensed users.',
              '**Searches per active user** and repeat usage (are people coming back?).',
              '**Zero-result searches** and quick re-searches: signs of filter confusion or training gaps.',
              '**Workflow / Assistant / CoCounsel usage** compared with search only.',
              '**Tickets by category** (filters, sign-in, permissions, indexing) to target tip sheets and training.',
              '**Training attendance** next to usage before and after.',
            ] },
            { type: 'tip', text: 'Metrics are for spotting who needs help, not for shaming. Pair a low-usage group with a champion and a 15-minute practice-group demo.' },
          ],
        },
      ],
      sources: [S.ecosystem, S.security, S.guide, S.typicalSetup],
    },
    {
      id: 'dj9-3',
      title: 'Release testing and working with the vendor',
      minutes: 6,
      pages: [
        {
          heading: 'Testing a new release before users see it',
          blocks: [
            { type: 'list', ordered: true, items: [
              'Read the release notes and list what changes for users (new buttons, renamed features, changed defaults).',
              'In a test environment or with a pilot group, run a **regression checklist**: sign-in, a few standard searches, filters and pre-sets, permissions (a walled test user), CoCounsel hand-off, a workflow, the Outlook/iManage plugins.',
              'Check accessibility basics and the browsers the firm supports.',
              'Update tip sheets, FAQs and screenshots before go-live.',
              'Tell users what’s new in two or three lines, with one “try this” example.',
              'Watch tickets and usage for the first week; feed issues back to the vendor.',
            ] },
          ],
        },
        {
          heading: 'Escalating to the vendor well',
          blocks: [
            { type: 'list', items: [
              'Try to reproduce it first, and scope it (one user, one office, everyone?).',
              'Send evidence: user, time with time zone, the exact search or steps, screenshots, browser and version, and a HAR file if requested.',
              'Say the impact plainly (“12 litigation attorneys can’t search; filing deadline today”) and the priority.',
              'Track the vendor ticket number, update users, and close the loop with documentation.',
            ] },
            { type: 'tip', text: 'Coordinate enhancements with Innovation, IT and KM rather than promising features to attorneys directly.' },
          ],
        },
      ],
      sources: [S.typicalSetup, S.guide],
    },
  ],
  quiz: [
    {
      id: 'dj9-q1',
      prompt: 'In a typical setup, how does a new attorney get DeepJudge access?',
      options: [
        'The admin emails them a password',
        'They’re added to the DeepJudge security group in Entra ID (SSO), after conflicts/walls are cleared',
        'They sign up on the DeepJudge website',
        'They borrow a colleague’s login',
      ],
      answer: 1,
      explanation: 'Group-based assignment through SSO, as part of the joiner process. Confirm the real setup with the firm.',
    },
    {
      id: 'dj9-q2',
      prompt: 'A user says a document saved 15 minutes ago isn’t searchable. Best response?',
      options: ['Escalate to the vendor as P1', 'Normal: indexing takes a few minutes up to about an hour; check again shortly', 'Re-index the whole firm', 'It must be corrupted'],
      answer: 1,
      explanation: 'Within the normal sync window. Set expectations and follow up.',
    },
    {
      id: 'dj9-q3',
      prompt: 'Which metric best signals that users are confused by filters?',
      options: ['Number of licenses', 'Zero-result searches and immediate re-searches', 'Office square footage', 'Number of documents indexed'],
      answer: 1,
      explanation: 'Zero-result and repeat searches point to filter or query trouble, so target training there.',
    },
    {
      id: 'dj9-q4',
      prompt: 'What belongs on a release-testing checklist?',
      options: [
        'Only reading the release notes',
        'Sign-in, standard searches, filters, permissions with a walled test user, CoCounsel hand-off, a workflow and the plugins',
        'Nothing; vendors test everything',
        'Asking partners to test in production',
      ],
      answer: 1,
      explanation: 'A short regression run covering the things users rely on, done before users see the release.',
    },
    {
      id: 'dj9-q5',
      prompt: 'What makes a strong vendor escalation?',
      options: [
        '“It’s broken, please fix ASAP”',
        'Reproduced steps, scope, timestamps, screenshots, browser/version, HAR file if asked, and business impact',
        'A phone call with no ticket',
        'Copying every partner on the email',
      ],
      answer: 1,
      explanation: 'Evidence plus impact gets issues fixed faster.',
    },
  ],
  explainBack: {
    prompt: 'The interviewer asks: “How would you test a new DeepJudge release before users see it?” Give your answer.',
    modelAnswer: [
      'Read the release notes and list what changes for users.',
      'Run a short regression checklist in a test environment or with a pilot group: sign-in, standard searches, filters and pre-sets, a walled test user, the CoCounsel hand-off, a workflow and the plugins.',
      'Update tip sheets and FAQs, send users a two-line “what’s new”, then watch tickets and usage for a week and report issues to the vendor with evidence.',
    ],
  },
  recap: [
    'Typical setup: SSO through Entra ID, access by security group, maybe SCIM. Confirm with the firm.',
    'Joiners only after conflicts/walls clear; leavers removed through offboarding.',
    'Connectors index in place; new docs take minutes up to ~1 hour; laptop-only files never appear.',
    'Track active users, searches per user, zero-result searches, workflow use, tickets by category.',
    'Test releases with a regression checklist and update docs before go-live.',
    'Escalate with evidence and impact; coordinate enhancements with Innovation, IT and KM.',
  ],
};
