import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useProgress } from '../../state/ProgressContext';
import { getEntry, setEntry } from '../../lib/progress';
import { explainKeyFor, moduleLabel, moduleRoute } from '../../lib/academy';
import { Inline } from '../../components/Blocks';
import { NotFound } from './ModulePage';
import { useModuleParam } from './useModule';

export default function ExplainBackPage() {
  const m = useModuleParam();
  const { progress, update } = useProgress();
  const saved = m ? getEntry(progress, 'notes', explainKeyFor(m)) ?? '' : '';
  const [text, setText] = useState(saved);
  const [revealed, setRevealed] = useState(!!saved.trim());
  if (!m) return <NotFound />;

  function save() {
    update((p) => setEntry(p, 'notes', explainKeyFor(m!), text));
  }

  return (
    <div className="stack">
      <Link to={moduleRoute(m)} className="back">
        ← {moduleLabel(m)}
      </Link>
      <h1 className="h-small">Explain it back</h1>
      <p className="question">{m.explainBack.prompt}</p>
      <label htmlFor="explain" className="small muted">
        Type your answer first (say it out loud too), then compare with the model answer.
      </label>
      <textarea id="explain" className="textarea" rows={7} value={text} onChange={(e) => setText(e.target.value)} onBlur={save} />
      {!revealed ? (
        <div className="row">
          <button
            className="btn"
            disabled={text.trim().length < 20}
            onClick={() => {
              save();
              setRevealed(true);
            }}
          >
            Save and show the model answer
          </button>
          <button className="btn btn-secondary" onClick={() => setRevealed(true)}>
            Just show me
          </button>
        </div>
      ) : (
        <>
          <section className="card callout-example">
            <h2 className="card-title">Model answer</h2>
            <ul className="lesson-list">
              {m.explainBack.modelAnswer.map((a, i) => (
                <li key={i}>
                  <Inline text={a} />
                </li>
              ))}
            </ul>
          </section>
          <p className="small muted">Did you hit the same points in plain English? Edit your answer above. It saves automatically when you leave the box.</p>
          <div className="row">
            <button className="btn" onClick={save}>
              Save my answer
            </button>
            <Link className="btn btn-secondary" to={moduleRoute(m)}>
              Back to {moduleLabel(m)}
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
