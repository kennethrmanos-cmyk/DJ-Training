import type { RolePlay } from './types';

// Branching role plays. The interviewer plays the character; you pick (or
// type, then pick the closest) response. Each node has exactly one 10-point
// answer. A weak answer can send the conversation down a harder branch.
// All names are fictional.

export const rolePlays: RolePlay[] = [
  {
    id: 'rp-saved-yesterday',
    title: '“DeepJudge can’t find the brief I saved yesterday”',
    character: 'attorney',
    persona: 'A litigation partner with a hearing tomorrow morning',
    setup: 'The partner calls the help desk, clearly irritated. They saved a brief to iManage yesterday afternoon and DeepJudge won’t find it.',
    deepjudge: true,
    ticketId: 'saved-yesterday',
    start: 'a',
    nodes: [
      {
        id: 'a',
        mood: 'frustrated',
        line: 'I saved the brief yesterday and your search tool can’t find it. I have a hearing in the morning. This is exactly why I don’t trust these AI tools.',
        choices: [
          ['That’s stressful with a hearing tomorrow. Let’s find it right now. Can you tell me the document name or number, and what you typed in the search?', 10, 'Acknowledge, then get specifics fast. You’re taking ownership without arguing about AI.', 'b'],
          ['DeepJudge is actually very reliable. It’s probably how you searched.', 0, 'Defending the tool (and implying user error) escalates a frustrated partner.', 'angry'],
          ['I’ll open a ticket and the vendor will get back to you within 24 hours.', 3, 'Too slow and too passive for a deadline. Tier 1 can check this in minutes.', 'angry'],
        ],
      },
      {
        id: 'angry',
        mood: 'angry',
        line: 'I don’t have time for this. Either it works or it doesn’t.',
        choices: [
          ['You’re right, you shouldn’t have to fight with it the night before a hearing. Give me two minutes: what’s the document called?', 10, 'Recovering with empathy and a concrete, short ask brings the temperature down.', 'b'],
          ['I understand. Please submit the request through the portal.', 0, 'Process-speak to an angry partner on a deadline loses them.', null],
        ],
      },
      {
        id: 'b',
        mood: 'busy',
        line: 'It’s the summary judgment brief on the Ridgeway matter. I searched “Ridgeway summary judgment brief.”',
        choices: [
          ['Let me check iManage first: is it filed in the Ridgeway workspace, and what time was it saved? If it went in late yesterday, indexing can take up to about an hour, and I’ll also check its security and your search filters.', 10, 'Right order: confirm it exists in the DMS, its profile/security, then index lag and filters.', 'c'],
          ['Try searching again in a few hours.', 2, 'No diagnosis and no help before the hearing.', null],
          ['Let me reset your password.', 0, 'Unrelated to the symptom.', null],
        ],
      },
      {
        id: 'c',
        mood: 'calmer',
        line: 'Fine. My assistant saved it, I think. Does that matter?',
        choices: [
          ['It might: if it was saved as Private to your assistant, you won’t see it in search until access is shared. That’s iManage security working as designed. I can ask your assistant to share it with you, and I’ll send you the iManage link in the meantime so you have it tonight.', 10, 'Explains permission-aware search kindly and gets the partner the document now.', null],
          ['Then it’s your assistant’s problem.', 0, 'Never hand the problem back to the user.', null],
          ['No, that doesn’t matter.', 3, 'It often does: Private security is a common cause.', null],
        ],
      },
    ],
    debrief: [
      'Acknowledge the deadline first; don’t defend the tool.',
      'Check the DMS: is it filed, where, when, and how is it secured?',
      'Then indexing timing (minutes up to about an hour) and leftover filters.',
      'Explain permission-aware results as “working as designed,” kindly.',
      'Get them the document now (iManage link), fix the root cause after.',
    ],
  },
  {
    id: 'rp-walled',
    title: 'An associate sees a matter they’re walled off from',
    character: 'attorney',
    persona: 'A second-year associate, worried',
    setup: 'An associate messages you on Teams: their DeepJudge results include documents from a matter they were told they’re walled off from.',
    deepjudge: true,
    ticketId: 'walled-results',
    start: 'a',
    nodes: [
      {
        id: 'a',
        mood: 'worried',
        line: 'Um, I think I’m seeing documents from the Hadley matter. I’m supposed to be walled off from it. I opened one before I realized. Should I send you a screenshot?',
        choices: [
          ['Thank you for flagging it right away. Please don’t send screenshots or open anything else. Close the results, and tell me roughly what time you saw it and what you searched. I’m escalating this now as a security incident.', 10, 'Contain (no forwarding or opening), capture facts, escalate immediately as P1.', 'b'],
          ['Yes, send me a screenshot so I can see.', 0, 'That spreads walled content further. Never forward it.', 'oops'],
          ['It’s probably a glitch. Just ignore it.', 0, 'A wall breach is a P1 security incident with ethics implications.', 'oops'],
        ],
      },
      {
        id: 'oops',
        mood: 'worried',
        line: 'Okay… wait, should I really be doing that? I thought walls were a big deal.',
        choices: [
          ['You’re right, scratch that. Don’t send anything or open anything else. Tell me what you searched and when, and I’ll escalate this as a security incident right now.', 10, 'Correct quickly and own the mistake. Then contain and escalate.', 'b'],
          ['It’s fine either way.', 0, 'It isn’t. Walls protect clients and the firm.', null],
        ],
      },
      {
        id: 'b',
        mood: 'worried',
        line: 'About ten minutes ago. I searched “premises liability expert deposition.” Am I in trouble?',
        choices: [
          ['You did exactly the right thing by reporting it. I’m sending this to IT security and the General Counsel’s office per our process, and to the vendor. They may contact you; please don’t discuss the contents with anyone. I’ll update you when it’s resolved.', 10, 'Reassure, route to the right owners (security/GC/vendor), set expectations, preserve confidentiality.', null],
          ['I’ll fix the wall myself in iManage.', 3, 'Don’t change security alone mid-incident; escalate so it’s investigated and documented.', null],
          ['Probably. That’s up to the partners.', 0, 'Unkind and unhelpful; they reported it properly.', null],
        ],
      },
    ],
    debrief: [
      'P1 security incident: contain first, no screenshots, no forwarding, no further opening.',
      'Capture facts: who, what was seen, the query, the time.',
      'Escalate immediately per the firm’s process: IT security, General Counsel/Risk, vendor.',
      'Reassure the reporter and keep the details confidential.',
    ],
  },
  {
    id: 'rp-results-junk',
    title: '“The results are junk”',
    character: 'paralegal',
    persona: 'A paralegal in the employment group, confused and a bit fed up',
    setup: 'A paralegal emails that DeepJudge “only returns junk” and asks if they can go back to searching iManage the old way.',
    deepjudge: true,
    ticketId: 'results-junk',
    start: 'a',
    nodes: [
      {
        id: 'a',
        mood: 'confused',
        line: 'I typed “can you please find me all of the retaliation cases where we won summary judgment” and got pages of random stuff. Is it broken?',
        choices: [
          ['It isn’t broken. DeepJudge works more like Google than a chatbot. Try just the key ideas: retaliation summary judgment granted. Then add a document-type filter for motions or orders. Want to try it together on screen share?', 10, 'Query coaching: keywords, not chat phrasing, plus filters, and offer to do it with them.', 'b'],
          ['You need to use Boolean operators for that.', 4, 'Boolean can help, but the first fix is keyword-style queries and filters. And stray AND/OR flips Boolean Mode.', 'b'],
          ['Yes, you can go back to iManage search.', 0, 'Giving up loses a user and misses a 2-minute coaching win.', null],
        ],
      },
      {
        id: 'b',
        mood: 'calmer',
        line: 'Okay, that’s better. But I only want our employment matters from the last two years.',
        choices: [
          ['Add a date filter for the last two years, and filter by practice group or matter if those fields show on your results. Click a metadata value on a result to filter by it. I’ll send you our one-page tip sheet too.', 10, 'Date and metadata filters, the click-to-filter trick, and a tip sheet so it sticks.', null],
          ['Type “last two years” in the query.', 3, 'Filters are more reliable than date words in the query.', null],
          ['That isn’t possible.', 0, 'It is: date and metadata filters.', null],
        ],
      },
    ],
    debrief: [
      'Keywords and concepts, not “please find me…” (chat-style belongs in Workflows).',
      'Use document-type (AI-Predicted Property), date and metadata filters.',
      'Watch for accidental Boolean Mode from AND/OR/NOT or a parenthesis.',
      'Coach live, then send a tip sheet.',
    ],
  },
  {
    id: 'rp-shared-link',
    title: '“My colleague’s search link shows me different documents”',
    character: 'paralegal',
    persona: 'A paralegal working with a partner on a big case',
    setup: 'A paralegal says the partner sent a DeepJudge search link, but the results don’t match what the partner sees.',
    deepjudge: true,
    ticketId: 'shared-link',
    start: 'a',
    nodes: [
      {
        id: 'a',
        mood: 'confused',
        line: 'The partner sent me a link to her search, but I see fewer documents than she does. Is my account broken?',
        choices: [
          ['Your account’s fine. DeepJudge follows each person’s iManage permissions, so a shared link runs the same search, but everyone sees only what they can open. If you need one of her documents, I can help you request access from the matter team.', 10, 'Explains permission-aware results as designed, in plain English, with a next step.', 'b'],
          ['I’ll give you access to everything she has.', 0, 'Never widen access to match someone else. Least privilege and walls.', null],
          ['That’s a bug. I’ll report it to the vendor.', 2, 'It’s working as designed; a vendor ticket wastes time.', null],
        ],
      },
      {
        id: 'b',
        mood: 'calmer',
        line: 'Oh. But she’s the partner on the case and I’m on the team. Shouldn’t I see it?',
        choices: [
          ['Possibly. Some documents may be Private to her or restricted. If you’re on the matter and need them, she or the matter owner can grant access in iManage, and then they’ll show up in your searches too.', 10, 'Points to the right owner of access decisions without overstepping.', null],
          ['No, paralegals can’t see partner documents.', 0, 'Not true and not your call.', null],
        ],
      },
    ],
    debrief: [
      'Sharing a search = sharing the URL; each person sees only what they can access.',
      'Different results between people is usually permissions working as designed.',
      'Access changes come from the document/matter owner through iManage, not the help desk widening access.',
    ],
  },
  {
    id: 'rp-no-emails',
    title: '“Why don’t emails show up?”',
    character: 'paralegal',
    persona: 'A paralegal preparing for a deposition',
    setup: 'A paralegal is looking for an email thread with an expert that was filed to iManage weeks ago.',
    deepjudge: true,
    ticketId: 'no-emails',
    start: 'a',
    nodes: [
      {
        id: 'a',
        mood: 'confused',
        line: 'I know we filed the expert’s emails to iManage, but DeepJudge only shows Word documents. Are emails not included?',
        choices: [
          ['They’re included, just hidden by default. Look at the tags near the search bar: there’s a pre-set filter excluding emails. Click its “x” and run the search again.', 10, 'Pre-set filters exclude emails, attachments and redlines by default. Remove the one you need.', 'b'],
          ['DeepJudge doesn’t search emails.', 0, 'Filed emails are searchable; pre-sets hide them by default.', null],
          ['Wait an hour for indexing.', 2, 'They were filed weeks ago; indexing isn’t the issue.', null],
        ],
      },
      {
        id: 'b',
        mood: 'satisfied',
        line: 'There they are! Will I have to do that every time?',
        choices: [
          ['Pre-sets are the default, so a fresh search may start with them on again. When you need emails, check for that tag and remove it. I’ll confirm exactly how ours behave and add it to our tip sheet, since you’re probably not the only one asking.', 10, 'An honest expectation (you confirm what you’re unsure of), plus a documentation fix for everyone.', null],
          ['No, it’s fixed forever now.', 2, 'Don’t promise what you haven’t confirmed.', null],
        ],
      },
    ],
    debrief: [
      'Pre-set filters exclude emails, attachments and redlines by default.',
      'Remove a pre-set with its “x”.',
      'Turn repeat questions into tip-sheet or KB updates.',
    ],
  },
  {
    id: 'rp-chatgpt',
    title: '“Can I just paste these medical records into ChatGPT?”',
    character: 'attorney',
    persona: 'A busy associate with 600 pages of medical records',
    setup: 'An associate calls: they want to summarize a client’s medical records fast and plan to use ChatGPT on their phone.',
    deepjudge: true,
    ticketId: 'chatgpt-records',
    start: 'a',
    nodes: [
      {
        id: 'a',
        mood: 'busy',
        line: 'I’ve got 600 pages of medical records and a report due Friday. ChatGPT can summarize this in a minute. That’s fine, right?',
        choices: [
          ['I get it, that’s a lot of pages. But client records can only go into firm-approved tools, not public ones like a personal ChatGPT account. The good news: the firm’s approved tools can help, like a summary workflow in DeepJudge or CoCounsel. Want me to walk you through it?', 10, 'Firm AI policy and confidentiality (Rule 1.6), plus an approved alternative so they still hit the deadline.', 'b'],
          ['Sure, just remove the names first.', 0, 'De-identifying by hand isn’t reliable or approved. Approved tools only.', null],
          ['No. That’s against policy.', 5, 'Correct, but a bare “no” sends people to workarounds. Offer the approved path.', 'b'],
        ],
      },
      {
        id: 'b',
        mood: 'skeptical',
        line: 'Fine. But can I trust the summary?',
        choices: [
          ['Use it as a first draft: the summary cites the source pages, so check key facts like dates, diagnoses and bills against the records before anything goes to the carrier.', 10, 'AI drafts, attorneys verify against cited sources.', null],
          ['Yes, it’s always accurate.', 0, 'AI can hallucinate. Always verify.', null],
        ],
      },
    ],
    debrief: [
      'Client data goes into firm-approved tools only (confidentiality, Rule 1.6).',
      'Don’t just say no: offer the approved tool and help them use it.',
      'AI output is a first draft; verify against the cited sources.',
    ],
  },
  {
    id: 'rp-office-down',
    title: 'The whole office says DeepJudge is down',
    character: 'manager',
    persona: 'An office managing partner',
    setup: 'At 9:10 AM the managing partner of one office calls: “Nobody here can use DeepJudge.” Several tickets are coming in at once.',
    deepjudge: true,
    ticketId: 'office-down',
    start: 'a',
    nodes: [
      {
        id: 'a',
        mood: 'frustrated',
        line: 'Nobody in my office can get into DeepJudge. We have people waiting. What’s going on?',
        choices: [
          ['Thanks for calling. I’m on it as a top priority. Quick check: is it everyone in your office, and is it a sign-in error or a blank page? I’m also checking whether other offices and the vendor’s status page show a problem.', 10, 'Scope fast (one office vs. everyone), symptom, vendor status. Treat as P1.', 'b'],
          ['Have each person submit a ticket so we can track them.', 2, 'For an outage, one parent incident beats 40 separate tickets.', 'b'],
          ['Have everyone restart their computers.', 0, 'Guessing before scoping wastes everyone’s time.', null],
        ],
      },
      {
        id: 'b',
        mood: 'busy',
        line: 'It’s everyone here, it just spins. I heard another office is fine.',
        choices: [
          ['That points to something local to your office, like the network or a sign-in policy. I’m opening one parent incident, looping in IT for your office’s network, and I’ll send your office an update within 30 minutes even if we’re still working on it. If it turns out to be vendor-side, I’ll open a P1 with them.', 10, 'One parent incident, right team (IT/network), proactive communication with a time.', null],
          ['Then it’s probably fine. Try again later.', 0, 'A whole office is blocked; it’s a P1 incident.', null],
          ['I’ll open a vendor ticket and wait.', 4, 'Vendor may be needed, but office-only points to local network first, and users need updates.', null],
        ],
      },
    ],
    debrief: [
      'Scope first: one user, one office, or everyone? Check vendor status.',
      'One parent incident; link the duplicate tickets.',
      'Route correctly: office-only → network/IT; everyone → vendor P1.',
      'Communicate on a schedule, even when there’s no news.',
    ],
  },
  {
    id: 'rp-cocounsel-signin',
    title: '“CoCounsel keeps asking me to sign in to DeepJudge”',
    character: 'attorney',
    persona: 'A partner trying DeepJudge inside CoCounsel Legal',
    setup: 'A partner is annoyed that every time they attach DeepJudge search results in CoCounsel, they get a sign-in prompt.',
    deepjudge: true,
    ticketId: 'cocounsel-signin',
    start: 'a',
    nodes: [
      {
        id: 'a',
        mood: 'frustrated',
        line: 'Every time I choose DeepJudge in CoCounsel, it makes me sign in again. Five times today. Why?',
        choices: [
          ['That’s annoying. The first sign-in is expected, since CoCounsel connects to DeepJudge with your firm account, but it shouldn’t keep asking. Which browser are you using, and do you see the same thing in a private window? I’ll capture the times and escalate if it keeps happening.', 10, 'Explains the expected prompt, gathers browser/session evidence, escalates repeat cases.', 'b'],
          ['That’s just how it works. Sign in each time.', 2, 'Repeated prompts aren’t normal; investigate.', null],
          ['Stop using CoCounsel.', 0, 'Not a fix and undermines adoption.', null],
        ],
      },
      {
        id: 'b',
        mood: 'busy',
        line: 'Chrome. I haven’t tried a private window. Can you just fix it?',
        choices: [
          ['Let’s try a private window now. If it works there, it’s likely browser cookies or session settings, and I can walk you through clearing them. If not, I’ll send the times and screenshots to IT and the vendor today and update you.', 10, 'Isolate (browser vs. account), then route with evidence and follow up.', null],
          ['I’ll reinstall Chrome remotely.', 3, 'Heavy-handed before isolating.', null],
        ],
      },
    ],
    debrief: [
      'One DeepJudge sign-in inside CoCounsel is expected; repeated prompts aren’t.',
      'Isolate: private window, other browser, cookies and session settings.',
      'Escalate repeat cases with timestamps and screenshots to IT and the vendor.',
    ],
  },
  {
    id: 'rp-skeptical-leader',
    title: 'The skeptical practice-group leader',
    character: 'manager',
    persona: 'A practice-group leader with 30 years of experience',
    setup: 'You’ve asked for 15 minutes with a practice-group leader whose group barely uses DeepJudge.',
    deepjudge: true,
    start: 'a',
    nodes: [
      {
        id: 'a',
        mood: 'skeptical',
        line: 'My people are busy billing. We’ve done fine for years without AI search. Why should they spend time on this?',
        choices: [
          ['Fair question, and I won’t ask for much time. What’s something your group looks for over and over, like prior briefs on a defense, expert depositions or reporting letters? Let me show you finding one in two minutes on your own matters.', 10, 'Ask about their pain, then show their own work found fast. “What’s in it for me.”', 'b'],
          ['The firm paid for it, so everyone needs to use it.', 0, 'Mandates without value build resentment.', 'harder'],
          ['Let me send you a 40-page user guide.', 2, 'Too much, too generic for a busy leader.', 'harder'],
        ],
      },
      {
        id: 'harder',
        mood: 'skeptical',
        line: 'That’s exactly the kind of thing I don’t have time for.',
        choices: [
          ['Understood. Then just give me one real example of something your team hunted for recently, and I’ll come back with it found in DeepJudge. Two minutes of your time.', 10, 'Shrink the ask and make it about their work.', 'b'],
          ['Okay, never mind.', 0, 'Giving up loses the group.', null],
        ],
      },
      {
        id: 'b',
        mood: 'calmer',
        line: 'All right, that was quick. But I worry about associates trusting AI blindly.',
        choices: [
          ['Me too, and that’s part of the training. DeepJudge finds the firm’s own documents and the AI cites its sources, so the rule is: use it to find and draft, then verify. I’d like to do a 30-minute hands-on session with your group, find a champion, and report back on usage in a month.', 10, 'Honest about risk, clear verification habit, and a concrete adoption plan with metrics.', null],
          ['AI is never wrong.', 0, 'False and kills credibility.', null],
          ['That’s their problem.', 0, 'Training is your job.', null],
        ],
      },
    ],
    debrief: [
      'Lead with their pain point and their own matters.',
      'Keep the ask tiny; respect billable time.',
      'Acknowledge AI risk honestly: cited sources, verify before relying.',
      'Close with a concrete plan: short session, champion, measure and report.',
    ],
  },
  {
    id: 'rp-training-request',
    title: 'A partner wants a 1-hour training next week',
    character: 'attorney',
    persona: 'A construction-group partner',
    setup: 'A partner emails: “Can you do an hour of DeepJudge training for my group next week?”',
    deepjudge: true,
    ticketId: 'training-request',
    start: 'a',
    nodes: [
      {
        id: 'a',
        mood: 'busy',
        line: 'Can you do an hour of DeepJudge training for my group next week? Just show them everything.',
        choices: [
          ['Happy to. So it’s useful, what are two or three things your group looks for most? I’ll build the session around those, keep it hands-on, and send a tip sheet afterward.', 10, 'Tailor to their practice, hands-on, follow-up tip sheet.', 'b'],
          ['Sure, I’ll show every feature.', 3, '“Everything” in an hour overwhelms; tailor it.', 'b'],
          ['We only do training quarterly.', 0, 'Turning away a willing group hurts adoption.', null],
        ],
      },
      {
        id: 'b',
        mood: 'calmer',
        line: 'Mostly expert reports, prior construction-defect motions and delay-claim analyses.',
        choices: [
          ['Great. I’ll plan 10 minutes on searching well (keywords, filters, dates), 30 minutes of them searching for those three things on their own matters with me helping, and 10 on workflows like summarizing an expert report, plus time for questions. I’ll also suggest 45 minutes instead of 60.', 10, 'Concrete, mostly hands-on agenda built on their examples, and it respects their time.', null],
          ['I’ll use the standard slides.', 2, 'Generic slides miss their needs.', null],
        ],
      },
    ],
    debrief: [
      'Ask what they search for; build the session around it.',
      'Mostly hands-on, on their own matters.',
      'Short beats long; send a tip sheet and offer office hours afterward.',
    ],
  },
  {
    id: 'rp-leaver-export',
    title: 'A departing attorney wants to export everything',
    character: 'attorney',
    persona: 'A senior associate leaving Friday',
    setup: 'An associate leaving the firm Friday asks you to export their DeepJudge history and “my” documents.',
    deepjudge: true,
    ticketId: 'leaver-export',
    start: 'a',
    nodes: [
      {
        id: 'a',
        mood: 'busy',
        line: 'I’m leaving Friday. Can you export my DeepJudge search history and all my documents to a drive for me? They’re my work.',
        choices: [
          ['Congratulations on the move. I can’t export firm data myself, because documents and work product belong to the firm and its clients. Departures go through the firm’s offboarding process, so I’m looping in IT, Records and the General Counsel’s office to answer what can be shared.', 10, 'Polite, firm on policy, routes to the right owners (IT/Records/GC).', null],
          ['Sure, I’ll export it to a USB drive.', 0, 'A serious confidentiality and policy breach.', null],
          ['I’ll export just your search history.', 2, 'Search history can reveal client information too. Not Tier 1’s call.', null],
        ],
      },
    ],
    debrief: [
      'Firm and client data stays with the firm; Tier 1 doesn’t approve exports.',
      'Route leavers through offboarding: IT, Records, General Counsel.',
      'Be kind and clear, not accusatory.',
    ],
  },
  {
    id: 'rp-release-test',
    title: 'Your manager: “The vendor is changing filters next week”',
    character: 'manager',
    persona: 'Your supervisor on the legal technology team',
    setup: 'Your manager stops by: the vendor announced a release that changes how filters work, going live next week.',
    deepjudge: true,
    ticketId: 'release-test-filters',
    start: 'a',
    nodes: [
      {
        id: 'a',
        mood: 'busy',
        line: 'The vendor is changing filters next week. What’s your plan before users see it?',
        choices: [
          ['I’ll read the release notes and write a short test checklist: pre-set filters, AI filters, date and metadata filters, exclusions, saved links, and permissions with a couple of test users. I’ll test in whatever preview we get, have two champions try real tasks, log issues to the vendor, and bring you a go/no-go.', 10, 'Release notes → checklist → test → UAT with champions → vendor issues → go/no-go.', 'b'],
          ['I’ll wait and see what users report.', 0, 'Testing before users see it is a posting duty.', null],
          ['I’ll email everyone the vendor’s release notes.', 3, 'Raw vendor notes aren’t a test plan or a user-friendly announcement.', 'b'],
        ],
      },
      {
        id: 'b',
        mood: 'calmer',
        line: 'Good. And how do we tell users?',
        choices: [
          ['A two-sentence announcement the day before: what’s changing, what to do, where to get help. I’ll update the tip sheet and KB first, hold extra office hours that week and watch ticket trends.', 10, 'Short, plain change communication, docs updated before go-live, extra support.', null],
          ['A detailed technical email.', 2, 'Users skim; keep it to two or three sentences plus where to get help.', null],
        ],
      },
    ],
    debrief: [
      'Read release notes, write a test checklist, test before go-live.',
      'UAT with champions on real tasks; log issues with evidence.',
      'Update docs first; short announcement; extra office hours; watch tickets.',
    ],
  },
  {
    id: 'rp-priorities',
    title: 'Your manager: three things at once',
    character: 'manager',
    persona: 'Your supervisor on the legal technology team',
    setup: 'Your manager asks how you’d handle a morning where three things land at once.',
    deepjudge: true,
    start: 'a',
    nodes: [
      {
        id: 'a',
        mood: 'busy',
        line: 'At 9 AM you have a partner who can’t find a brief for a 2 PM hearing, a paralegal asking for a how-to on filters, and an associate who says they can see a walled matter. What do you do first?',
        choices: [
          ['The walled matter first: it’s a security incident, so I contain and escalate it in minutes. Then the partner, because of the hearing deadline. The paralegal gets a quick acknowledgment with a time, and the tip sheet, within our 24-hour standard.', 10, 'Priority = impact × urgency: security P1, then deadline-driven P2, then P4 how-to with acknowledgment.', 'b'],
          ['The partner first: partners come first.', 3, 'Seniority isn’t priority. The wall breach is a security incident.', 'b'],
          ['In the order they arrived.', 2, 'First-come-first-served ignores impact and urgency.', 'b'],
        ],
      },
      {
        id: 'b',
        mood: 'calmer',
        line: 'And if the partner gets impatient while you’re on the security issue?',
        choices: [
          ['I’d send a quick note: “I’m on an urgent issue for about 15 minutes; I’ll call you by 9:30 to find your brief well before 2.” Then I keep that promise.', 10, 'Set expectations with a specific time, then deliver.', null],
          ['I’d ignore them until I’m done.', 0, 'Silence feels like being ignored; communicate.', null],
        ],
      },
    ],
    debrief: [
      'Security incidents first, then deadline-driven work, then how-tos.',
      'Acknowledge everyone quickly with a specific time.',
      'Keep every promise you make about timing.',
    ],
  },
];
