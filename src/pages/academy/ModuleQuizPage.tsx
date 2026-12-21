import { Link } from 'react-router-dom';
import { useMemo, useState } from 'react';
import { useProgress } from '../../state/ProgressContext';
import { badgeFor, moduleArea, moduleLabel, moduleQuestions, moduleRoute, quizIdFor } from '../../lib/academy';
import { recordQuiz, type QuizResult } from '../../lib/scoring';
import { markStepDone } from '../../lib/activity';
import QuizRunner from '../../components/QuizRunner';
import { ProgressBar } from '../../components/ui';
import { Inline } from '../../components/Blocks';
import { NotFound } from './ModulePage';
import { useModuleParam } from './useModule';
import { useSearchParams } from 'react-router-dom';

export default function ModuleQuizPage() {
  const m = useModuleParam();
  const [params] = useSearchParams();
  const { update } = useProgress();
  const [round, setRound] = useState(0);
  const [result, setResult] = useState<QuizResult | null>(null);
  const questions = useMemo(() => (m ? moduleQuestions(m) : []), [m]);
  if (!m) return <NotFound />;

  function finish(r: QuizResult) {
    setResult(r);
    update((p) =>
      markStepDone(
        recordQuiz(p, quizIdFor(m!), moduleArea(m!), r, questions.map((q) => q.id), { checkpointBadge: badgeFor(m!) }),
        params.get('step'),
      ),
    );
  }

  if (result) {
    const missed = questions.filter((q) => result.missed.includes(q.id));
    return (
      <div className="stack">
        <h1>
          {result.correct} / {result.total} correct {result.passed && '🏅'}
        </h1>
        <ProgressBar value={result.pct} label="Score" />
        <p>
          {result.passed
            ? `Passed! You earned the ${moduleLabel(m)} badge, and the recap is unlocked.`
            : 'Not quite 80% yet. Missed questions will come back in later quizzes; retake whenever you like.'}
        </p>
        {missed.length > 0 && (
          <section className="card">
            <h2 className="card-title">To review</h2>
            <ul className="plain">
              {missed.map((q) => (
                <li key={q.id}>
                  <Inline text={q.prompt} />
                  <br />
                  <strong>
                    <Inline text={q.options[q.answer]} />
                  </strong>
                </li>
              ))}
            </ul>
          </section>
        )}
        <div className="row">
          <Link className="btn" to={moduleRoute(m)}>
            {moduleLabel(m)} overview
          </Link>
          <button
            className="btn btn-secondary"
            onClick={() => {
              setResult(null);
              setRound((r) => r + 1);
            }}
          >
            Retake
          </button>
        </div>
      </div>
    );
  }

  return <QuizRunner key={round} title={m.track === 'academy' ? `Module ${m.number} quiz` : `Level ${m.number} checkpoint`} questions={questions} onFinish={finish} />;
}
