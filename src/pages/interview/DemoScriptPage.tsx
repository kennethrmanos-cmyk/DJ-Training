import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { demoScript } from '../../content/interview/drills';
import { useProgress } from '../../state/ProgressContext';
import { rateDrill, ratingFor } from '../../lib/interview';
import { markStepDone } from '../../lib/activity';
import { Inline } from '../../components/Blocks';
import { Rating, Timer, useCountdown } from '../../components/interview/DrillKit';

const TOTAL = demoScript.sections.reduce((s, x) => s + x.seconds, 0);

export default function DemoScriptPage() {
  const { progress, update } = useProgress();
  const [params] = useSearchParams();
  const [practice, setPractice] = useState(false);
  const [section, setSection] = useState(0);
  const timer = useCountdown(TOTAL);
  const [rating, setRating] = useState<number | null>(ratingFor(progress, demoScript.id));

  // Move to the next section as its time runs out.
  const elapsed = TOTAL - timer.left;
  useEffect(() => {
    if (!practice) return;
    let acc = 0;
    let idx = demoScript.sections.length - 1;
    for (let i = 0; i < demoScript.sections.length; i++) {
      acc += demoScript.sections[i].seconds;
      if (elapsed < acc) {
        idx = i;
        break;
      }
    }
    setSection(idx);
  }, [elapsed, practice]);

  return (
    <div className="stack">
      <div className="row-between">
        <h1 className="h-small">5-minute DeepJudge demo</h1>
        <Link to="/interview" className="small">
          ← Interview Prep
        </Link>
      </div>
      <p>{demoScript.intro}</p>
      <div className="row">
        <Link className="btn btn-secondary" to="/simulator/search">
          Open the Search Simulator as your screen
        </Link>
        {!practice ? (
          <button
            className="btn"
            onClick={() => {
              setPractice(true);
              timer.reset(TOTAL);
              timer.start();
            }}
          >
            Practice with the timer
          </button>
        ) : (
          <button
            className="btn"
            onClick={() => {
              timer.stop();
              setPractice(false);
            }}
          >
            Finish
          </button>
        )}
      </div>
      {practice && (
        <p>
          <Timer left={timer.left} /> <span className="muted small">left · now: {demoScript.sections[section].title}</span>
        </p>
      )}
      {demoScript.sections.map((s, i) => (
        <section key={s.title} className={`card ${practice && i === section ? 'sim-task' : ''}`}>
          <h2 className="card-title">
            {i + 1}. {s.title} <span className="muted small">({s.seconds} s)</span>
          </h2>
          <p className="small">
            <strong>Say</strong>
          </p>
          <ul className="plain">{s.say.map((x) => <li key={x}><Inline text={x} /></li>)}</ul>
          <p className="small">
            <strong>Show</strong>
          </p>
          <ul className="plain">{s.show.map((x) => <li key={x}><Inline text={x} /></li>)}</ul>
        </section>
      ))}
      <section className="card">
        <Rating
          value={rating}
          onChange={(n) => {
            setRating(n);
            update((p) => markStepDone(rateDrill(p, demoScript.id, n), params.get('step')));
          }}
        />
      </section>
    </div>
  );
}
