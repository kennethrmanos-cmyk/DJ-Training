import { Link } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { useProgress } from '../state/ProgressContext';
import { useIsPhone } from '../state/useIsPhone';
import { sessionSources } from '../state/sessionSources';
import { countdown, isoDate } from '../lib/dates';
import { useProfile, usePlanWindow } from '../state/useFirm';
import { AREA_LABELS, RANKS, rankFor, totalXp, weakestArea, areaScores } from '../lib/scoring';
import { BUDGETS, buildSession } from '../lib/session';
import { buildPlan } from '../lib/planner';
import { liveEntries, setSingle } from '../lib/progress';
import { withStep } from '../lib/activity';
import { allModules, CURRENT_PHASE, planItems, tracks } from '../content';
import { planDoneIds } from '../lib/academy';
import type { Area, TimeBudget } from '../lib/types';
import { Card, DeviceTag, PhaseNote, ProgressBar } from '../components/ui';

const PRACTICE_FOR: Record<Area, { route: string; label: string }> = {
  deepjudge: { route: '/academy', label: 'Continue the DeepJudge Academy' },
  support: { route: '/tickets', label: 'Work a few Ticket Desk tickets' },
  tech: { route: '/learn/lv2', label: 'Level 2: the tech stack (iManage, Entra, AI literacy)' },
  legal: { route: '/learn/lv1', label: 'Level 1: insurance defense foundations' },
  interview: { route: '/interview/roleplays', label: 'Practice a role play' },
};

