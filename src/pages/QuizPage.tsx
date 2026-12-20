import { Link, useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useProgress } from '../state/ProgressContext';
import { decks } from '../content';
import { useVisibleCards } from '../state/useCards';
import { buildFlashQuiz } from '../lib/flashQuiz';
import { AREA_LABELS, dueReviewIds, recordQuiz, scoreQuiz } from '../lib/scoring';
import { clearResume, markStepDone, setResume } from '../lib/activity';
import type { Area } from '../lib/types';
import { ProgressBar } from '../components/ui';

const AREAS: Area[] = ['deepjudge', 'legal', 'tech', 'support'];

export default function QuizPage() {
  const [params] = useSearchParams();
  const area = (AREAS.includes(params.get('area') as Area) ? params.get('area') : 'deepjudge') as Area;
  const n = Math.max(1, Number(params.get('n')) || 5);
  const step = params.get('step');
  const { progress, update } = useProgress();
  const flashcards = useVisibleCards();
  const route = `/quiz?${params.toString()}`;

  const [questions] = useState(() => {
    const deckId = decks.find((d) => d.area === area)?.id ?? 'deepjudge';
    const due = dueReviewIds(progress).filter((id) => id.startsWith('card:'));
    return buildFlashQuiz({ deckCards: flashcards.filter((c) => c.deck === deckId), allCards: flashcards, dueReviewIds: due, n });
  });
  const reviewCount = questions.length - n;
  const [pos, setPos] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<ReturnType<typeof scoreQuiz> | null>(null);

  const q = questions[pos];
  const chosen = q ? answers[q.id] : undefined;

  useEffect(() => {
    update((p) => setResume(p, route, `${AREA_LABELS[area]} quiz`));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function choose(i: number) {
    if (chosen !== undefined) return;
    setAnswers((a) => ({ ...a, [q.id]: i }));
  }

  function next() {
    if (pos + 1 < questions.length) {
      setPos(pos + 1);
      return;
    }
    const key = Object.fromEntries(questions.map((x) => [x.id, x.answer]));
    const r = scoreQuiz(answers, key);
    setResult(r);
    update((p) =>
      clearResume(
        markStepDone(
          recordQuiz(p, `flash-${area}`, area, r, questions.map((x) => x.id)),
          step,
        ),
        route,
      ),
    );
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
                  <strong>{m.options[m.answer]}</strong>: {m.prompt}
                </li>
              ))}
            </ul>
          </section>
        )}
        <div className="row">
          <Link className="btn" to="/">Back to Home</Link>
          <button className="btn btn-secondary" onClick={() => window.location.reload()}>
            Another quiz
          </button>
        </div>
      </div>
    );
  }

  if (!q) return <p>No questions available.</p>;

  return (
    <div className="stack">
      <div className="track-head">
        <h1 className="h-small">{AREA_LABELS[area]} quiz</h1>
        <span className="muted small">
          {pos + 1} / {questions.length}
        </span>
      </div>
      <ProgressBar value={pos / questions.length} label="Quiz progress" />
      {pos < reviewCount && <span className="tag tag-review">Spaced review: you missed this one before</span>}
      <p className="muted small">Which term matches this description?</p>
      <p className="question">{q.prompt}</p>
      <div className="options" role="group" aria-label="Answers">
        {q.options.map((o, i) => {
          let cls = 'option';
          if (chosen !== undefined) {
            if (i === q.answer) cls += ' correct';
            else if (i === chosen) cls += ' wrong';
          }
          return (
            <button key={o} className={cls} onClick={() => choose(i)} disabled={chosen !== undefined}>
              {o}
            </button>
          );
        })}
      </div>
      {chosen !== undefined && (
        <div className={`feedback ${chosen === q.answer ? 'good' : 'bad'}`} role="status">
          <strong>{chosen === q.answer ? 'Correct.' : `Not quite. The answer is ${q.options[q.answer]}.`}</strong>
          <p>{q.explanation}</p>
          <button className="btn" onClick={next}>
            {pos + 1 < questions.length ? 'Next question' : 'See my score'}
          </button>
        </div>
      )}
    </div>
  );
}
