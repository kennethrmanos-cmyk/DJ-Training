import { Link, useParams, useSearchParams } from 'react-router-dom';
import { tickets } from '../../content/tickets/tickets';
import { useProgress } from '../../state/ProgressContext';
import { recordTicket } from '../../lib/tickets';
import { markStepDone } from '../../lib/activity';
import TicketPlayer from '../../components/tickets/TicketPlayer';

export default function TicketRoute() {
  const { id } = useParams();
  return <TicketPage key={id} />;
}

function TicketPage() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const { update } = useProgress();
  const idx = tickets.findIndex((t) => t.id === id);
  const t = tickets[idx];
  if (!t) {
    return (
      <div className="stack">
        <h1>Ticket not found</h1>
        <Link to="/tickets">Back to the Ticket Desk</Link>
      </div>
    );
  }
  const next = tickets[idx + 1];
  return (
    <div className="stack">
      <TicketPlayer
        ticket={t}
        header={
          <div className="row-between">
            <span className="muted small">
              Free practice · ticket {idx + 1} of {tickets.length}
            </span>
            <Link to="/tickets" className="small">
              ← Ticket Desk
            </Link>
          </div>
        }
        onDone={(r) => update((p) => markStepDone(recordTicket(p, t.id, r.score), params.get('step')))}
      />
      {next && (
        <Link className="btn btn-secondary" to={`/tickets/t/${next.id}`}>
          Next ticket →
        </Link>
      )}
    </div>
  );
}