export default function Dashboard() {
  const { progress, update, email, syncConfigured } = useProgress();
  const signedIn = !!email;
  const isPhone = useIsPhone();
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const today = isoDate(new Date(now));
  const profile = useProfile();
  const win = usePlanWindow(today);
  const cd = win.target !== null ? countdown(now, win.target) : null;
  const xp = totalXp(progress);
  const rank = rankFor(xp);
  const weakest = weakestArea(progress);
  const scores = areaScores(progress);
  const session = progress.session.v?.date === today ? progress.session.v : null;
  const resume = progress.resume.v;

  const plan = useMemo(() => {
    const done = planDoneIds(progress, planItems, allModules);
    const statuses = Object.fromEntries(liveEntries(progress, 'plan'));
    return buildPlan({ today, items: planItems, done, statuses, dailyMinutes: progress.settings.v.dailyMinutes, end: win.end, focusDays: win.focusDays });
  }, [progress, today, win]);
  const todayPlan = plan.days.find((d) => d.isToday);

  const lessonsDone = new Set(liveEntries(progress, 'lessons').filter(([, d]) => d).map(([id]) => id));

  function pickBudget(budget: TimeBudget) {
    const s = buildSession({ date: today, budget, isPhone, weakest: weakest.area, sources: sessionSources(progress) });
    update((p) => setSingle(p, 'session', s));
  }

  const practice = PRACTICE_FOR[weakest.area];

  return (
    <div className="stack">
      <h1 className="sr-only">Home</h1>
      {signedIn && cd ? (
      <section className="hero">
        <div className="hero-label">
          {profile ? `${profile.interviewLabel ?? 'Interview'} · ${profile.firmName}` : 'Your interview'}
        </div>
        {cd.past ? (
          <div className="hero-count">Interview day is here. Good luck!</div>
        ) : (
          <div className="hero-count" aria-live="polite">
            <span className="big">{cd.days}</span> days <span className="big">{cd.hours}</span> hrs{' '}
            <span className="big">{cd.minutes}</span> min
          </div>
        )}
        <div className="hero-sub">
          {new Date(win.target!).toLocaleString(undefined, { weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' })}
          {profile?.location && ` · ${profile.location}`}
        </div>
      </section>
      ) : (
        <section className="hero">
          <div className="hero-count">DeepJudge Training</div>
          <div className="hero-sub">
            Practice DeepJudge search, support tickets, admin and training skills.{' '}
            {syncConfigured && (
              <Link to="/settings" className="hero-link">
                Sign in
              </Link>
            )}
          </div>
        </section>
      )}

      {resume && (
        <Link to={resume.route} className="continue">
          <span>
            <strong>Continue where you left off</strong>
            <br />
            {resume.label}
          </span>
          <span aria-hidden>→</span>
        </Link>
      )}

      <Card title="How much time do you have today?">
        <div className="budget-grid">
          {(Object.keys(BUDGETS) as TimeBudget[]).map((b) => (
            <button key={b} className={`budget ${session?.budget === b ? 'active' : ''}`} onClick={() => pickBudget(b)}>
              <strong>{BUDGETS[b].label}</strong>
              <span>{BUDGETS[b].minutes}</span>
              <small>{BUDGETS[b].detail}</small>
            </button>
          ))}
        </div>
        {session ? (
          <>
            <ol className="steps">
              {session.steps.map((s) => (
                <li key={s.id} className={s.done ? 'done' : ''}>
                  <Link to={withStep(s.route, s.id)} className="step-link">
                    <span className="check" aria-label={s.done ? 'Done' : 'Not done'}>
                      {s.done ? '✓' : ''}
                    </span>
                    <span className="step-body">
                      <span>{s.title}</span>
                      <span className="step-meta">
                        ~{s.minutes} min · <DeviceTag device={s.device} />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
            {session.steps.every((s) => s.done) && <p className="good">Session complete. Nice work. Anything more today is a bonus.</p>}
          </>
        ) : (
          <p className="muted small">Pick one and I'll build today's session to fit. No time today? That's fine: the plan rebalances.</p>
        )}
      </Card>

      <Card title="Today's suggested practice">
        <p>
          {weakest.samples === 0 ? (
            <>Start with <strong>{AREA_LABELS[weakest.area]}</strong>. It's the heart of the job.</>
          ) : (
            <>
              Your weakest area right now is <strong>{AREA_LABELS[weakest.area]}</strong> ({Math.round(weakest.score * 100)}%).
            </>
          )}
        </p>
        <Link className="btn" to={practice.route}>
          {practice.label}
        </Link>
      </Card>

      <Card title="Your rank">
        <div className="rank-row">
          <div>
            <div className="rank-name">{rank.name}</div>
            <div className="muted">
              {xp.toLocaleString()} XP · {liveEntries(progress, 'badges').filter(([, b]) => b).length} badges
            </div>
          </div>
          {rank.next && (
            <div className="muted small right">
              {(rank.next.min - xp).toLocaleString()} XP to
              <br />
              {rank.next.name}
            </div>
          )}
        </div>
        <ProgressBar value={rank.toNext} label="Progress to next rank" />
        <ol className="ladder">
          {RANKS.map((r, i) => (
            <li key={r.name} className={i <= rank.index ? 'reached' : ''}>
              {r.name}
            </li>
          ))}
        </ol>
      </Card>

      <Card title="Progress by level">
        <ul className="tracks">
          {tracks.map((t) => {
            const done = t.lessonIds.filter((id) => lessonsDone.has(id)).length;
            const total = t.lessonIds.length;
            return (
              <li key={t.id}>
                <div className="track-head">
                  <span>{t.title}</span>
                  {total ? (
                    <span className="muted small">{done}/{total} lessons</span>
                  ) : t.phase > CURRENT_PHASE ? (
                    <PhaseNote phase={t.phase} />
                  ) : (
                    <Link to="/learn" className="small">
                      Exam and interview prep
                    </Link>
                  )}
                </div>
                <ProgressBar value={total ? done / total : t.id === 'level5' ? (liveEntries(progress, 'quizzes').find(([id]) => id === 'final-exam')?.[1].best ?? 0) : 0} label={t.title} />
              </li>
            );
          })}
        </ul>
        <h3 className="mini-title">Skill by area</h3>
        <ul className="tracks">
          {scores.map((s) => (
            <li key={s.area}>
              <div className="track-head">
                <span>{AREA_LABELS[s.area]}</span>
                <span className="muted small">{s.samples ? `${Math.round(s.score * 100)}%` : 'not started'}</span>
              </div>
              <ProgressBar value={s.score} label={AREA_LABELS[s.area]} />
            </li>
          ))}
        </ul>
      </Card>

      <Card title="Today in your study plan">
        {today > win.end ? (
          <p>The study plan is finished. You're ready.</p>
        ) : todayPlan && todayPlan.items.length ? (
          <ul className="plain">
            {todayPlan.items.map((i) => (
              <li key={i.id}>
                {i.title} <span className="muted small">~{i.minutes} min</span>{' '}
                {i.phase > CURRENT_PHASE && <PhaseNote phase={i.phase} />}
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">Nothing scheduled today. Rest, or do a quick hit if you feel like it.</p>
        )}
        <Link to="/plan" className="btn btn-secondary">
          Open the study plan
        </Link>
      </Card>
    </div>
  );
}
