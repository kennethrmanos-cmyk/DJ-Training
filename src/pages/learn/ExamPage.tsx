import { Link, useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import { useProgress } from '../../state/ProgressContext';
import { academyModules, levelModules } from '../../content';
import { EXAM_BADGE, EXAM_QUIZ, loadMock, pickExam, saveMock, tallyByArea, type ExamQuestion } from '../../lib/mock';
import { applyReview, AREA_LABELS, recordQuiz, type QuizResult } from '../../lib/scoring';
import { markStepDone } from '../../lib/activity';
import type { Area } from '../../lib/types';
import QuizRunner from '../../components/QuizRunner';
import { ProgressBar } from '../../components/ui';
import { Inline } from '../../components/Blocks';

export default function ExamPage() {
  const [params] = useSearchParams();
  const mock = params.get('mock') === '1';
  const { update } = useProgress();
  const [questions, setQuestions] = useState<ExamQuestion[]>(() => pickExam(academyModules, levelModules));
  const [round, setRound] = useState(0);
  const [result, setResult] = useState<QuizResult | null>(null);

  function finish(r: QuizResult) {
    setResult(r);
    const byArea = tallyByArea(questions, r.missed);
    update((p) => {
      // The exam counts once, as DeepJudge (about half the questions); missed questions
      // go back into spaced review under their own area.
      let n = recordQuiz(p, EXAM_QUIZ, 'deepjudge', r, [], { checkpointBadge: EXAM_BADGE });
      const areas = [...new Set(questions.map((q) => q.area))];
      for (const a of areas) {
        const ids = questions.filter((q) => q.area === a).map((q) => q.id);
        n = applyReview(n, a, ids, r.missed.filter((id) => ids.includes(id)));
      }
      if (mock) {
        const m = loadMock(n);
        if (m) n = saveMock(n, { ...m, exam: { pct: r.pct, byArea } });
      }
      return markStepDone(n, params.get('step'));
    });
  }

  if (result) {
    const byArea = tallyByArea(questions, result.missed);
    const missed = questions.filter((q) => result.missed.includes(q.id));
    return (
      <div className="stack">
        <h1>
          {result.correct} / {result.total} {result.passed && '🏅'}
        </h1>
        <ProgressBar value={result.pct} label="Exam score" />
        <p>{result.passed ? 'Passed: you’re certified. 🎉' : 'Not 80% yet. Missed questions come back in your quick quizzes; retake whenever you like.'}</p>
        <section className="card">
          <h2 className="card-title">By area</h2>
          <ul className="tracks">
            {(Object.keys(byArea) as Area[]).map((a) => {
              const [c, t] = byArea[a]!;
              return (
                <li key={a}>
                  <div className="track-head">
                    <span>{AREA_LABELS[a]}</span>
                    <span className="small muted">
                      {c}/{t}
                    </span>
                  </div>
                  <ProgressBar value={c / t} label={AREA_LABELS[a]} />
                </li>
              );
            })}
          </ul>
        </section>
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
          {mock ? (
            <Link className="btn" to="/interview/mock">
              Back to mock interview day
            </Link>
          ) : (
            <Link className="btn" to="/learn">
              Learning path
            </Link>
          )}
          <button
            className="btn btn-secondary"
            onClick={() => {
              setQuestions(pickExam(academyModules, levelModules));
              setResult(null);
              setRound((x) => x + 1);
            }}
          >
            New exam
          </button>
        </div>
      </div>
    );
  }

  return (
    <QuizRunner
      key={round}
      title="Final certification exam"
      instruction="25 questions from the Academy and every level. 80% passes."
      questions={questions}
      onFinish={finish}
    />
  );
}
