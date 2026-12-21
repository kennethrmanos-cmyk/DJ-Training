import { Link } from 'react-router-dom';
import { ASK_GROUPS, askQuestions, type AskQuestion } from '../../content/interview/prep';
import type { PrivateAsk } from '../../content/interview/types';
import { useProgress } from '../../state/ProgressContext';
import { useSignedIn } from '../../state/useCards';
import { usePrivate } from '../../state/PrivateContent';
import { getEntry, setEntry } from '../../lib/progress';
import { Card, DeviceTag } from '../../components/ui';

const pickKey = (id: string) => `ask:${id}`;

export default function AskPage() {
  const { progress, update } = useProgress();
  const signedIn = useSignedIn();
  const extra = usePrivate<PrivateAsk>('ask-extra');
  const picked = askQuestions.filter((q) => getEntry(progress, 'notes', pickKey(q.id)) === '1');
  const groups = Object.keys(ASK_GROUPS) as AskQuestion['group'][];
  const toggle = (id: string, on: boolean) => update((p) => setEntry(p, 'notes', pickKey(id), on ? '1' : ''));

  return (
    <div className="stack">
      <Link to="/interview" className="back">
        ← Interview Prep
      </Link>
      <h1>Questions to ask</h1>
      <p className="muted">
        Pick three or four to bring. Questions marked “confirms” fill gaps the app labels “Typical setup: confirm,” so the answers also tell
        you what to study next. <DeviceTag device="phone" />
      </p>
      {picked.length > 0 && (
        <Card title={`My list (${picked.length})`}>
          <ol className="lesson-list">
            {picked.map((q) => (
              <li key={q.id}>{q.q}</li>
            ))}
          </ol>
        </Card>
      )}
      {signedIn && extra?.questions.length ? (
        <Card title="My own questions 🔒">
          <ul className="lesson-list">
            {extra.questions.map((q) => (
              <li key={q.q}>
                {q.q}
                {q.why && <div className="small muted">{q.why}</div>}
              </li>
            ))}
          </ul>
        </Card>
      ) : null}
      {groups.map((g) => (
        <Card key={g} title={ASK_GROUPS[g]}>
          <ul className="plain">
            {askQuestions
              .filter((q) => q.group === g)
              .map((q) => {
                const on = getEntry(progress, 'notes', pickKey(q.id)) === '1';
                return (
                  <li key={q.id}>
                    <label className="check-row">
                      <input type="checkbox" checked={on} onChange={(e) => toggle(q.id, e.target.checked)} />
                      <span>
                        {q.q} {q.confirms && <span className="tag tag-soon">confirms</span>}
                      </span>
                    </label>
                  </li>
                );
              })}
          </ul>
        </Card>
      ))}
    </div>
  );
}
