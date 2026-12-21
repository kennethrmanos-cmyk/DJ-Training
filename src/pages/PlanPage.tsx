import { Link } from 'react-router-dom';
import { useMemo } from 'react';
import { useProgress } from '../state/ProgressContext';
import { buildPlan } from '../lib/planner';
import { addDays, isoDate, prettyDate } from '../lib/dates';
import { usePlanWindow } from '../state/useFirm';
import { getEntry, liveEntries, setEntry, setSingle } from '../lib/progress';
import { allModules, CURRENT_PHASE, planItems } from '../content';
import { planDoneIds } from '../lib/academy';
import type { DayStatus } from '../lib/types';
import { Card, DeviceTag, PhaseNote } from '../components/ui';

const STATUS_LABELS: Record<DayStatus, string> = {
  open: 'Planned',
  short: 'Short day',
  'no-time': 'No time today',
  traveling: 'Traveling',
  done: 'Done for the day',
};
const MINUTE_OPTIONS = [20, 30, 45, 60, 90];

export default function PlanPage() {
  const { progress, update } = useProgress();
  const today = isoDate();
  const done = useMemo(() => planDoneIds(progress, planItems, allModules), [progress]);
  const win = usePlanWindow(today);
  // Show the past week of days you've already marked, so earlier days don't vanish.
  const marked = liveEntries(progress, 'plan').map(([d]) => d).sort()[0];
  const start = marked && marked >= addDays(today, -7) ? marked : today;
  const plan = useMemo(
    () =>
      buildPlan({
        today,
        start,
        end: win.end,
        focusDays: win.focusDays,
        items: planItems,
        done,
        statuses: Object.fromEntries(liveEntries(progress, 'plan')),
        dailyMinutes: progress.settings.v.dailyMinutes,
      }),
    [progress, today, done, start, win],
  );

  const setStatus = (date: string, s: DayStatus) => update((p) => setEntry(p, 'plan', date, s));
  const toggleItem = (id: string) => update((p) => setEntry(p, 'planItems', id, !getEntry(p, 'planItems', id)));
  const setMinutes = (m: number) => update((p) => setSingle(p, 'settings', { ...p.settings.v, dailyMinutes: m }));

  const finished = planItems.filter((i) => done.has(i.id));

  return (
    <div className="stack">
      <h1>Study plan to {prettyDate(win.end)}</h1>
      <p className="muted">
        Mark a day <em>No time today</em>, <em>Traveling</em> or <em>Short day</em> and the rest of the plan rebalances. There are
        no streaks and nothing is lost when you skip a day.
      </p>

      <Card title="On a normal day I have about…">
        <div className="chips" role="group" aria-label="Minutes per day">
          {MINUTE_OPTIONS.map((m) => (
            <button key={m} className={`chip ${progress.settings.v.dailyMinutes === m ? 'active' : ''}`} onClick={() => setMinutes(m)}>
              {m} min
            </button>
          ))}
        </div>
        <p className="muted small">
          Work left: ~{plan.minutesNeeded} min · Time left in the plan: ~{plan.minutesAvailable} min (plus the three final focus days)
        </p>
      </Card>

      {plan.atRisk.length > 0 && (
        <Card title="If time runs short, skip these first" className="card-warn">
          <p className="small">
            These don't fit in the time you have left. That's OK: Ticket Desk and interview prep come first, and these are the
            lowest priority.
          </p>
          <ul className="plain">
            {plan.atRisk.map((i) => (
              <li key={i.id}>
                {i.title} <span className="muted small">~{i.minutes} min</span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {plan.days.map((day) => (
        <section key={day.date} className={`card day ${day.isToday ? 'today' : ''} ${day.isPast ? 'past' : ''}`}>
          <div className="day-head">
            <h2 className="card-title">
              {prettyDate(day.date)}
              {day.isToday && <span className="tag tag-today">Today</span>}
              {day.isMockDay && <span className="tag tag-mock">{day.date === win.focusDays[0] ? 'Final prep: role plays' : 'Mock interview day'}</span>}
            </h2>
            {!day.isPast && <span className="muted small">{day.capacity ? `~${day.capacity} min` : 'Off'}</span>}
          </div>
          {day.isPast ? (
            <p className="muted small">{STATUS_LABELS[day.status]}</p>
          ) : (
            <>
              <div className="chips" role="group" aria-label={`Status for ${prettyDate(day.date)}`}>
                {(Object.keys(STATUS_LABELS) as DayStatus[]).map((s) => (
                  <button key={s} className={`chip chip-sm ${day.status === s ? 'active' : ''}`} onClick={() => setStatus(day.date, s)}>
                    {STATUS_LABELS[s]}
                  </button>
                ))}
              </div>
              {day.items.length === 0 ? (
                <p className="muted small">Nothing scheduled.</p>
              ) : (
                <ul className="plan-items">
                  {day.items.map((i) => (
                    <li key={i.id}>
                      <label className="check-row">
                        <input type="checkbox" checked={done.has(i.id)} onChange={() => toggleItem(i.id)} />
                        <span>
                          {i.phase <= CURRENT_PHASE ? <Link to={i.route}>{i.title}</Link> : i.title}
                          <span className="step-meta">
                            ~{i.minutes} min · <DeviceTag device={i.device} />
                            {i.priority === 1 && <span className="tag tag-must">Must do</span>}
                            {i.phase > CURRENT_PHASE && <PhaseNote phase={i.phase} />}
                          </span>
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </section>
      ))}

      {finished.length > 0 && (
        <Card title={`Finished (${finished.length})`}>
          <ul className="plan-items">
            {finished.map((i) => (
              <li key={i.id}>
                <label className="check-row">
                  <input type="checkbox" checked onChange={() => toggleItem(i.id)} />
                  <span className="struck">{i.title}</span>
                </label>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
