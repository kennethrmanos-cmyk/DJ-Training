import { useState } from 'react';
import { Link } from 'react-router-dom';
import { rolePlays } from '../../content/interview/roleplays';
import type { PrivateStar } from '../../content/interview/types';
import { useProgress } from '../../state/ProgressContext';
import { useSignedIn } from '../../state/useCards';
import { usePrivate } from '../../state/PrivateContent';
import { useInterviewer } from '../../state/useInterviewer';
import { loadMock, mockStepsDone, newMock, readiness, saveMock, type MockState } from '../../lib/mock';
import { rateDrill, starKey } from '../../lib/interview';
import { AREA_LABELS } from '../../lib/scoring';
import { MicButton, Rating, Timer, useCountdown } from '../../components/interview/DrillKit';
import { Card, DeviceTag, ProgressBar } from '../../components/ui';
import { useInterviewQuestions } from '../../state/useFirm';

function useMock(): [MockState | null, (m: MockState | null) => void] {
  const { progress, update } = useProgress();
  return [loadMock(progress), (m) => update((p) => saveMock(p, m))];
}

export default function MockDayPage() {
  const { progress } = useProgress();
  const who = useInterviewer();
  const allQs = useInterviewQuestions();
  const [mock, setMock] = useMock();
  const qIds = allQs.map((q) => q.id);

  function start() {
    if (mock && !window.confirm('Start a new mock interview day? Your current one will be replaced.')) return;
    setMock(newMock(rolePlays, qIds));
  }

  if (!mock) {
    return (
      <div className="stack">
        <Link to="/interview" className="back">
          ← Interview Prep
        </Link>
        <h1>Mock interview day</h1>
        <p>
          A full run-through shaped like the real interview: a one-on-one with {who === 'The interviewer' ? 'your future supervisor' : who},
          heavy on role plays and technical questions.
        </p>
        <ol className="lesson-list">
          <li>Warm-up: the 25-question certification exam (~20 min)</li>
          <li>Three role plays: an attorney, a paralegal and a manager (~25 min)</li>
          <li>Technical rapid-fire: 15 questions out loud (~10 min)</li>
          <li>Five timed interview questions, always including the tech-admin question (~15 min)</li>
        </ol>
        <p className="small muted">
          You can split it across two days (for example, the last two days before your interview): progress saves and syncs. You finish with a readiness score by area.{' '}
          <DeviceTag device="phone" />
        </p>
        <button className="btn" onClick={start}>
          Start my mock interview day
        </button>
      </div>
    );
  }

  const done = mockStepsDone(mock);
  const r = readiness(progress, mock);
  const rpTitle = (id: string) => rolePlays.find((x) => x.id === id)?.title ?? id;
  const check = (b: boolean) => <span className="mock-check">{b ? '✓' : '·'}</span>;

  return (
    <div className="stack">
      <Link to="/interview" className="back">
        ← Interview Prep
      </Link>
      <h1>Mock interview day</h1>
      <Card title="Your run-through">
        <ul className="plain mock-steps">
          <li>
            {check(done.exam)} <Link to="/learn/exam?mock=1">1. Certification exam (25 questions)</Link>
            {mock.exam && <span className="tag">{Math.round(mock.exam.pct * 100)}%</span>}
          </li>
          <li>
            {check(done.rolePlays)} 2. Role plays
            <ul className="plain sub">
              {mock.rolePlays.map((id) => (
                <li key={id}>
                  <Link to={`/interview/roleplay/${id}?mock=1`}>{rpTitle(id)}</Link>{' '}
                  {mock.rpScores[id] !== undefined && <span className="tag">{Math.round(mock.rpScores[id] * 100)}%</span>}
                </li>
              ))}
            </ul>
          </li>
          <li>
            {check(done.rapid)} <Link to="/interview/rapid?n=15&mock=1">3. Technical rapid-fire (15)</Link>
            {mock.rapid !== undefined && <span className="tag">{Math.round(mock.rapid * 100)}%</span>}
          </li>
          <li>
            {check(done.questions)} <Link to="/interview/mock/questions">4. Five timed interview questions</Link>{' '}
            <span className="small muted">
              {Object.keys(mock.ratings).length}/{mock.questions.length}
            </span>
          </li>
        </ul>
      </Card>

      <Card title={done.all ? 'Readiness score' : 'Readiness so far'}>
        <p className="big-number">{Math.round(r.overall * 100)}%</p>
        <ul className="tracks">
          {r.areas.map((a) => (
            <li key={a.area}>
              <div className="track-head">
                <span>{AREA_LABELS[a.area]}</span>
                <span className={`small ${a.score < 0.65 ? 'warn-text' : 'muted'}`}>
                  {Math.round(a.score * 100)}% · {a.note}
                </span>
              </div>
              <ProgressBar value={a.score} label={AREA_LABELS[a.area]} />
            </li>
          ))}
        </ul>
        <p className="small muted">
          Weighted toward interview skills and DeepJudge, since the interview is role plays and technical questions. Areas use your mock
          results plus everything you’ve practiced.
        </p>
      </Card>
      <button className="btn btn-secondary" onClick={start}>
        Start a new mock day
      </button>
    </div>
  );
}

