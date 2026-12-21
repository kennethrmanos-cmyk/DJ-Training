import { Link } from 'react-router-dom';
import { useProgress } from '../../state/ProgressContext';
import { academyModules, academyUpcoming } from '../../content';
import { moduleStatus } from '../../lib/academy';
import { Card, DeviceTag, PhaseNote, ProgressBar } from '../../components/ui';

export default function AcademyPage() {
  const { progress } = useProgress();
  return (
    <div className="stack">
      <h1>DeepJudge Academy</h1>
      <p className="muted">
        Beginner to power user, admin and trainer. Each module has short lessons (5–7 minutes), a 5-question quiz (80% earns the
        badge) and an “explain it back” drill. <DeviceTag device="phone" />
      </p>
      {academyModules.map((m) => {
        const s = moduleStatus(progress, m);
        return (
          <Link key={m.id} to={`/academy/${m.id}`} className="card module-card">
            <div className="track-head">
              <span className="module-num">Module {m.number}</span>
              {s.complete ? <span className="tag tag-badge">🏅 Complete</span> : s.quizBest !== null ? <span className="tag tag-soon">Quiz {Math.round(s.quizBest * 100)}%</span> : null}
            </div>
            <h2 className="card-title">{m.title}</h2>
            <p className="small muted">{m.summary}</p>
            <div className="track-head small">
              <span>
                {s.lessonsDone}/{s.lessonsTotal} lessons
              </span>
            </div>
            <ProgressBar value={s.lessonsDone / s.lessonsTotal} label={`${m.title} lessons read`} />
          </Link>
        );
      })}
      {academyUpcoming.map((u) => (
        <Card key={u.number} className="module-card upcoming">
          <div className="track-head">
            <span className="module-num">Module {u.number}</span>
            <PhaseNote phase={u.phase} />
          </div>
          <h2 className="card-title">{u.title}</h2>
        </Card>
      ))}
    </div>
  );
}
