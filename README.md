# DeepJudge Training

A phone-and-laptop training app for a **Legal Technology Platform Administrator (DeepJudge)** role: Tier 1 support, administration, training and adoption at a law firm. It simulates the job rather than being a manual.

The Search Simulator is a **practice mock-up, not the real DeepJudge product**. Its documents, people and matters are all fictional. Anything that depends on a particular firm's setup is labeled "Typical setup: confirm with the firm."

## What's inside

| Section | What you do there |
| --- | --- |
| **Home** | Countdown, XP and rank, progress by level, and "How much time do you have today?" (10 min, 20–30 min, 60–90 min sessions, at least half DeepJudge). |
| **Study plan** | Day-by-day plan that rebalances when you mark a day "No time" or "Traveling." The last three days focus on role plays, technical rapid-fire and the mock interview. |
| **DeepJudge Academy** | Ten modules, beginner to admin and trainer: lessons, 5-question quizzes, "explain it back," recaps. |
| **Learning path** | Levels 1–4 (insurance defense, the tech stack, Tier 1 support, admin and adoption) with checkpoint quizzes, and a 25-question final exam (Level 5). |
| **Search Simulator** | DeepJudge-style search over 85 fictional documents: operators, Boolean Mode, pre-set and AI filters, "View as" permissions, timed challenges and "Fix my search" puzzles. |
| **Ticket Desk** | 33 tickets (most about DeepJudge). Work a simulated shift: triage, first action, resolve/escalate, a closing note and an end-of-shift report card. |
| **Interview Prep** | 13 branching role plays, 38 technical rapid-fire questions, a question bank with timer and dictation, a 60-second explainer, a 5-minute demo script, a pitch builder, a 30-60-90 plan, questions to ask and a mock interview day with a readiness score. |
| **Flashcards, quiz, glossary** | 160 cards in four decks with spaced repetition; missed questions come back automatically. |
| **Resources** | DeepJudge guides, videos and articles with "done" checkboxes. |

Activities are tagged 📱 phone-friendly or 💻 better on a laptop, but nothing is blocked on either.

## Run it on your laptop

1. Check Node.js: run `node -v` in a terminal. Version 20 or newer is fine. If it's missing, install the LTS version from nodejs.org.
2. In this folder, run `npm install` once.
3. Run `npm run dev` and open http://localhost:5173. Press `Ctrl+C` to stop it.

| Command | What it does |
| --- | --- |
| `npm run dev` | Local site with live reload |
| `npm test` | Runs the automated tests (logic and content checks) |
| `npm run build` | Type-checks and builds the site into `dist/` |

## Put it online (GitHub Pages)

1. Create an **empty** GitHub repository (no README, .gitignore or license).
2. Connect this folder and push (replace the placeholders):
   ```
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```
3. In the repo: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
4. The **Actions** tab shows the "Deploy to GitHub Pages" run (about a minute). It runs the tests first and only publishes if they pass. Your site is `https://YOUR-USERNAME.github.io/YOUR-REPO/`. Add it to your phone's home screen.

Every push to `main` redeploys.

## Turn on sync and sign-in (Supabase, free)

Without this, the app still works but saves on one device only.

