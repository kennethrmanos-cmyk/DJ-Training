import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PITCH_SECTIONS } from '../../content/interview/prep';
import type { PrivatePitch } from '../../content/interview/types';
import { useProgress } from '../../state/ProgressContext';
import { useSignedIn } from '../../state/useCards';
import { usePrivate } from '../../state/PrivateContent';
import { getEntry, setEntry } from '../../lib/progress';
import { rateDrill, ratingFor } from '../../lib/interview';
import { Rating, Timer, useCountdown } from '../../components/interview/DrillKit';
import { Card, DeviceTag } from '../../components/ui';

export const PITCH_DRILL = 'pitch-delivery';
const noteKey = (id: string) => `pitch-${id}`;

export default function PitchPage() {
  const { progress, update } = useProgress();
  const signedIn = useSignedIn();
  const mine = usePrivate<PrivatePitch>('pitch');
  const [texts, setTexts] = useState<Record<string, string>>(() =>
    Object.fromEntries(PITCH_SECTIONS.map((s) => [s.id, getEntry(progress, 'notes', noteKey(s.id)) ?? ''])),
  );
  const [practice, setPractice] = useState(false);
  const timer = useCountdown(90);
  const rating = ratingFor(progress, PITCH_DRILL);

  const save = (id: string, v: string) => update((p) => setEntry(p, 'notes', noteKey(id), v));
  const full = PITCH_SECTIONS.map((s) => texts[s.id]?.trim()).filter(Boolean);

  return (
    <div className="stack">
      <Link to="/interview" className="back">
        ← Interview Prep
      </Link>
      <h1>“Why this role” pitch builder</h1>
      <p className="muted">
        Build a 60–90 second answer to “Tell me about yourself and why this role.” Section 3 answers the tech-admin concern head-on, before
        it’s asked. Your text saves to your own synced progress. <DeviceTag device="phone" />
      </p>
      {!signedIn && <p className="callout callout-tip small">Sign in to see your own draft for each section.</p>}

      {PITCH_SECTIONS.map((s) => {
        const draft = signedIn ? mine?.sections[s.id] : undefined;
        return (
          <Card key={s.id} title={s.title}>
            <p className="small">{s.prompt}</p>
            <p className="small muted">Example: {s.example}</p>
            {draft && (
              <div className="callout callout-example small">
                <strong>My draft 🔒</strong> {draft}{' '}
                {!texts[s.id] && (
                  <button
                    className="btn btn-sm btn-secondary"
                    onClick={() => {
                      setTexts((t) => ({ ...t, [s.id]: draft }));
                      save(s.id, draft);
                    }}
                  >
                    Start from my draft
                  </button>
                )}
              </div>
            )}
            <textarea
              className="textarea"
              rows={3}
              aria-label={s.title}
              value={texts[s.id]}
              onChange={(e) => setTexts((t) => ({ ...t, [s.id]: e.target.value }))}
              onBlur={(e) => save(s.id, e.target.value)}
            />
          </Card>
        );
      })}

      <Card title="Practice the delivery">
        {!practice ? (
          <button className="btn" disabled={full.length < 3} onClick={() => setPractice(true)}>
            {full.length < 3 ? 'Fill in at least 3 sections first' : 'Practice my pitch (90-second timer)'}
          </button>
        ) : (
          <>
            <div className="row-between">
              <Timer left={timer.left} />
              <button className="btn btn-sm" onClick={timer.running ? timer.stop : timer.start}>
                {timer.running ? 'Pause' : timer.left === 90 ? 'Start' : 'Resume'}
              </button>
            </div>
            <ol className="lesson-list">
              {full.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ol>
            <p className="small muted">Say it out loud without reading word for word. Aim for 60–90 seconds.</p>
            <Rating value={rating} onChange={(n) => update((p) => rateDrill(p, PITCH_DRILL, n))} />
          </>
        )}
      </Card>
    </div>
  );
}
