import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import SearchScreen from '../../components/sim/SearchScreen';
import { fixPuzzles } from '../../content/simulator/challenges';
import { withDefaults } from '../../lib/simSearch';
import { puzzleKey, recordSim } from '../../lib/simProgress';
import { markStepDone } from '../../lib/activity';
import { useProgress } from '../../state/ProgressContext';

export default function FixPuzzleRoute() {
  const { id } = useParams();
  return <FixPuzzlePage key={id} />;
}

function FixPuzzlePage() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const { update } = useProgress();
  const f = fixPuzzles.find((x) => x.id === id);
  const [chosen, setChosen] = useState<number | null>(null);
  const [showFixed, setShowFixed] = useState(false);
  const [brokenView, setBrokenView] = useState(() => withDefaults(f?.broken ?? { q: '' }));

  if (!f) {
    return (
      <div className="stack">
        <h1>Puzzle not found</h1>
        <Link to="/simulator">Back to the simulator</Link>
      </div>
    );
  }
  const puzzle = f;
  const idx = fixPuzzles.indexOf(puzzle);
  const next = fixPuzzles[idx + 1];

  function answer(i: number) {
    if (chosen !== null) return;
    setChosen(i);
    update((p) => markStepDone(recordSim(p, puzzleKey(puzzle), i === puzzle.answer ? 1 : 0), params.get('step')));
  }

  return (
    <div className="stack sim-wide">
      <div className="row-between">
        <span className="muted small">
          Fix my search {idx + 1} of {fixPuzzles.length}
        </span>
        <Link to="/simulator" className="small">
          ← Simulator
        </Link>
      </div>
      <section className="card sim-task">
        <h1 className="h-small">{puzzle.title}</h1>
        <p>🎧 {puzzle.complaint}</p>
        <p className="muted small">Here is their screen, exactly as they left it. Look at the search, the chips and the filters.</p>
      </section>

      <SearchScreen
        state={showFixed && puzzle.fixed ? withDefaults(puzzle.fixed) : brokenView}
        onChange={(s, step) => !step && setBrokenView(s)}
        indexed={puzzle.id !== 'not-indexed'}
        readOnly
        lockViewer
      />

      <section className="card">
        <h2 className="card-title">{puzzle.question}</h2>
        <div className="options" role="group" aria-label="Answers">
          {puzzle.options.map((o, i) => {
            let cls = 'option';
            if (chosen !== null) {
              if (i === puzzle.answer) cls += ' correct';
              else if (i === chosen) cls += ' wrong';
            }
            return (
              <button key={i} className={cls} disabled={chosen !== null} onClick={() => answer(i)}>
                {o}
              </button>
            );
          })}
        </div>
        {chosen !== null && (
          <div className={`feedback ${chosen === puzzle.answer ? 'good' : 'bad'}`} role="status" style={{ marginTop: '0.75rem' }}>
            <strong>{chosen === puzzle.answer ? 'Correct.' : 'Not quite.'}</strong>
            <p>{puzzle.explanation}</p>
            <div className="row">
              {puzzle.fixed && (
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    setShowFixed((x) => !x);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  {showFixed ? 'Show the broken search' : 'Show the fixed search'}
                </button>
              )}
              {next ? (
                <Link className="btn" to={`/simulator/fix/${next.id}`}>
                  Next puzzle
                </Link>
              ) : (
                <Link className="btn" to="/simulator">
                  All puzzles
                </Link>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
