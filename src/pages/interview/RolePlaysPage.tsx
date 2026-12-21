import { Link } from 'react-router-dom';
import { rolePlays } from '../../content/interview/roleplays';
import { CHARACTER_LABELS, type RolePlay } from '../../content/interview/types';
import { useProgress } from '../../state/ProgressContext';
import { useInterviewer } from '../../state/useInterviewer';
import { rolePlayBest } from '../../lib/roleplay';
import { Card, DeviceTag, ProgressBar } from '../../components/ui';

export default function RolePlaysPage() {
  const { progress } = useProgress();
  const who = useInterviewer();
  const played = rolePlays.filter((r) => rolePlayBest(progress, r.id) !== null).length;
  const strong = rolePlays.filter((r) => (rolePlayBest(progress, r.id) ?? 0) >= 0.8).length;
  const chars = Object.keys(CHARACTER_LABELS) as RolePlay['character'][];
  return (
    <div className="stack">
      <Link to="/interview" className="back">
        ← Interview Prep
      </Link>
      <h1>Role plays</h1>
      <p className="muted">
        {who} plays a frustrated attorney, a confused paralegal or a manager. Say your answer out loud (or type it), then pick the reply closest
        to yours. Weak replies make the conversation harder. <DeviceTag device="phone" />
      </p>
      <Card>
        <div className="track-head small">
          <span>
            {played}/{rolePlays.length} played · {strong} at 80%+
          </span>
        </div>
        <ProgressBar value={strong / rolePlays.length} label="Role plays at 80% or better" />
      </Card>
      {chars.map((c) => (
        <Card key={c} title={CHARACTER_LABELS[c]}>
          <ul className="plain">
            {rolePlays
              .filter((r) => r.character === c)
              .map((r) => {
                const best = rolePlayBest(progress, r.id);
                return (
                  <li key={r.id}>
                    <Link to={`/interview/roleplay/${r.id}`}>{r.title}</Link>{' '}
                    {r.ticketId && <span className="tag">From the Ticket Desk</span>}{' '}
                    {best !== null && <span className={`tag ${best >= 0.8 ? 'tag-done' : ''}`}>{Math.round(best * 100)}%</span>}
                  </li>
                );
              })}
          </ul>
        </Card>
      ))}
    </div>
  );
}
