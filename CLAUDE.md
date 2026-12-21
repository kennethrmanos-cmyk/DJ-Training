# DeepJudge Training Simulator

## Goal
An interactive training app that prepares one candidate for an interview for a **legal technology platform administrator (DeepJudge)** role at a law firm. It simulates the job (Tier 1 DeepJudge support, admin, training, adoption) rather than being a static manual.

The firm, the candidate, the interview date and the original brief are private: see `src/private/notes.md` (git-ignored; imported below, so it loads automatically on the laptop that has it). Never present a guess about the firm's setup as fact (mark it "Typical setup: confirm with the firm").

@src/private/notes.md

## Stack
- Vite + React + TypeScript, plain CSS (`src/styles.css`; theme colors are CSS variables at the top).
- React Router in hash mode (`/#/plan`), so it works on GitHub Pages. `base: './'` in `vite.config.ts`.
- Progress: one `Progress` object (`src/lib/types.ts`) saved to localStorage, then synced to Supabase (one `progress` table with RLS, `supabase/schema.sql`). Every entry is `{ v, t }` (value, timestamp); `mergeProgress` takes the newest per entry. `resetAt` makes resets spread to all devices. XP is derived, never stored.
- Sign-in: Supabase email magic link (PKCE) or 6-digit code. Only the public anon key, from `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` (`.env` locally, GitHub Actions secrets for Pages). Without them the app runs local-only.
- Tests: Vitest, `src/lib/*.test.ts` (pure logic only).

