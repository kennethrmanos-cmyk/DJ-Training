# Firm DeepJudge Training Simulator

A phone-and-laptop training app for the Legal Technology Platform Administrator (DeepJudge) interview at the firm.
The DeepJudge Search Simulator (coming in Phase 3) is a practice mock-up, not the real product. All of its documents, names and matters are fictional.

## Run it on your laptop

1. Check Node.js: open a terminal and run `node -v`. Any version 20 or newer is fine. If it's missing, install the LTS version from nodejs.org.
2. In this folder, run `npm install` once. It downloads the libraries the app uses into `node_modules/`.
3. Run `npm run dev` and open http://localhost:5173. Press `Ctrl+C` in the terminal to stop it.

Other commands: `npm test` runs the automated tests. `npm run build` checks types and builds the site into `dist/`.

## Put it online (GitHub Pages)

1. On github.com, create a new **empty** repository named `DJ-Training`. Don't add a README, .gitignore or license, because this folder already has them.
2. In this folder, connect it and push (replace `YOUR-USERNAME`):
   ```
   git remote add origin https://github.com/YOUR-USERNAME/DJ-Training.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Open the **Actions** tab. The "Deploy to GitHub Pages" run takes about a minute. Your link is
   **https://YOUR-USERNAME.github.io/DJ-Training/**. Bookmark it on your phone and laptop, or add it to your phone's home screen.

Every push to `main` redeploys automatically.

## Turn on sync (Supabase, free)

1. Sign up at supabase.com and create a **New project**. Any name and region (pick US East) and a strong database password will do.
2. **SQL Editor → New query**: paste the contents of `supabase/schema.sql` and click **Run**. This creates the `progress` table and the security rules that let only you read or write your row.
3. **Authentication → URL Configuration**:
   - Site URL: `https://YOUR-USERNAME.github.io/DJ-Training/`
   - Redirect URLs: add `https://YOUR-USERNAME.github.io/DJ-Training/**` and `http://localhost:5173/**`
4. (Optional) A sign-in code in the email: Supabase's built-in email sender doesn't allow template edits, so this needs custom SMTP. Without it, sign in with the link: request it from the browser or home-screen app you'll use, and open the link there. The built-in sender only allows a few emails per hour.
5. Copy the **Project URL** (`https://<project-id>.supabase.co`; the project ID is in the dashboard address bar or under Project Settings → General) and the **publishable** key (`sb_publishable_…`) from Project Settings → API Keys. Older projects call it the **anon public** key. Never use the secret / `service_role` key in this app.
6. Add the two values in both places:
   - Locally: copy `.env.example` to `.env`, paste them in, and restart `npm run dev`.
   - GitHub: **Settings → Secrets and variables → Actions → New repository secret**: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. Then rerun the deploy from the **Actions** tab.
7. In the app, open **Sync & settings**, enter your email and sign in on each device with the same email.
8. Optional hardening: after you've signed in once, go to **Authentication → Sign In / Providers** and turn off **Allow new users to sign up**, so nobody else can create accounts in your project.

How sync works: everything saves to the device first, so it works offline. When you're online and signed in, changes upload within a couple of seconds, and the app checks for changes from your other device when it opens, comes back to the foreground, or every minute. If both devices changed the same thing, the newest change wins. The badge at the top shows **Synced**, **Saving…**, **Offline** or **This device only**.

## Adding content

All content lives in `src/content/` as TypeScript data files. You don't need to touch the components.

- **Flashcards:** add an object to the right file in `src/content/flashcards/`. The id must start with the deck prefix (`dj-`, `legal-`, `tech-`, `support-`) and be unique. `npm test` checks this.
- **Study plan items:** `src/content/studyPlan.ts`. Priority 1 items are the last to be dropped when time runs short. Set `moduleIds` to tick an item automatically when those modules are complete.
- **Academy modules:** copy one of `src/content/academy/m1.ts`…`m5.ts`, give it new ids (`dj6`, lessons `dj6-1`…, questions `dj6-q1`…), and add it to `src/content/academy/index.ts`. Lesson pages are lists of blocks: `p`, `list`, `pairs`, `tip`, `warn`, `example`, `confirm`. Mark anything naming the interview firm with `firm: true` so it only shows when signed in.
- **Resources:** `src/content/resources.ts`.
- **Tickets:** `src/content/tickets/tickets.ts`. Each decision needs exactly one 10-point answer.
- **Interview questions:** `src/content/interview/questions.ts` (generic only). Personal answers go in the git-ignored `src/private/` folder and are uploaded from Settings while signed in.
- **Learning path levels:** `src/content/levels/l1.ts`…`l4.ts` use the same module format as the Academy (ids `lv1`, lessons `lv1-1`…, questions `lv1-q1`…), with `track: 'levelN'` and an `area`.
- **Role plays:** `src/content/interview/roleplays.ts`. Each line the character says is a node with replies `[text, points, feedback, next node or null]`; exactly one reply per node is worth 10.
- **Technical rapid-fire:** `src/content/interview/rapidfire.ts` (question, short model answer, key words).
- **Pitch, 30-60-90 and questions to ask:** generic templates in `src/content/interview/prep.ts`; personal versions in `src/private/`.
- **Search Simulator:** documents in `src/content/simulator/docs.ts` (all fictional), challenges and "Fix my search" puzzles in `src/content/simulator/challenges.ts`. Give each challenge a model `solution`; the tests check it finds the answer.

`npm test` checks the content: unique ids, valid quiz questions, sources on every lesson, role-play branches that end, and no firm or personal names in public text.