export function MockQuestionsPage() {
  const { update } = useProgress();
  const [mock, setMock] = useMock();
  const allQs = useInterviewQuestions();
  const signedIn = useSignedIn();
  const remaining = mock ? mock.questions.filter((id) => mock.ratings[id] === undefined) : [];
  const id = remaining[0];
  const q = allQs.find((x) => x.id === id);
  const star = usePrivate<PrivateStar>(starKey(id ?? ''));
  const timer = useCountdown(120);
  const [answer, setAnswer] = useState('');
  const [rated, setRated] = useState<number | null>(null);

  if (!mock || !q) {
    return (
      <div className="stack">
        <h1>{mock ? 'All five answered ✓' : 'No mock day in progress'}</h1>
        <Link className="btn" to="/interview/mock">
          Back to mock interview day
        </Link>
      </div>
    );
  }

  function rate(n: number) {
    setRated(n);
    timer.stop();
  }

  function next() {
    const n = rated!;
    update((p) => rateDrill(p, q!.id, n, answer || undefined));
    setMock({ ...mock!, ratings: { ...mock!.ratings, [q!.id]: n } });
    setRated(null);
    setAnswer('');
    timer.reset();
  }

  const num = mock.questions.length - remaining.length + 1;
  return (
    <div className="stack">
      <div className="row-between">
        <span className="small muted">
          Question {num} of {mock.questions.length}
        </span>
        <Timer left={timer.left} />
      </div>
      <h1 className="h-small">{q.question}</h1>
      {rated === null ? (
        <section className="card">
          {!timer.running && (
            <button className="btn" onClick={timer.start}>
              {timer.left === 120 ? 'Start 2-minute timer' : 'Resume'}
            </button>
          )}
          <p className="muted small">Answer out loud as if you were in the room. Type or dictate notes if it helps.</p>
          <textarea className="textarea" rows={5} value={answer} onChange={(e) => setAnswer(e.target.value)} aria-label="Your answer" />
          <MicButton onText={(t) => setAnswer((a) => (a ? `${a} ${t}` : t))} />
          <Rating value={null} onChange={rate} />
        </section>
      ) : (
        <>
          {signedIn && star ? (
            <section className="card">
              <h2 className="card-title">Your answer outline 🔒</h2>
              {star.situation && <p><strong>Situation:</strong> {star.situation}</p>}
              {star.task && <p><strong>Task:</strong> {star.task}</p>}
              {star.action && <p><strong>Action:</strong> {star.action}</p>}
              {star.result && <p><strong>Result:</strong> {star.result}</p>}
              {star.points && <ul className="plain">{star.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>}
            </section>
          ) : null}
          <section className="card">
            <h2 className="card-title">Model outline</h2>
            <ul className="plain">{q.outline.map((o) => <li key={o}>{o}</li>)}</ul>
          </section>
          <button className="btn" onClick={next}>
            {remaining.length > 1 ? 'Next question' : 'Finish'}
          </button>
        </>
      )}
    </div>
  );
}
