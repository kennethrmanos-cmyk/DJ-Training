import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PLAN_306090 } from '../../content/interview/prep';
import type { PrivatePlan306090 } from '../../content/interview/types';
import { useProgress } from '../../state/ProgressContext';
import { useSignedIn } from '../../state/useCards';
import { usePrivate } from '../../state/PrivateContent';
import { getEntry, setEntry } from '../../lib/progress';
import { Card, DeviceTag } from '../../components/ui';

const NOTE = 'plan-306090-notes';

export default function Plan306090Page() {
  const { progress, update } = useProgress();
  const signedIn = useSignedIn();
  const mine = usePrivate<PrivatePlan306090>('plan-306090');
  const [showGeneric, setShowGeneric] = useState(false);
  const [notes, setNotes] = useState(() => getEntry(progress, 'notes', NOTE) ?? '');
  const isMine = !!(signedIn && mine && !showGeneric);
  const plan: PrivatePlan306090 = isMine && mine ? mine : PLAN_306090;

  return (
    <div className="stack">
      <Link to="/interview" className="back">
        ← Interview Prep
      </Link>
      <h1>30-60-90 day plan</h1>
      <p className="muted">
        Have a short version ready: “First 30 days I learn, by 60 I own the queue and start training, by 90 I’m driving adoption.” Keep it about
        support, administration, training and adoption, not building new tools. <DeviceTag device="phone" />
      </p>
      {signedIn && mine && (
        <button className="btn btn-sm btn-secondary" onClick={() => setShowGeneric((g) => !g)}>
          {showGeneric ? 'Show my plan 🔒' : 'Show the generic template'}
        </button>
      )}
      {!signedIn && <p className="callout callout-tip small">This is the generic template. Sign in to see your own plan.</p>}
      {isMine && plan.headline && <p className="callout callout-example">{plan.headline}</p>}
      {(
        [
          ['Days 1–30: learn and listen', plan.d30],
          ['Days 31–60: own the queue, start training', plan.d60],
          ['Days 61–90: drive adoption and improve', plan.d90],
        ] as const
      ).map(([title, items]) => (
        <Card key={title} title={`${title}${isMine ? ' 🔒' : ''}`}>
          <ul className="lesson-list">
            {items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </Card>
      ))}
      <Card title="My notes">
        <textarea
          className="textarea"
          rows={4}
          aria-label="My notes on the 30-60-90 plan"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          onBlur={() => update((p) => setEntry(p, 'notes', NOTE, notes))}
        />
      </Card>
    </div>
  );
}
