import { Link, useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useProgress } from '../state/ProgressContext';
import { useVisibleCards } from '../state/useCards';
import { academyModules, decks } from '../content';
import { buildFlashQuiz } from '../lib/flashQuiz';
import { questionBank } from '../lib/academy';
import { AREA_LABELS, dueReviewIds, recordQuiz, type QuizResult } from '../lib/scoring';
import { clearResume, markStepDone, setResume } from '../lib/activity';
import type { Area } from '../lib/types';
import QuizRunner from '../components/QuizRunner';
import { ProgressBar } from '../components/ui';
import { Inline } from '../components/Blocks';

const AREAS: Area[] = ['deepjudge', 'legal', 'tech', 'support'];
const BANK = questionBank(academyModules);

export default function QuizPage() {
  const [params] = useSearchParams();
  const area = (AREAS.includes(params.get('area') as Area) ? params.get('area') : 'deepjudge') as Area;
  const n = Math.max(1, Number(params.get('n')) || 5);
  const step = params.get('step');
  const { progress, update } = useProgress();
  const flashcards = useVisibleCards();
  const route = `/quiz?${params.toString()}`;
  const [round, setRound] = useState(0);

  const [questions, setQuestions] = useState(() => build());
  function build() {
    const deckId = decks.find((d) => d.area === area)?.id ?? 'deepjudge';
    return buildFlashQuiz({
      deckCards: flashcards.filter((c) => c.deck === deckId),
      allCards: flashcards,
      dueReviewIds: dueReviewIds(progress),
      n,
      bank: BANK,
    });
  }
  const [result, setResult] = useState<QuizResult | null>(null);

  useEffect(() => {
    update((p) => setResume(p, route, `${AREA_LABELS[area]} quiz`));
  }, [round]); // eslint-disable-line react-hooks/exhaustive-deps

  function finish(r: QuizResult) {
    setResult(r);
    update((p) => clearResume(markStepDone(recordQuiz(p, `flash-${area}`, area, r, questions.map((x) => x.id)), step), route));
  }

  if (result) {
    const missed = questions.filter((x) => result.missed.includes(x.id));
    return (
      <div className="stack">
        <h1>
          {result.correct} / {result.total} correct
        </h1>
        <ProgressBar value={result.pct} label="Score" />
        <p>{result.pct >= 0.8 ? 'Strong result.' : 'Good practice. Missed questions will come back in a later session.'}</p>
        {missed.length > 0 && (
          <section className="card">
            <h2 className="card-title">To review</h2>
            <ul className="plain">
              {missed.map((m) => (
                <li key={m.id}>
                  <strong>
                    <Inline text={m.options[m.answer]} />
                  </strong>
                  : <Inline text={m.prompt} />
                </li>
              ))}
            </ul>
          </section>
        )}
        <div className="row">
          <Link className="btn" to="/">
            Back to Home
          </Link>
          <button
            className="btn btn-secondary"
            onClick={() => {
              setQuestions(build());
              setResult(null);
              setRound((r) => r + 1);
            }}
          >
            Another quiz
          </button>
        </div>
      </div>
    );
  }

  const reviewCount = questions.length - Math.min(n, questions.length);
  return (
    <QuizRunner
      key={round}
      title={`${AREA_LABELS[area]} quiz`}
      questions={questions}
      reviewCount={reviewCount}
      instruction="Which term matches this description?"
      onFinish={finish}
    />
  );
}
