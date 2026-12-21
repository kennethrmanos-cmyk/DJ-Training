import { Link } from 'react-router-dom';
import { useProgress } from '../../state/ProgressContext';
import { levelModules } from '../../content';
import { moduleRoute, moduleStatus } from '../../lib/academy';
import { getEntry } from '../../lib/progress';
import { EXAM_BADGE, EXAM_QUIZ } from '../../lib/mock';
import { Card, DeviceTag, ProgressBar } from '../../components/ui';

export default function LearnPage() {
  const { progress } = useProgress();
  const exam = getEntry(progress, 'quizzes', EXAM_QUIZ);
  const certified = !!getEntry(progress, 'badges', EXAM_BADGE);
  return (
    <div className="stack">
      <h1>Learning path</h1>
      <p className="muted">
        Levels 1–4 cover the world around DeepJudge: insurance defense, the tech stack, Tier 1 support, and admin and adoption. Each level
        ends with a checkpoint quiz (80% earns the badge and unlocks the level recap). The DeepJudge deep dive is the{' '}
        <Link to="/academy">Academy</Link>. <DeviceTag device="phone" />
      </p>
      {levelModules.map((m) => {
        const s = moduleStatus(progress, m);
        return (
          <Link key={m.id} to={moduleRoute(m)} className="card module-card">
            <div className="track-head">
              <span className="module-num">Level {m.number}</span>
              {s.complete ? <span className="tag tag-badge">🏅 Complete</span> : s.quizBest !== null ? <span className="tag tag-soon">Checkpoint {Math.round(s.quizBest * 100)}%</span> : null}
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
      <Card className="module-card" title={<><span className="module-num">Level 5</span><br />Interview ready</>}>
        <ul className="plain">
          <li>
            <Link to="/learn/exam">Final 25-question certification exam</Link>{' '}
            {certified ? <span className="tag tag-badge">🏅 Certified</span> : exam ? <span className="tag">Best {Math.round(exam.best * 100)}%</span> : null}
            <div className="small muted">Mixes questions from the Academy and every level. 80% passes.</div>
          </li>
          <li>
            <Link to="/interview">Interview Prep</Link>: role plays, technical rapid-fire, question bank, pitch, 30-60-90 plan, questions to ask
          </li>
          <li>
            <Link to="/interview/mock">Mock interview day</Link>: a full run-through with a readiness score
          </li>
        </ul>
      </Card>
    </div>
  );
}
