import { Link } from 'react-router-dom';
import { interviewQuestions } from '../../content/interview/questions';
import { CATEGORY_LABELS, type QuestionCategory } from '../../content/interview/types';
import { explainer, demoScript } from '../../content/interview/drills';
import { useProgress } from '../../state/ProgressContext';
import { useSignedIn } from '../../state/useCards';
import { ratingFor } from '../../lib/interview';
import { Card, DeviceTag, ProgressBar } from '../../components/ui';
import { rolePlays } from '../../content/interview/roleplays';
import { rapidFire } from '../../content/interview/rapidfire';
import { rolePlayBest, RAPID_QUIZ } from '../../lib/roleplay';
import { getEntry } from '../../lib/progress';
import { loadMock, mockStepsDone } from '../../lib/mock';
import { useInterviewer } from '../../state/useInterviewer';
import { PITCH_DRILL } from './PitchPage';

export default function InterviewPage() {
  const { progress } = useProgress();
  const signedIn = useSignedIn();
  const qs = interviewQuestions.filter((q) => signedIn || !q.firmOnly);
  const rated = qs.filter((q) => ratingFor(progress, q.id) !== null).length;
  const ready = qs.filter((q) => (ratingFor(progress, q.id) ?? 0) >= 4).length;
  const cats = Object.keys(CATEGORY_LABELS) as QuestionCategory[];
  const who = useInterviewer();
  const rpPlayed = rolePlays.filter((r) => rolePlayBest(progress, r.id) !== null).length;
  const rapid = getEntry(progress, 'quizzes', RAPID_QUIZ);
  const mock = loadMock(progress);
  const mockDone = mock ? mockStepsDone(mock).all : false;
  const stars = (id: string) => {
    const r = ratingFor(progress, id);
    return r === null ? null : <span className={`tag ${r >= 4 ? 'tag-done' : ''}`}>{'★'.repeat(r)}</span>;
  };

  return (
    <div className="stack">
      <h1>Interview Prep</h1>
      {!signedIn && (
        <p className="callout callout-tip small">
          Signed out, each question shows why they ask it, a tip and a generic outline. Sign in to see your own answer outlines.
        </p>
      )}
      <Card title="The interview format">
        <p className="small">
          A one-on-one with {who === 'The interviewer' ? 'your future supervisor' : who}: expect <strong>role plays</strong> and{' '}
          <strong>specific technical questions</strong>, no hands-on skills test. Practice those most.
        </p>
      </Card>

      <Card title="Practice like the real thing">
        <ul className="plain">
          <li>
            <Link to="/interview/roleplays">🎭 Role plays</Link> <span className="small muted">({rpPlayed}/{rolePlays.length} played)</span>
            <div className="small muted">{who} plays a frustrated attorney, a confused paralegal or a manager.</div>
          </li>
          <li>
            <Link to="/interview/rapid">⚡ Technical rapid-fire</Link>{' '}
            <span className="small muted">({rapidFire.length} questions{rapid ? `, best ${Math.round(rapid.best * 100)}%` : ''})</span>
            <div className="small muted">DeepJudge, iManage security, SSO/Entra, indexing, CoCounsel, ticketing. Answer out loud.</div>
          </li>
          <li>
            <Link to="/interview/q/iq-tech-admin-gap">🎯 “You don’t do much tech admin today”</Link> {stars('iq-tech-admin-gap')}
            <div className="small muted">The concern to answer head-on. Practice it until it’s a 5.</div>
          </li>
          <li>
            <Link to="/interview/mock">🏁 Mock interview day</Link>{' '}
            {mock && <span className="small muted">({mockDone ? 'complete' : 'in progress'})</span>}
          </li>
        </ul>
      </Card>

      <Card title="Your story">
        <ul className="plain">
          <li>
            <Link to="/interview/pitch">“Why this role” pitch builder</Link> {stars(PITCH_DRILL)}
          </li>
          <li>
            <Link to="/interview/plan">30-60-90 day plan</Link>
          </li>
          <li>
            <Link to="/interview/ask">Questions to ask</Link>
          </li>
        </ul>
      </Card>

      <Card title="Drills">
        <ul className="plain">
          <li>
            <Link to="/interview/explainer">60-second explainer: DeepJudge for a 30-year partner</Link> {stars(explainer.id)}
          </li>
          <li>
            <Link to="/interview/demo">5-minute DeepJudge demo script</Link> {stars(demoScript.id)}
          </li>
        </ul>
        <DeviceTag device="phone" />
      </Card>

      <Card title={`Question bank (${rated} / ${qs.length} practiced, ${ready} rated 4+)`}>
        <p className="muted small">Read the question, answer out loud or in writing against a 2-minute timer, rate yourself, then compare with the outline.</p>
        <ProgressBar value={qs.length ? ready / qs.length : 0} label="Questions rated 4 or 5" />
        {cats.map((c) => {
          const list = qs.filter((q) => q.category === c);
          if (!list.length) return null;
          return (
            <div key={c}>
              <h3 className="h-small">{CATEGORY_LABELS[c]}</h3>
              <ul className="plain">
                {list.map((q) => (
                  <li key={q.id}>
                    <Link to={`/interview/q/${q.id}`}>{q.question}</Link> {q.deepjudge && <span className="tag">DeepJudge</span>} {stars(q.id)}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </Card>
    </div>
  );
}
