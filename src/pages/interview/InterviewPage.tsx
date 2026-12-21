import { Link } from 'react-router-dom';
import { interviewQuestions } from '../../content/interview/questions';
import { CATEGORY_LABELS, type QuestionCategory } from '../../content/interview/types';
import { explainer, demoScript } from '../../content/interview/drills';
import { useProgress } from '../../state/ProgressContext';
import { useSignedIn } from '../../state/useCards';
import { ratingFor } from '../../lib/interview';
import { Card, DeviceTag, ProgressBar } from '../../components/ui';

export default function InterviewPage() {
  const { progress } = useProgress();
  const signedIn = useSignedIn();
  const qs = interviewQuestions.filter((q) => signedIn || !q.firmOnly);
  const rated = qs.filter((q) => ratingFor(progress, q.id) !== null).length;
  const ready = qs.filter((q) => (ratingFor(progress, q.id) ?? 0) >= 4).length;
  const cats = Object.keys(CATEGORY_LABELS) as QuestionCategory[];
  const stars = (id: string) => {
    const r = ratingFor(progress, id);
    return r === null ? null : <span className={`tag ${r >= 4 ? 'tag-done' : ''}`}>{'★'.repeat(r)}</span>;
  };

  return (
    <div className="stack">
      <h1>Interview Prep</h1>
      {!signedIn && (
        <p className="callout callout-tip small">
          Signed out, each question shows why they ask it, a tip and a generic outline. Sign in to see your own answer outlines.
        </p>
      )}
      <Card title="Drills">
        <ul className="plain">
          <li>
            <Link to="/interview/explainer">60-second explainer: DeepJudge for a 30-year partner</Link> {stars(explainer.id)}
          </li>
          <li>
            <Link to="/interview/demo">5-minute DeepJudge demo script</Link> {stars(demoScript.id)}
          </li>
        </ul>
        <DeviceTag device="phone" />
      </Card>

      <Card title={`Question bank (${rated} / ${qs.length} practiced, ${ready} rated 4+)`}>
        <p className="muted small">Read the question, answer out loud or in writing against a 2-minute timer, rate yourself, then compare with the outline.</p>
        <ProgressBar value={qs.length ? ready / qs.length : 0} label="Questions rated 4 or 5" />
        {cats.map((c) => {
          const list = qs.filter((q) => q.category === c);
          if (!list.length) return null;
          return (
            <div key={c}>
              <h3 className="h-small">{CATEGORY_LABELS[c]}</h3>
              <ul className="plain">
                {list.map((q) => (
                  <li key={q.id}>
                    <Link to={`/interview/q/${q.id}`}>{q.question}</Link> {q.deepjudge && <span className="tag">DeepJudge</span>} {stars(q.id)}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </Card>
    </div>
  );
}
