import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Ticket } from '../../content/tickets/types';
import { DECISIONS, bestPoints, ticketScore } from '../../lib/tickets';

export interface TicketResult {
  score: number;
  picks: number[];
  notePct: number;
}

const CHANNEL_ICON: Record<Ticket['channel'], string> = { Email: '✉️', Teams: '💬', Phone: '📞', Portal: '🎫' };

/** Works one ticket: three decisions, then a closing note compared with a model note. */
export default function TicketPlayer({ ticket, onDone, header }: { ticket: Ticket; onDone: (r: TicketResult) => void; header?: React.ReactNode }) {
  const [picks, setPicks] = useState<number[]>([]);
  const [step, setStep] = useState(0); // 0..2 decisions, 3 note, 4 done
  const [note, setNote] = useState('');
  const [compared, setCompared] = useState(false);
  const [checked, setChecked] = useState<boolean[]>(() => ticket.notePoints.map(() => false));
  const [result, setResult] = useState<TicketResult | null>(null);

  const d = DECISIONS[step];
  const chosen = d ? picks[step] : undefined;

  function finish() {
    const notePct = checked.filter(Boolean).length / ticket.notePoints.length;
    const r = { score: ticketScore(ticket, picks, notePct), picks, notePct };
    setResult(r);
    setStep(4);
    onDone(r);
  }

  return (
    <div className="stack">
      {header}
      <section className="card ticket-card">
        <div className="row-between">
          <span className="muted small">
            {CHANNEL_ICON[ticket.channel]} {ticket.channel} · {ticket.from.name}, {ticket.from.role} ({ticket.from.office})
          </span>
          {ticket.deepjudge && <span className="tag">DeepJudge</span>}
        </div>
        <h1 className="h-small">{ticket.subject}</h1>
        <p className="ticket-body">“{ticket.body}”</p>
        <p className="muted small">Fictional ticket for practice. Standard: first response within 24 hours (P1 within 15 minutes).</p>
      </section>

      <ol className="ticket-steps" aria-label="Progress">
        {[...DECISIONS.map((x) => x.label), 'Closing note'].map((label, i) => (
          <li key={label} className={i < step ? 'done' : i === step ? 'on' : ''}>
            {label}
          </li>
        ))}
      </ol>

      {d && (
        <section className="card">
          <h2 className="card-title">
            {step + 1}. {d.label}
          </h2>
          <div className="options" role="group" aria-label={d.label}>
            {ticket[d.key].map((c, i) => {
              let cls = 'option';
              if (chosen !== undefined) {
                if (c[1] === bestPoints(ticket[d.key])) cls += ' correct';
                else if (i === chosen) cls += ' wrong';
              }
              return (
                <button key={i} className={cls} disabled={chosen !== undefined} onClick={() => setPicks((p) => [...p.slice(0, step), i])}>
                  {c[0]}
                </button>
              );
            })}
          </div>
          {chosen !== undefined && (
            <div className={`feedback ${ticket[d.key][chosen][1] === 10 ? 'good' : 'bad'}`} role="status" style={{ marginTop: '0.75rem' }}>
              <strong>
                {ticket[d.key][chosen][1] === 10 ? 'Best answer.' : ticket[d.key][chosen][1] >= 5 ? 'Partly right.' : 'Not this one.'} +
                {ticket[d.key][chosen][1]} / 10
              </strong>
              <p>{ticket[d.key][chosen][2]}</p>
              {step === 0 && (
                <p className="small">
                  Correct triage: <strong>{ticket.category}</strong>, <strong>{ticket.priority}</strong>
                </p>
              )}
              <button className="btn" onClick={() => setStep(step + 1)}>
                {step < 2 ? 'Next decision' : 'Write the closing note'}
              </button>
            </div>
          )}
        </section>
      )}

      {step === 3 && (
        <section className="card">
          <h2 className="card-title">4. Closing note</h2>
          <p className="muted small">Write the note you’d put on the ticket: what happened, what you did, and what’s next. 💻 Easier on a laptop.</p>
          <textarea className="textarea" rows={6} value={note} onChange={(e) => setNote(e.target.value)} aria-label="Your closing note" />
          {!compared ? (
            <div className="row">
              <button className="btn" onClick={() => setCompared(true)}>
                Compare with the model note
              </button>
            </div>
          ) : (
            <div className="stack-sm" style={{ marginTop: '0.75rem' }}>
              <div className="callout callout-example">
                <span className="callout-title">Model note</span>
                <span>{ticket.modelNote}</span>
              </div>
              <p className="small">
                <strong>Tick what your note covered:</strong>
              </p>
              {ticket.notePoints.map((pt, i) => (
                <label key={pt} className="check-row">
                  <input type="checkbox" checked={checked[i]} onChange={() => setChecked((c) => c.map((x, j) => (j === i ? !x : x)))} /> {pt}
                </label>
              ))}
              <div className="row">
                <button className="btn" onClick={finish}>
                  Close the ticket
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {step === 4 && result && (
        <section className={`card feedback ${result.score >= 0.8 ? 'good' : 'bad'}`} role="status">
          <h2 className="card-title">Ticket closed: {Math.round(result.score * 100)}%</h2>
          {result.score < 0.8 && ticket.lessons.length > 0 && (
            <p className="small">
              Review:{' '}
              {ticket.lessons.map((l, i) => (
                <span key={l.route}>
                  {i > 0 && ', '}
                  <Link to={l.route}>{l.label}</Link>
                </span>
              ))}
            </p>
          )}
        </section>
      )}
    </div>
  );
}
