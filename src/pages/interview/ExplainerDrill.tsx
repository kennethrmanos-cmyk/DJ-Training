import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { explainer } from '../../content/interview/drills';
import { useProgress } from '../../state/ProgressContext';
import { answerKey, rateDrill, ratingFor } from '../../lib/interview';
import { getEntry } from '../../lib/progress';
import { markStepDone } from '../../lib/activity';
import { MicButton, Rating, Timer, useCountdown } from '../../components/interview/DrillKit';

export default function ExplainerDrill() {
  const { progress, update } = useProgress();
  const [params] = useSearchParams();
  const timer = useCountdown(60);
  const [answer, setAnswer] = useState(() => getEntry(progress, 'notes', answerKey(explainer.id)) ?? '');
  const [done, setDone] = useState(false);
  const [checked, setChecked] = useState<boolean[]>(() => explainer.keyPoints.map(() => false));
  const [rating, setRating] = useState<number | null>(ratingFor(progress, explainer.id));

  return (
    <div className="stack">
      <div className="row-between">
        <h1 className="h-small">60-second explainer</h1>
        <Link to="/interview" className="small">
          ← Interview Prep
        </Link>
      </div>
      <section className="card">
        <p>{explainer.prompt}</p>
        <div className="row-between">
          <Timer left={timer.left} />
          {!timer.running ? (
            <button className="btn" onClick={timer.start}>
              {timer.left === 60 ? 'Start 60 seconds' : 'Resume'}
            </button>
          ) : (
            <button className="btn btn-secondary" onClick={timer.stop}>
              Pause
            </button>
          )}
        </div>
        <textarea className="textarea" rows={6} value={answer} onChange={(e) => setAnswer(e.target.value)} aria-label="Your explanation" />
        <div className="row">
          <MicButton onText={(t) => setAnswer((a) => (a ? `${a} ${t}` : t))} />
          {!done && (
            <button
              className="btn"
              onClick={() => {
                timer.stop();
                setDone(true);
              }}
            >
              I’m done
            </button>
          )}
        </div>
      </section>
      {done && (
        <>
          <section className="card">
            <h2 className="card-title">Did you cover…</h2>
            {explainer.keyPoints.map((pt, i) => (
              <label key={pt} className="check-row">
                <input type="checkbox" checked={checked[i]} onChange={() => setChecked((c) => c.map((x, j) => (j === i ? !x : x)))} /> {pt}
              </label>
            ))}
          </section>
          <section className="card">
            <h2 className="card-title">Model explainer</h2>
            {explainer.model.map((m) => (
              <p key={m}>{m}</p>
            ))}
          </section>
          <section className="card">
            <Rating
              value={rating}
              onChange={(n) => {
                setRating(n);
                update((p) => markStepDone(rateDrill(p, explainer.id, n, answer), params.get('step')));
              }}
            />
            {rating && (
              <div className="row">
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    timer.reset();
                    setDone(false);
                  }}
                >
                  Try again
                </button>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
