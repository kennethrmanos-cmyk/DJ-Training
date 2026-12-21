import { Link } from 'react-router-dom';
import { tickets } from '../../content/tickets/tickets';
import { useProgress } from '../../state/ProgressContext';
import { getEntry } from '../../lib/progress';
import { loadShift } from '../../lib/tickets';
import { Card, DeviceTag, ProgressBar } from '../../components/ui';

export default function TicketDeskPage() {
  const { progress } = useProgress();
  const shift = loadShift(progress);
  const inProgress = shift && !shift.finished;
  const mastered = tickets.filter((t) => (getEntry(progress, 'tickets', t.id)?.best ?? 0) >= 0.8).length;
  const dj = tickets.filter((t) => t.deepjudge).length;

  return (
    <div className="stack">
      <h1>Ticket Desk</h1>
      <p>
        A simulated day of Tier 1 support. Tickets arrive on a clock from 8:30 to 5:00. For each one you choose the category and priority, your first
        action, and whether to resolve, escalate or route it, then write a closing note. All tickets are fictional.
      </p>

      <Card title="Clock in for a shift">
        <p className="muted small">
          8 tickets, at least 70% DeepJudge. Work P1s first: response targets are 15 minutes for P1, 1 hour for P2, and 24 hours for everything else.
          About 35 minutes.
        </p>
        <DeviceTag device="laptop" />
        <div className="row">
          <Link className="btn" to="/tickets/shift">
            {inProgress ? 'Continue my shift' : 'Clock in'}
          </Link>
        </div>
      </Card>

      <Card title={`Free practice (${mastered} / ${tickets.length} at 80%+)`}>
        <p className="muted small">
          Replay any ticket on its own. {dj} of {tickets.length} are DeepJudge tickets.
        </p>
        <ProgressBar value={mastered / tickets.length} label="Tickets mastered" />
        <ul className="plain">
          {tickets.map((t) => {
            const best = getEntry(progress, 'tickets', t.id)?.best;
            return (
              <li key={t.id}>
                <Link to={`/tickets/t/${t.id}`}>{t.subject}</Link>{' '}
                {best !== undefined && <span className={`tag ${best >= 0.8 ? 'tag-done' : ''}`}>Best {Math.round(best * 100)}%</span>}
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}