1. Create a project at supabase.com (any name, US East region, a strong database password).
2. **SQL Editor → New query**: paste `supabase/schema.sql` and click **Run**. It creates two tables, `progress` and `private_content`, with row-level security so each signed-in user can only read and write their own rows.
3. **Authentication → URL Configuration**: set the Site URL to your Pages address, and add `https://YOUR-USERNAME.github.io/YOUR-REPO/**` and `http://localhost:5173/**` as Redirect URLs.
4. Copy the **Project URL** (`https://<project-id>.supabase.co`) and the **publishable** key (`sb_publishable_…`, called "anon public" in older projects) from Project Settings. Never use the secret / `service_role` key in this app.
5. Put the two values in both places:
   - Locally: copy `.env.example` to `.env`, fill it in, restart `npm run dev`.
   - GitHub: **Settings → Secrets and variables → Actions**: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`, then rerun the deploy.
6. In the app, open **Sync & settings** and sign in with the emailed link on each device, opening the link in the same browser or home-screen app you'll use.
7. Optional: after your first sign-in, turn off **Allow new users to sign up** under Authentication → Sign In / Providers.

How sync works: everything saves to the device first (works offline), uploads within a few seconds when you're online, and checks for changes when the app opens or comes back to the foreground. If two devices changed the same item, the newest change wins. The badge at the top shows **Synced**, **Saving…**, **Offline** or **This device only**.

## Private content (never in this repo)

The repo is public, so personal material stays out of it:

- Personal answer outlines, pitch, 30-60-90 plan, extra questions and similar live in `src/private/*.ts` on your laptop. That folder is git-ignored. Each file exports `privateItems` (a key → data map).
- To publish them to your account: run `npm run dev`, sign in, then **Sync & settings → Private interview content → Upload**. They go to the `private_content` table, readable only by you.
- The deployed site loads them only after you sign in and clears them from the device when you sign out. Signed out, the app is a generic "DeepJudge Training" site.
- `src/private/firm.ts` holds the firm and interview: `profile` (firm name, interview date and time, location) and `firm-pack` (firm-specific lesson pages, sources, flashcard notes, resources, questions). After upload, the title, countdown, study-plan end date and "confirm at …" tags use them. Without it, set the date under **Sync & settings → Interview date**.
- `src/private/terms.ts` lists words that must never appear in public files (`firmTerms`, `personalTerms`). `npm test` scans every public file for them.
- Before every commit, run `git status` and check nothing personal is staged.

## Adding content

All content is TypeScript data in `src/content/`. Components read it, so adding content rarely needs code changes. After any change, run `npm test`.

| To add… | Edit | Rules the tests enforce |
| --- | --- | --- |
| Flashcards | `src/content/flashcards/<deck>.ts` | Unique id with the deck prefix (`dj-`, `legal-`, `tech-`, `support-`), unique term |
| An Academy module | Copy `src/content/academy/m1.ts`, register it in `academy/index.ts` | Ids `djN`, lessons `djN-M`, questions `djN-qM`; 5 quiz questions; sources on every lesson; lessons 3–10 minutes |
| A Learning path level | `src/content/levels/lN.ts`, registered in `levels/index.ts` | Same format as a module, `track: 'levelN'`, an `area`, ids `lvN…`, 8 checkpoint questions |
| A resource link | `src/content/resources.ts` | |
| A ticket | `src/content/tickets/tickets.ts` | Each decision has exactly one 10-point answer; at least 70% DeepJudge tickets |
| An interview question | `src/content/interview/questions.ts` | Generic only (personal outline goes in `src/private/` under `star:<id>`) |
| A role play | `src/content/interview/roleplays.ts` | Every node has exactly one 10-point reply; every `next` exists; the best path ends |
| A rapid-fire question | `src/content/interview/rapidfire.ts` | Unique id; each topic keeps at least 4 questions |
| A simulator document, challenge or puzzle | `src/content/simulator/docs.ts`, `challenges.ts` | The model route of each challenge must find its answer; fictional names only |
| A study-plan item | `src/content/studyPlan.ts` | Use `moduleIds` or `badgeId` to tick it automatically; `focusDay: 1 | 2 | 3` pins it to one of the last three days before the interview |

Lesson pages are lists of blocks: `p`, `list`, `pairs`, `tip`, `warn`, `example`, `confirm`. Text supports `**bold**` and `` `code` ``. Cite a source from `academy/sources.ts` or `levels/sources.ts` on every lesson.

Firm-specific pages, sources, card notes and questions don't go in `src/content/` at all: put them in the private firm pack (`src/private/firm.ts`, type `FirmPack`) and upload it. `src/privacy.test.ts` fails if any public file contains a word from your private `src/private/terms.ts`.

Example flashcard:

```ts
{ id: 'dj-index-lag', deck: 'deepjudge', term: 'Index lag', definition: 'New DMS documents usually take a few minutes, up to about an hour, to become searchable.' },
```

Example role-play line (`[reply, points, feedback, next node or null]`):

```ts
{
  id: 'a',
  mood: 'frustrated',
  line: 'Your search tool can’t find the brief I saved yesterday.',
  choices: [
    ['That’s stressful. Let’s find it now: what did you search for?', 10, 'Acknowledge, then get specifics.', 'b'],
    ['It’s probably how you searched.', 0, 'Blaming the user escalates.', null],
  ],
},
```

## Project layout

```
src/content/     training content (see above)
src/lib/         pure logic with tests: scoring, spaced repetition, planner, sessions,
                 sync/merge, simulator search, tickets, role plays, mock day
src/state/       React context for progress, sync, sign-in and private content
src/pages/       one folder or file per section
src/components/  shared UI (quiz runner, lesson blocks, drill timer, simulator screen)
src/private/     your personal content (git-ignored)
supabase/        database schema and security rules
```

## Troubleshooting

- **The sign-in link opens the wrong browser or says it expired:** request the link from the same browser or home-screen app you'll use, and open it there. Check the address is in Supabase's Redirect URLs.
- **The badge says "This device only":** you're signed out, or the Supabase keys aren't set for that copy of the site.
- **Private answers don't show:** sign in, then make sure you uploaded them from the laptop (Sync & settings → Private interview content).
- **The deploy failed:** open the Actions run. If tests failed, run `npm test` locally to see why.
