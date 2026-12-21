import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { interviewQuestions } from '../../content/interview/questions';
import { CATEGORY_LABELS, type PrivateStar } from '../../content/interview/types';
import { useProgress } from '../../state/ProgressContext';
import { useSignedIn } from '../../state/useCards';
import { usePrivate } from '../../state/PrivateContent';
import { answerKey, rateDrill, ratingFor, starKey } from '../../lib/interview';
import { getEntry } from '../../lib/progress';
import { markStepDone } from '../../lib/activity';
import { MicButton, Rating, Timer, useCountdown } from '../../components/interview/DrillKit';

export default function QuestionRoute() {
  const { id } = useParams();
  return <QuestionDrill key={id} />;
}

function QuestionDrill() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const { progress, update } = useProgress();
  const signedIn = useSignedIn();
  const visible = interviewQuestions.filter((q) => signedIn || !q.firmOnly);
  const idx = visible.findIndex((q) => q.id === id);
  const q = visible[idx];
  const star = usePrivate<PrivateStar>(starKey(id ?? ''));
  const timer = useCountdown(120);
  const [answer, setAnswer] = useState(() => (id ? getEntry(progress, 'notes', answerKey(id)) ?? '' : ''));
  const [phase, setPhase] = useState<'answer' | 'rate' | 'review'>('answer');
  const [rating, setRating] = useState<number | null>(id ? ratingFor(progress, id) : null);

  if (!q) {
    return (
      <div className="stack">
        <h1>Question not found</h1>
        <p>{!signedIn && 'This question may only show when you’re signed in.'}</p>
        <Link to="/interview">Back to Interview Prep</Link>
      </div>
    );
  }
  const next = visible[idx + 1];

  function rate(n: number) {
    setRating(n);
    update((p) => markStepDone(rateDrill(p, q.id, n, answer), params.get('step')));
    setPhase('review');
  }

  return (
    <div className="stack">
      <div className="row-between">
        <span className="muted small">{CATEGORY_LABELS[q.category]}</span>
        <Link to="/interview" className="small">
          ← Interview Prep
        </Link>
      </div>
      <h1 className="h-small">{q.question}</h1>
      <section className="card">
        <p className="small">
          <strong>Why they ask:</strong> {q.why}
        </p>
        <p className="small">
          <strong>Tip:</strong> {q.tip}
        </p>
      </section>

      {phase === 'answer' && (
        <section className="card">
          <div className="row-between">
            <Timer left={timer.left} />
            {!timer.running ? (
              <button className="btn" onClick={timer.start}>
                {timer.left === 120 ? 'Start 2-minute timer' : 'Resume'}
              </button>
            ) : (
              <button className="btn btn-secondary" onClick={timer.stop}>
                Pause
              </button>
            )}
          </div>
          <p className="muted small">Answer out loud, or type or dictate your answer. Aim to finish before the timer runs out.</p>
          <textarea className="textarea" rows={7} value={answer} onChange={(e) => setAnswer(e.target.value)} aria-label="Your answer" />
          <div className="row">
            <MicButton onText={(t) => setAnswer((a) => (a ? `${a} ${t}` : t))} />
            <button
              className="btn"
              onClick={() => {
                timer.stop();
                setPhase('rate');
              }}
            >
              I’m done
            </button>
          </div>
        </section>
      )}

      {phase === 'rate' && (
        <section className="card">
          <Rating value={rating} onChange={rate} />
        </section>
      )}

      {phase === 'review' && (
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
          ) : (
            <p className="callout callout-tip small">
              {signedIn ? 'No personal outline uploaded for this question yet.' : 'Sign in to see your answers.'}
            </p>
          )}
          <section className="card">
            <h2 className="card-title">Model outline</h2>
            <ul className="plain">{q.outline.map((o) => <li key={o}>{o}</li>)}</ul>
          </section>
          <p className="small muted">You rated this {rating}/5. Practice it again any time.</p>
          <div className="row">
            <button
              className="btn btn-secondary"
              onClick={() => {
                timer.reset();
                setPhase('answer');
              }}
            >
              Try again
            </button>
            {next ? (
              <Link className="btn" to={`/interview/q/${next.id}`}>
                Next question
              </Link>
            ) : (
              <Link className="btn" to="/interview">
                All questions
              </Link>
            )}
          </div>
        </>
      )}
    </div>
  );
}
