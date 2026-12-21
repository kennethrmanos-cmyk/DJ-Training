import { Link } from 'react-router-dom';
import { challenges, fixPuzzles } from '../../content/simulator/challenges';
import { simDocs } from '../../content/simulator/docs';
import { useProgress } from '../../state/ProgressContext';
import { SIM_BADGE, bestScore, challengeKey, puzzleKey } from '../../lib/simProgress';
import { getEntry } from '../../lib/progress';
import { Card, DeviceTag, ProgressBar } from '../../components/ui';

export default function SimulatorPage() {
  const { progress } = useProgress();
  const passed = challenges.filter((c) => (bestScore(progress, challengeKey(c)) ?? 0) >= 0.8).length;
  const solved = fixPuzzles.filter((f) => (bestScore(progress, puzzleKey(f)) ?? 0) >= 1).length;
  const badge = !!getEntry(progress, 'badges', SIM_BADGE);

  return (
    <div className="stack">
      <h1>Search Simulator</h1>
      <div className="sim-banner" role="note">
        🧪 A practice mock-up of DeepJudge-style search, not the real product. All {simDocs.length} documents, names, clients and matters are
        fictional. "Semantic" matching here is a keyword-plus-synonyms simulation.
      </div>
      <DeviceTag device="laptop" />

      <Card title="Free search">
        <p>
          Search the practice library the way an attorney would. Try the <code>+</code>, <code>-</code> and <code>"quotes"</code> operators, type{' '}
          <code>AND</code> to see Boolean Mode switch on, remove the pre-set filters, and switch <strong>View as</strong> to see results change by
          permission.
        </p>
        <Link className="btn" to="/simulator/search">
          Open the search screen
        </Link>
      </Card>

      <Card title={`Search Challenges (${passed} / ${challenges.length} passed${badge ? ' 🏅' : ''})`}>
        <p className="muted small">
          Timed tasks. You’re graded on accuracy (70%) and on how many steps it took (30%). Pass all ten at 80% for the Search Pro badge.
        </p>
        <ProgressBar value={passed / challenges.length} label="Challenges passed" />
        <ol className="plain">
          {challenges.map((c) => {
            const best = bestScore(progress, challengeKey(c));
            return (
              <li key={c.id}>
                <Link to={`/simulator/challenge/${c.id}`}>{c.title}</Link>{' '}
                {best !== null && <span className={`tag ${best >= 0.8 ? 'tag-done' : ''}`}>Best {Math.round(best * 100)}%</span>}
              </li>
            );
          })}
        </ol>
      </Card>

      <Card title={`"Fix my search" puzzles (${solved} / ${fixPuzzles.length} solved)`}>
        <p className="muted small">A user’s search is broken. Look at their screen and diagnose it, like a Tier 1 ticket.</p>
        <ProgressBar value={solved / fixPuzzles.length} label="Puzzles solved" />
        <ol className="plain">
          {fixPuzzles.map((f) => {
            const best = bestScore(progress, puzzleKey(f));
            return (
              <li key={f.id}>
                <Link to={`/simulator/fix/${f.id}`}>{f.title}</Link>{' '}
                {best !== null && <span className={`tag ${best >= 1 ? 'tag-done' : ''}`}>{best >= 1 ? 'Solved ✓' : 'Try again'}</span>}
              </li>
            );
          })}
        </ol>
      </Card>
    </div>
  );
}
