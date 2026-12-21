import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { tickets } from "../../content/tickets/tickets";
import type { Ticket } from "../../content/tickets/types";
import { useProgress } from "../../state/ProgressContext";
import { getEntry, setEntry } from "../../lib/progress";
import {
  RESPONSE_TARGET,
  buildShift,
  clockLabel,
  completeTicket,
  loadShift,
  nextArrival,
  openTicket,
  queue,
  recordTicket,
  reportCard,
  saveShift,
  waitForNext,
  type ShiftState,
} from "../../lib/tickets";
import { clearResume, markStepDone, setResume } from "../../lib/activity";
import TicketPlayer from "../../components/tickets/TicketPlayer";
import { ProgressBar } from "../../components/ui";

const byId = Object.fromEntries(tickets.map((t) => [t.id, t])) as Record<
  string,
  Ticket
>;
const ROUTE = "/tickets/shift";
export const SHIFT_BADGE = "badge-first-shift";

export default function ShiftPage() {
  const { progress, update } = useProgress();
  const [params] = useSearchParams();
  const saved = loadShift(progress);
  const [active, setActive] = useState<string | null>(null);
  const [justDone, setJustDone] = useState<string | null>(null);

  const shift = saved;
  const card = useMemo(
    () => (shift?.finished ? reportCard(shift, byId) : null),
    [shift],
  );

  function persist(
    s: ShiftState | null,
    extra?: (p: typeof progress) => typeof progress,
  ) {
    update((p) => {
      let n = saveShift(p, s);
      if (extra) n = extra(n);
      return n;
    });
  }

  function start() {
    const s = buildShift(
      tickets,
      (id) => getEntry(progress, "tickets", id)?.best ?? 0,
    );
    persist(s, (p) => setResume(p, ROUTE, "Ticket Desk shift"));
    setActive(null);
  }

  if (!shift || (shift.finished && !card)) {
    return (
      <div className="stack">
        <h1>Clock in</h1>
        <p>
          Your shift runs on a simulated clock from 8:30 AM to 5:00 PM. Each
          ticket you work takes about 40 minutes of shift time, so tickets pile
          up: pick the most urgent one first.
        </p>
        <button className="btn" onClick={start}>
          Start my shift
        </button>
        <Link to="/tickets">← Ticket Desk</Link>
      </div>
    );
  }

  if (card) {
    return (
      <div className="stack">
        <h1>End-of-shift report card</h1>
        <section className="card">
          <h2 className="card-title">
            Shift score: {Math.round(card.score * 100)}%
          </h2>
          <ProgressBar value={card.score} label="Shift score" />
          <p>
            {card.handled} tickets handled. Average handling quality{" "}
            {Math.round(card.avgQuality * 100)}%. Closing notes{" "}
            {Math.round(card.noteAvg * 100)}%.
            {card.p1Skipped > 0 &&
              ` You opened another ticket while a P1 was waiting ${card.p1Skipped} time${card.p1Skipped > 1 ? "s" : ""} (−5% each).`}
          </p>
        </section>
        <section className="card">
          <h2 className="card-title">What you did well</h2>
          {card.strengths.length ? (
            <ul className="plain">
              {card.strengths.map((s) => (
                <li key={s}>✅ {s}</li>
              ))}
            </ul>
          ) : (
            <p className="muted">
              Keep practicing: replay the tickets below in Free practice.
            </p>
          )}
        </section>
        <section className="card">
          <h2 className="card-title">Response times</h2>
          <ul className="plain">
            {card.responses.map((r) => (
              <li key={r.id}>
                {r.met ? "✅" : "⚠️"}{" "}
                <span className={`tag tag-${r.priority.toLowerCase()}`}>
                  {r.priority}
                </span>{" "}
                {r.subject}: waited {r.waited} min (target{" "}
                {RESPONSE_TARGET[r.priority] >= 1440
                  ? "24 hours"
                  : `${RESPONSE_TARGET[r.priority]} min`}
                )
              </li>
            ))}
          </ul>
        </section>
        {card.review.length > 0 && (
          <section className="card">
            <h2 className="card-title">To review</h2>
            <ul className="plain">
              {[...new Set(card.review.map((r) => r.subject))].map(
                (subject) => {
                  const items = card.review.filter(
                    (r) => r.subject === subject,
                  );
                  return (
                    <li key={subject}>
                      <strong>{subject}</strong>
                      <ul className="plain">
                        {items.map((r) => (
                          <li key={r.decision} className="small">
                            {r.decision}: best answer was “{r.best}”
                          </li>
                        ))}
                      </ul>
                      {items[0].lessons.map((l) => (
                        <Link key={l.route} to={l.route} className="small">
                          {l.label}{" "}
                        </Link>
                      ))}
                    </li>
                  );
                },
              )}
            </ul>
          </section>
        )}
        <div className="row">
          <button className="btn" onClick={start}>
            Start another shift
          </button>
          <Link className="btn btn-secondary" to="/tickets">
            Ticket Desk
          </Link>
        </div>
      </div>
    );
  }

  const s = shift;
  const q = queue(s, byId);
  const doneCount = s.tickets.filter((t) => t.done).length;
  const nextAt = nextArrival(s);

  if (active) {
    const t = byId[active];
    return (
      <div className="stack">
        <TicketPlayer
          key={active}
          ticket={t}
          header={
            <div className="row-between">
              <span className="muted small">
                🕘 {clockLabel(s.clock)} · ticket {doneCount + 1} of{" "}
                {s.tickets.length}
              </span>
              <button
                className="link-btn small"
                onClick={() => setActive(null)}
              >
                ← Queue
              </button>
            </div>
          }
          onDone={(r) => {
            const next = completeTicket(s, active, r);
            setJustDone(active);
            persist(next, (p) => {
              let n = recordTicket(p, active, r.score);
              if (next.finished) {
                n = setEntry(n, "badges", SHIFT_BADGE, true);
                n = clearResume(n, ROUTE);
                n = markStepDone(n, params.get("step"));
              }
              return n;
            });
          }}
        />
        {justDone === active && (
          <button className="btn" onClick={() => setActive(null)}>
            Back to the queue
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="stack">
      <div className="row-between">
        <h1>🕘 {clockLabel(s.clock)}</h1>
        <Link to="/tickets" className="small">
          ← Ticket Desk
        </Link>
      </div>
      <ProgressBar
        value={doneCount / s.tickets.length}
        label="Tickets handled"
      />
      <p className="muted small">
        {doneCount} of {s.tickets.length} handled
        {justDone ? ` · last closed: ${byId[justDone].subject}` : ""}.
      </p>
      <section className="card">
        <h2 className="card-title">Queue ({q.length})</h2>
        {q.length === 0 ? (
          <div>
            <p className="muted">Queue is clear.</p>
            {nextAt !== null && (
              <button className="btn" onClick={() => persist(waitForNext(s))}>
                Next ticket arrives at {clockLabel(nextAt)}: skip ahead
              </button>
            )}
          </div>
        ) : (
          <ul className="plain ticket-queue">
            {[...q]
              .sort((a, b) => a.arrives - b.arrives)
              .map((st) => {
                const t = byId[st.id];
                const waited = s.clock - st.arrives;
                return (
                  <li key={st.id}>
                    <button
                      className="ticket-row"
                      onClick={() => {
                        persist(openTicket(s, st.id, byId));
                        setActive(st.id);
                      }}
                    >
                      <span className="row-between">
                        <span>
                          <strong>{t.subject}</strong>
                        </span>
                        <span className="small muted">
                          {st.openedAt !== undefined ? "opened · " : ""}
                          waiting {waited} min
                        </span>
                      </span>
                      <span className="muted small">
                        {t.from.name}, {t.from.role} ({t.from.office}) · arrived{" "}
                        {clockLabel(st.arrives)}
                      </span>
                    </button>
                  </li>
                );
              })}
          </ul>
        )}
      </section>
      <p className="muted small">
        Tickets are listed in arrival order, without a priority: read them and
        work the most urgent first. A P1 has a 15-minute response target.
      </p>
      <button
        className="link-btn small"
        onClick={() => {
          if (
            window.confirm(
              "End this shift and start over? Tickets you finished still count.",
            )
          )
            start();
        }}
      >
        Restart shift
      </button>
    </div>
  );
}
