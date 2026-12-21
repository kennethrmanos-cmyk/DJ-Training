// The 60-second explainer drill and the 5-minute demo script (generic, public).

export const explainer = {
  id: 'explainer-60',
  prompt: 'A partner with 30 years of practice asks: “So what is this DeepJudge thing, and why should I care?” Explain it in 60 seconds, in plain English.',
  keyPoints: [
    'A plain analogy (Google for the firm’s own work)',
    'Permission-aware: only what they could already open',
    'Finds ideas, not just exact words',
    'One concrete example from their practice',
    'What’s in it for them (time, consistency, reuse across offices)',
    'AI answers show sources you can check',
  ],
  model: [
    '“Think of it as Google for everything this firm has already written: briefs, motions, opinions, filed emails.',
    'It only shows you what you could already open in iManage, so walls and permissions stay exactly as they are.',
    'You type what you’re looking for in plain words, and it finds the idea even if the document uses different words. Search “late notice” and it finds the opinion that says “untimely tender”.',
    'So instead of emailing three offices to ask who’s done a qualified immunity MSJ, you have the best one in under a minute.',
    'It can also summarize or compare those documents, and it always shows the source, so you can check every word before it goes to a carrier.”',
  ],
};

export interface DemoSection {
  title: string;
  seconds: number;
  say: string[];
  show: string[];
}

export const demoScript: { id: string; intro: string; sections: DemoSection[] } = {
  id: 'demo-5min',
  intro: 'If the interviewer says “show me how you’d train an attorney”, run this. Practice it out loud with the timer, using the Search Simulator as your screen.',
  sections: [
    {
      title: 'Hook',
      seconds: 30,
      say: ['“How long did it take you to find the last brief you reused? Let me show you how to get that down to under a minute.”'],
      show: ['The empty search screen.'],
    },
    {
      title: 'Search like Google',
      seconds: 60,
      say: [
        '“Type keywords and concepts, the way you’d use Google, not a sentence to a chatbot.”',
        '“It reads the whole document and finds the idea, so different wording still matches.”',
      ],
      show: ['Search `qualified immunity summary judgment`.', 'Point out the paragraph preview, the relevance label and the duplicates indicator.', 'Sort by newest.'],
    },
    {
      title: 'Filters: the #1 tip',
      seconds: 60,
      say: [
        '“These chips are filters. By default it hides emails, attachments and drafts with tracked changes.”',
        '“If search ever finds nothing, look here first and click Clear all filters.”',
      ],
      show: ['Remove the Emails pre-set to find a budget email.', 'Click a client name on a result to filter by it, then clear it.'],
    },
    {
      title: 'From finding to working',
      seconds: 60,
      say: [
        '“Once you’ve found the right documents, put them to work.”',
        '“Select them and use a workflow, or send them to CoCounsel, which can also search DeepJudge for you.”',
        '“Always open the cited source before you rely on an answer.”',
      ],
      show: ['Select two results → Use in Workflow (summarize the arguments).', 'Mention Refine in DeepJudge → Add to CoCounsel (up to 200 documents).'],
    },
    {
      title: 'Trust and next step',
      seconds: 60,
      say: [
        '“You only ever see what you could open in iManage. Walls and permissions are kept.”',
        '“Here’s a one-page tip sheet. I have office hours Tuesdays, or ping me on Teams and I’ll respond the same day.”',
        '“Try one search on your own matter now.”',
      ],
      show: ['Hand over the tip sheet; have them run one search on their own matter.'],
    },
  ],
};
