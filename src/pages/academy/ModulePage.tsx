import { Link } from 'react-router-dom';
import { useProgress } from '../../state/ProgressContext';
import { getEntry } from '../../lib/progress';
import { lessonRoute, moduleStatus } from '../../lib/academy';
import { Card, ProgressBar } from '../../components/ui';
import { Inline } from '../../components/Blocks';
import { useModuleParam } from './useModule';

export default function ModulePage() {
  const m = useModuleParam();
  const { progress } = useProgress();
  if (!m) return <NotFound />;
  const s = moduleStatus(progress, m);

  return (
    <div className="stack">
      <Link to="/academy" className="back">
        ← Academy
      </Link>
      <div>
        <span className="module-num">Module {m.number}</span>
        <h1>{m.title}</h1>
        <p className="muted">{m.summary}</p>
      </div>

      <Card title="Lessons">
        <ProgressBar value={s.lessonsDone / s.lessonsTotal} label="Lessons read" />
        <ul className="lesson-links">
          {m.lessons.map((l, i) => {
            const done = getEntry(progress, 'lessons', l.id) === true;
            return (
              <li key={l.id}>
                <Link to={lessonRoute(m, l.id)} className={`step-link ${done ? 'is-done' : ''}`}>
                  <span className="check">{done ? '✓' : i + 1}</span>
                  <span className="step-body">
                    <span>{l.title}</span>
                    <span className="step-meta">~{l.minutes} min</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Card>

      <Card title="Quiz">
        <p className="small">
          5 questions with an explanation for each. 80% earns the module badge. Retake any time; your best score counts.
        </p>
        {s.quizBest !== null && (
          <p className="small">
            Best score: <strong>{Math.round(s.quizBest * 100)}%</strong> {s.passed ? '🏅 Passed' : '(80% to pass)'}
          </p>
        )}
        <Link className="btn" to={`/academy/${m.id}/quiz`}>
          {s.quizBest === null ? 'Take the quiz' : 'Retake the quiz'}
        </Link>
      </Card>

      <Card title="Explain it back">
        <p className="small">{m.explainBack.prompt}</p>
        <Link className="btn btn-secondary" to={`/academy/${m.id}/explain`}>
          {s.explained ? 'Review my answer' : 'Answer in my own words'}
        </Link>
      </Card>

      <Card title="Module recap">
        {s.passed ? (
          <ul className="lesson-list">
            {m.recap.map((r, i) => (
              <li key={i}>
                <Inline text={r} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted small">Pass the quiz to unlock a one-page recap to review before the interview.</p>
        )}
      </Card>
    </div>
  );
}

export function NotFound() {
  return (
    <div className="stack">
      <h1>Not found</h1>
      <Link to="/academy" className="btn">
        Back to the Academy
      </Link>
    </div>
  );
}
