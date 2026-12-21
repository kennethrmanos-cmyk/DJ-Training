import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import SearchScreen from '../../components/sim/SearchScreen';
import { challenges } from '../../content/simulator/challenges';
import { simDocsById } from '../../content/simulator/docs';
import type { SearchState } from '../../content/simulator/types';
import { challengeScore, defaultSearchState, gradeSelection, withDefaults } from '../../lib/simSearch';
import { challengeKey, recordSim, withSimBadge } from '../../lib/simProgress';
import { clearResume, markStepDone, setResume } from '../../lib/activity';
import { useProgress } from '../../state/ProgressContext';
import { ProgressBar } from '../../components/ui';

const INDEX_SECONDS = 15;

/** Remounts the challenge when the id changes, so "Next challenge" starts fresh. */
export default function ChallengeRoute() {
  const { id } = useParams();
  return <ChallengePage key={id} />;
}

function ChallengePage() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const c = challenges.find((x) => x.id === id);
  const { update } = useProgress();
  const [state, setState] = useState<SearchState>(() => defaultSearchState(c?.viewer));
  const [steps, setSteps] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [started] = useState(Date.now());
  const [now, setNow] = useState(Date.now());
  const [result, setResult] = useState<{ score: number; correct: boolean; seconds: number; hits: number; wrong: number; missed: number } | null>(null);
  const [showRoute, setShowRoute] = useState(false);

  useEffect(() => {
    if (result) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [result]);

  useEffect(() => {
    if (!c) return;
    const route = `/simulator/challenge/${c.id}`;
    update((p) => setResume(p, route, `Search Challenge: ${c.title}`));
  }, [c, update]);

  if (!c) {
    return (
      <div className="stack">
        <h1>Challenge not found</h1>
        <Link to="/simulator">Back to the simulator</Link>
      </div>
    );
  }
  const challenge = c;
  const elapsed = Math.floor(((result ? started + result.seconds * 1000 : now) - started) / 1000);
  const indexed = !challenge.needsSave || elapsed >= INDEX_SECONDS;
  const idx = challenges.indexOf(challenge);
  const next = challenges[idx + 1];

  function submit() {
    const g = gradeSelection(selected, challenge.targets, simDocsById, challenge.selectAll);
    const partial = challenge.targets.length ? g.hits / challenge.targets.length - g.wrong * 0.25 : 0;
    const score = challengeScore(g.correct, partial, steps, challenge.par);
    const seconds = Math.floor((Date.now() - started) / 1000);
    setResult({ score, seconds, ...g });
    update((p) => {
      let n = recordSim(p, challengeKey(challenge), score);
      n = withSimBadge(n, challenges);
      n = clearResume(n, `/simulator/challenge/${challenge.id}`);
      return markStepDone(n, params.get('step'));
    });
  }

  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="stack sim-wide">
      <div className="row-between">
        <span className="muted small">
          Search Challenge {idx + 1} of {challenges.length}
        </span>
        <Link to="/simulator" className="small">
          ← Simulator
        </Link>
      </div>
      <section className="card sim-task">
        <h1 className="h-small">{challenge.title}</h1>
        <p>{challenge.prompt}</p>
        <p className="muted small">
          {challenge.selectAll ? 'Tick every matching document' : 'Tick the document'}, then press <strong>Submit answer</strong>. Par:{' '}
          {challenge.par} step{challenge.par > 1 ? 's' : ''}.
        </p>
        <div className="sim-stats" aria-live="polite">
          <span>⏱ {fmt(elapsed)}</span>
          <span>👣 {steps} step{steps === 1 ? '' : 's'}</span>
          <span>☑️ {selected.length} selected</span>
        </div>
        {challenge.needsSave && (
          <p className="sim-index">
            {indexed ? '✅ The new brief has been indexed.' : `⏳ The brief was just saved. Indexing… (${INDEX_SECONDS - elapsed} s, simulated)`}
          </p>
        )}
        {!result && (
          <div className="row">
            <button className="btn" disabled={!selected.length} onClick={submit}>
              Submit answer
            </button>
          </div>
        )}
      </section>

      {result && (
        <section className={`card feedback ${result.correct ? 'good' : 'bad'}`} role="status">
          <h2 className="card-title">
            {result.correct ? 'Correct!' : 'Not quite.'} Score {Math.round(result.score * 100)}%
          </h2>
          <ProgressBar value={result.score} label="Score" />
          <p>
            {steps} step{steps === 1 ? '' : 's'} (par {challenge.par}) in {fmt(result.seconds)}.
            {!result.correct && result.missed > 0 && ` You missed ${result.missed} document${result.missed > 1 ? 's' : ''}.`}
            {!result.correct && result.wrong > 0 && ` ${result.wrong} of your picks ${result.wrong > 1 ? 'were' : 'was'} wrong.`}
          </p>
          <p>
            <strong>The fast route:</strong> {challenge.tip}
          </p>
          <p className="small">
            Answer:{' '}
            {challenge.targets.map((t) => simDocsById[t]?.title).join('; ')}
          </p>
          <div className="row">
            <button
              className="btn btn-secondary"
              onClick={() => {
                setShowRoute(true);
                setState(withDefaults({ viewer: challenge.viewer, ...challenge.solution }));
              }}
            >
              Show me the route
            </button>
            {next ? (
              <Link className="btn" to={`/simulator/challenge/${next.id}`}>
                Next challenge
              </Link>
            ) : (
              <Link className="btn" to="/simulator">
                All challenges
              </Link>
            )}
          </div>
          {showRoute && <p className="small muted">The search below now shows the model route.</p>}
        </section>
      )}

      <SearchScreen
        state={state}
        onChange={(s, step) => {
          setState(s);
          if (step && !result) setSteps((n) => n + 1);
        }}
        indexed={indexed}
        selected={selected}
        onSelect={result ? undefined : setSelected}
      />
    </div>
  );
}
