import { Link } from 'react-router-dom';
import type { NavItem } from '../nav';

export default function ComingSoon({ item }: { item: NavItem }) {
  return (
    <div className="stack">
      <h1>
        <span aria-hidden>{item.icon}</span> {item.label}
      </h1>
      <p>{item.description}.</p>
      <p className="muted">This section arrives in Phase {item.phase}. Until then, flashcards and quizzes cover the same ground.</p>
      <div className="row">
        <Link className="btn" to="/cards/study?deck=deepjudge&n=15">
          Study DeepJudge flashcards
        </Link>
        <Link className="btn btn-secondary" to="/">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
