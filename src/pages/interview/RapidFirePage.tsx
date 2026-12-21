import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { rapidFire } from '../../content/interview/rapidfire';
import { RAPID_TOPICS, type RapidQuestion, type RapidTopic } from '../../content/interview/types';
import { useProgress } from '../../state/ProgressContext';
import { loadRapidMissed, rapidScore, recordRapid, RAPID_QUIZ } from '../../lib/roleplay';
import { loadMock, saveMock } from '../../lib/mock';
import { markStepDone } from '../../lib/activity';
import { getEntry } from '../../lib/progress';
import { shuffle } from '../../lib/flashQuiz';
import { Timer, useCountdown } from '../../components/interview/DrillKit';
import { Card, DeviceTag, ProgressBar } from '../../components/ui';

const SECONDS = 30;

export default function RapidFirePage() {
  const [params] = useSearchParams();
  const n = Number(params.get('n')) || 0;
  if (!n) return <RapidMenu />;
  return <RapidRound key={params.toString()} />;
}

function RapidMenu() {
  const { progress } = useProgress();
  const rec = getEntry(progress, 'quizzes', RAPID_QUIZ);
  const missed = loadRapidMissed(progress);
  const topics = Object.keys(RAPID_TOPICS) as RapidTopic[];
  return (
    <div className="stack">
      <Link to="/interview" className="back">
        ← Interview Prep
      </Link>
      <h1>Technical rapid-fire</h1>
      <p className="muted">
        {rapidFire.length} short technical questions. Answer each out loud in about {SECONDS} seconds, then compare with the model answer and
        mark yourself honestly. <DeviceTag device="phone" />
      </p>
      {rec && (
        <Card>
          <div className="track-head small">
            <span>Last round {Math.round(rec.last * 100)}% · best {Math.round(rec.best * 100)}%</span>
            <span>{missed.length} to practice</span>
          </div>
          <ProgressBar value={rec.best} label="Best rapid-fire round" />
        </Card>
      )}
      <Card title="Start a round">
        <div className="row">
          <Link className="btn" to="/interview/rapid?n=10">
            10 mixed questions
          </Link>
          <Link className="btn btn-secondary" to={`/interview/rapid?n=${rapidFire.length}`}>
            All {rapidFire.length}
          </Link>
          {missed.length > 0 && (
            <Link className="btn btn-secondary" to="/interview/rapid?n=99&missed=1">
              Only the {missed.length} I missed
            </Link>
          )}
        </div>
      </Card>
      <Card title="By topic">
        <ul className="plain">
          {topics.map((t) => (
            <li key={t}>
              <Link to={`/interview/rapid?n=99&topic=${t}`}>{RAPID_TOPICS[t]}</Link>{' '}
              <span className="small muted">({rapidFire.filter((q) => q.topic === t).length})</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

function pickRound(params: URLSearchParams, missed: string[]): RapidQuestion[] {
  const n = Number(params.get('n')) || 10;
  const topic = params.get('topic');
  let pool = rapidFire;
  if (topic) pool = pool.filter((q) => q.topic === topic);
  if (params.get('missed') === '1') pool = pool.filter((q) => missed.includes(q.id));
  return shuffle(pool).slice(0, n);
}

function RapidRound() {
  const [params] = useSearchParams();
  const mock = params.get('mock') === '1';
  const { progress, update } = useProgress();
  const [questions] = useState(() => pickRound(params, loadRapidMissed(progress)));
  const [pos, setPos] = useState(0);
  const [shown, setShown] = useState(false);
  const [marks, setMarks] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);
  const timer = useCountdown(SECONDS);
  const q = questions[pos];

  // Start the clock on each new question. Braces matter (no implicit return).
  useEffect(() => {
    timer.reset();
    timer.start();
  }, [pos]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!questions.length) {
    return (
      <div className="stack">
        <h1>Nothing to practice</h1>
        <Link to="/interview/rapid">Back to rapid-fire</Link>
      </div>
    );
  }

  function mark(v: number) {
    const next = { ...marks, [q.id]: v };
    setMarks(next);
    setShown(false);
    if (pos + 1 < questions.length) {
      setPos(pos + 1);
      return;
    }
    timer.stop();
    setFinished(true);
    const score = rapidScore(next);
    update((p) => {
      let n = recordRapid(p, next);
      if (mock) {
        const m = loadMock(n);
        if (m) n = saveMock(n, { ...m, rapid: score });
      }
      return markStepDone(n, params.get('step'));
    });
  }

  if (finished) {
    const score = rapidScore(marks);
    const weak = questions.filter((x) => (marks[x.id] ?? 0) < 1);
    return (
      <div className="stack">
        <h1>{Math.round(score * 100)}%</h1>
        <ProgressBar value={score} label="Rapid-fire score" />
        {weak.length > 0 && (
          <section className="card">
            <h2 className="card-title">Say these again</h2>
            <ul className="plain">
              {weak.map((x) => (
                <li key={x.id}>
                  <strong>{x.question}</strong>
                  <br />
                  <span className="small">{x.answer}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
        <div className="row">
          <Link className="btn" to={mock ? '/interview/mock' : '/interview/rapid'}>
            {mock ? 'Back to mock interview day' : 'Rapid-fire menu'}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="stack">
      <div className="row-between">
        <span className="small muted">
          {pos + 1} / {questions.length} · {RAPID_TOPICS[q.topic]}
        </span>
        <Timer left={timer.left} />
      </div>
      <ProgressBar value={pos / questions.length} label="Round progress" />
      <section className="card">
        <h1 className="h-small question">{q.question}</h1>
        <p className="small muted">Answer out loud now, in about {SECONDS} seconds.</p>
      </section>
      {!shown ? (
        <button
          className="btn"
          onClick={() => {
            timer.stop();
            setShown(true);
          }}
        >
          Show the model answer
        </button>
      ) : (
        <>
          <section className="card callout-example">
            <p>{q.answer}</p>
            <p className="small">
              <strong>Did you hit:</strong> {q.keys.join(' · ')}
            </p>
          </section>
          <div className="rating" role="group" aria-label="How did you do?">
            <button onClick={() => mark(1)}>✓ Got it</button>
            <button onClick={() => mark(0.5)}>≈ Partly</button>
            <button onClick={() => mark(0)}>✗ Missed</button>
          </div>
        </>
      )}
    </div>
  );
}