## Commands
- `npm install`, then `npm run dev` (http://localhost:5173)
- `npm test`: runs the Vitest tests
- `npm run build`: type-check and build to `dist/`
- Deploy: push to `main`; `.github/workflows/deploy.yml` tests, builds and publishes to Pages.

## Where things live
- `src/content/`: all training content (flashcards, tracks, study-plan items; later lessons, tickets, interview questions, simulator documents). Add content here; components read it. `CURRENT_PHASE` in `src/content/index.ts` controls "coming soon" labels.
- `src/lib/`: pure logic: `scoring.ts` (XP, ranks, quizzes, weakest area), `srs.ts`, `planner.ts`, `session.ts` (time-budget sessions, at least 50% DeepJudge), `merge.ts`, `sync.ts`, `storage.ts`, `activity.ts`.
- `src/state/`: `ProgressContext.tsx` (`useProgress()`: progress, update, sync status, auth), `sessionSources.ts` (tells the session builder which lessons/tickets/drills exist; fill in as phases add content).
- `src/pages/`, `src/components/`, `src/nav.ts` (sections and the phase that delivers each).

## Private content (never in the public repo)
The repo is public (free GitHub Pages). Personal interview content (STAR answers, the candidate's background, notes about the interviewers, the "why this firm" pitch, the 30-60-90 plan) and anything naming the firm, the candidate or the interview date must NOT go in `src/content/` or any committed file, including this one.
- Source files live in `src/private/` (git-ignored) on the laptop only.
- They're uploaded to the Supabase `private_content` table (RLS: owner only, key + JSON per item) from the app while signed in, using the user's own session (no service key).
- The deployed app loads them only after sign-in; signed out, those screens show public generic content (question, why they ask it, tip) plus "Sign in to see your answers".
- Before each commit, check `git status` for anything personal.
- Firm-specific content lives in `src/private/firm.ts`: `profile` (firm name, interview date and time, location) and `firm-pack` (extra lesson pages inserted at a position, sources, flashcard notes, firm-only cards, resources and questions; type `FirmPack` in `src/content/types.ts`). It loads from Supabase after sign-in through `src/state/useFirm.ts` (`useProfile`, `useFirmPack`, `useFirmName`, `useInterviewQuestions`, `usePlanWindow`). Signed out, or before upload, the UI is generic "DeepJudge Training" with "confirm with the firm" tags. Use `useVisibleCards()` rather than importing `flashcards` directly in pages.
- This hides things on screen only. The public repo and JS bundle still contain the strings (the repo was renamed to DJ-Training so the URL doesn't name the firm).

## Academy content
- Modules live in `src/content/academy/mN.ts` (type `Module` in `src/content/types.ts`), listed in `src/content/academy/index.ts`. Each has lessons (paged; blocks `p`, `list`, `pairs`, `tip`, `warn`, `example`, `confirm`), a 5-question quiz, an explain-back with a model answer, and a recap unlocked at 80%.
- Lesson ids `djN-M`, question ids `djN-qM` (review ids become `q:djN-qM`). Lesson text supports `**bold**` and backticks.
- Cite sources from `src/content/academy/sources.ts` on every lesson.
- **DeepJudge's public user guide (deepjudge.ai/test-guide-pages/*) went offline in Dec 2026.** Guide facts come from the brief's summary plus search-engine snippets; newer facts come from deepjudge.ai/product, /security, /learn, news pages and Thomson Reuters help pages. CoCounsel has two documented flows (older Attach dropdown, newer "Refine in DeepJudge", up to 200 docs); teach both and mark "confirm".
- `src/privacy.test.ts` scans every public file (src, README, CLAUDE.md, config, workflow) for the words in `src/private/terms.ts` (`firmTerms`, `personalTerms`), via `src/privacyTerms.ts`. The word lists are private, so it runs on the laptop; CI skips it. Run `npm test` before every commit and keep it passing.

## Search Simulator
- Content: `src/content/simulator/` (`docs.ts` fictional library and "View as" users, `challenges.ts` challenges and "Fix my search" puzzles). Engine: `src/lib/simSearch.ts` (synonym-based "semantic" matching, + - "quotes", Boolean Mode, pre-sets, filters, dates, duplicates, permissions, share links).
- `src/lib/simSearch.test.ts` runs every challenge's model route and every puzzle's broken/fixed search: when you add or edit one, keep it passing.
- Results are stored in `quizzes` as `sim-<id>` and `fix-<id>` (area deepjudge); passing all challenges earns `badge-search-pro`.
- Always label the simulator a practice mock-up; never name the interview firm in simulator content.

## Ticket Desk
- Tickets: `src/content/tickets/tickets.ts` (type in `types.ts`). Each decision (`triage`, `first`, `resolve`) is a list of `[text, points, feedback]` with exactly one 10-point best answer; tests enforce it and the 70% DeepJudge share.
- Logic: `src/lib/tickets.ts` (scoring, shift clock, queue, response targets P1 15 min / P2 1 h / else 24 h, report card). A shift in progress is saved as JSON in `notes['ticket-shift']`, so it syncs. Ticket scores go in `tickets`.

## Interview Prep
- Public, generic questions: `src/content/interview/questions.ts` (firm-specific ones go in the private firm pack); drills (60-second explainer, 5-minute demo) in `drills.ts`.
- Personal answer outlines: `src/private/*.ts` export `privateItems` (keys `star:<questionId>`). Upload from Settings → Private interview content while signed in (runs on the laptop dev server, since `src/private/` isn't in the deployed build). `src/state/PrivateContent.tsx` loads them from Supabase after sign-in and clears the device cache on sign-out.
- Ratings go in `interview`; typed answers in `notes['answer-<id>']`.

## Learning path (Levels)
- Levels 1–4 are `Module`s in `src/content/levels/lN.ts` (ids `lvN`, lessons `lvN-M`, questions `lvN-qM`, 8-question checkpoint), with `track: 'levelN'` and an `area`. They reuse the Academy pages under `/learn/...` (`moduleRoute`, `moduleLabel`, `moduleArea` in `src/lib/academy.ts`). `allModules` = Academy + Levels.
- Level 5 = Interview Prep plus the final exam (`/learn/exam`, 25 questions, about half DeepJudge, `src/lib/mock.ts`, badge `badge-certified`).

## Interview format
- The interview is one-on-one with the future supervisor: role plays and specific technical questions, no hands-on skills test. Weight practice toward those.
- Role plays: `src/content/interview/roleplays.ts` (branching nodes; each node has exactly one 10-point reply; tests check branches end). Scores in `quizzes` under the role play id, area interview. The interviewer's name comes from private content (`interviewer`), never public code.
- Technical rapid-fire: `src/content/interview/rapidfire.ts` (30+ questions, six topics); round scores in `quizzes['rapid-fire']`, misses in `notes['rapid-missed']`.
- Mock interview day (`/interview/mock`, `notes['mock-day']`): exam warm-up, three role plays (attorney, paralegal, manager), 15 rapid-fire, five timed questions always including `iq-tech-admin-gap`; readiness weighted toward interview and DeepJudge.
- Pitch builder, 30-60-90 and questions to ask: generic scaffolding in `src/content/interview/prep.ts`; personal versions are private keys `pitch`, `plan-306090`, `ask-extra`, `interviewer` (in `src/private/prep.ts`).
- The study plan runs to the day before the interview (`planWindow` in `src/lib/dates.ts`): the date comes from the private `profile`, else `settings.targetDate`, else two weeks out. The last three days are focus days; plan items pin to them with `focusDay: 1 | 2 | 3` (role plays, rapid-fire and the tech-admin answer).
- `content.test.ts` also fails on personal names (interviewers, employer, home town) in public content.

## Accessibility
- Keep text contrast at 4.5:1 or better (the accent teal is `#0b786a`; don't lighten it). Every page needs one `h1` (use `.sr-only` if it shouldn't show). Label every form control. Interactive elements keep the global `:focus-visible` outline.
- Don't put `aria-label` on a button whose visible text differs from it.

## Conventions
- Flashcard ids are prefixed by deck: `dj-`, `legal-`, `tech-`, `support-` (used to find a card's area).
- Activities launched from a daily session get `?step=<id>`; call `markStepDone` when finished. Use `setResume` and `clearResume` for "Continue where you left off".
- Mark activities 📱 phone or 💻 laptop (`device`). Never block content by device.
- All simulator documents, names and matters are fictional; label the simulator as a mock-up.
- Commit at the end of each phase.

## Build phases
1. ✅ Foundation: dashboard, XP/ranks, pacing picker, study plan, starter flashcards, quiz, glossary, sync, Pages deploy, tests.
2. ✅ DeepJudge Academy 1–5 (lessons, quizzes, explain-back, recaps) and the Resources page.
3. ✅ Search Simulator and Academy 6–10.
4. ✅ Ticket Desk (30+ tickets, at least 70% DeepJudge, 24-hour response standard), plus Interview Prep question bank, 60-second explainer and demo script.
5. ✅ Learning path Levels 1–4, 160 flashcards, 13 role plays, 38 technical rapid-fire questions, pitch builder, 30-60-90, questions to ask, final exam, mock interview day; the last three days focus on role plays, rapid-fire and the tech-admin answer.
6. ✅ Polish: WCAG 2.2 AA pass (axe-core: 0 violations on every screen, phone and desktop), skip link, darker teal for contrast, fact-check against the brief, firm-neutral README with a content guide.
