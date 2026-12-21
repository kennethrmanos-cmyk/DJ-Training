import { useState } from 'react';
import type { McQuestion } from '../lib/flashQuiz';
import { scoreQuiz, type QuizResult } from '../lib/scoring';
import { ProgressBar } from './ui';
import { Inline } from './Blocks';

/**
 * Runs a multiple-choice quiz one question at a time, with an explanation
 * after every answer. Calls onFinish with the score when the last one is done.
 */
export default function QuizRunner({
  title,
  questions,
  reviewCount = 0,
  instruction,
  onFinish,
}: {
  title: string;
  questions: McQuestion[];
  reviewCount?: number;
  instruction?: string;
  onFinish: (result: QuizResult) => void;
}) {
  const [pos, setPos] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const q = questions[pos];
  if (!q) return <p>No questions available.</p>;
  const chosen = answers[q.id];

  function next() {
    if (pos + 1 < questions.length) {
      setPos(pos + 1);
      return;
    }
    onFinish(scoreQuiz(answers, Object.fromEntries(questions.map((x) => [x.id, x.answer]))));
  }

  return (
    <div className="stack">
      <div className="track-head">
        <h1 className="h-small">{title}</h1>
        <span className="muted small">
          {pos + 1} / {questions.length}
        </span>
      </div>
      <ProgressBar value={pos / questions.length} label="Quiz progress" />
      {pos < reviewCount && <span className="tag tag-review">Spaced review: you missed this one before</span>}
      {instruction && !q.id.startsWith('q:') && <p className="muted small">{instruction}</p>}
      <p className="question">
        <Inline text={q.prompt} />
      </p>
      <div className="options" role="group" aria-label="Answers">
        {q.options.map((o, i) => {
          let cls = 'option';
          if (chosen !== undefined) {
            if (i === q.answer) cls += ' correct';
            else if (i === chosen) cls += ' wrong';
          }
          return (
            <button key={i} className={cls} onClick={() => chosen === undefined && setAnswers((a) => ({ ...a, [q.id]: i }))} disabled={chosen !== undefined}>
              <Inline text={o} />
            </button>
          );
        })}
      </div>
      {chosen !== undefined && (
        <div className={`feedback ${chosen === q.answer ? 'good' : 'bad'}`} role="status">
          <strong>{chosen === q.answer ? 'Correct.' : 'Not quite.'}</strong>
          <p>
            <Inline text={q.explanation} />
          </p>
          <button className="btn" onClick={next}>
            {pos + 1 < questions.length ? 'Next question' : 'See my score'}
          </button>
        </div>
      )}
    </div>
  );
}
