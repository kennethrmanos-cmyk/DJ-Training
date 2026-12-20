import { Link } from 'react-router-dom';
import { NAV } from '../nav';
import { CURRENT_PHASE } from '../content';
import { PhaseNote } from '../components/ui';

export default function MorePage() {
  return (
    <div className="stack">
      <h1>Everything</h1>
      <ul className="more-list">
        {NAV.map((n) => (
          <li key={n.path}>
            <Link to={n.path} className="more-link">
              <span className="more-icon" aria-hidden>
                {n.icon}
              </span>
              <span>
                <strong>{n.label}</strong>
                <span className="muted small block">{n.description}</span>
              </span>
              {n.phase > CURRENT_PHASE && <PhaseNote phase={n.phase} />}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
