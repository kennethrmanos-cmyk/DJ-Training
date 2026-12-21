import { useRef, useState, type FormEvent } from 'react';
import { useProgress } from '../state/ProgressContext';
import { downloadJson } from '../lib/storage';
import { isoDate, prettyDate } from '../lib/dates';
import { setSingle } from '../lib/progress';
import { useProfile } from '../state/useFirm';
import { Card } from '../components/ui';
import PrivateUpload from '../components/PrivateUpload';

const STATUS_TEXT = {
  synced: 'Synced: your phone and laptop share the same progress.',
  saving: 'Saving your latest changes…',
  offline: "You're offline. Progress is saved on this device and will sync when you reconnect.",
  error: "Couldn't reach the sync server. Progress is safe on this device; it will retry automatically.",
  local: 'Not signed in: progress is saved on this device only.',
};

export default function SettingsPage() {
  const ctx = useProgress();
  const { progress, status, email, syncConfigured, storageOk } = ctx;
  const [addr, setAddr] = useState('');
  const [code, setCode] = useState('');
  const [sent, setSent] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  async function send(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    const err = await ctx.sendMagicLink(addr.trim());
    setBusy(false);
    setSent(!err);
    setMsg(err ?? 'Check your email and tap the sign-in link. Open it in the same browser (on Android, Gmail\'s link works for the home-screen app). Then come back here.');
  }

  async function verify(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    const err = await ctx.verifyCode(addr.trim(), code);
    setBusy(false);
    setMsg(err ?? 'Signed in. Syncing now.');
  }

  function onImport(file: File | undefined) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (!data || data.schema !== 1) throw new Error('not a backup');
        ctx.importBackup(data);
        setMsg('Backup imported and merged with this device.');
      } catch {
        setMsg("That file isn't a progress backup from this app.");
      }
    };
    reader.readAsText(file);
    if (fileRef.current) fileRef.current.value = '';
  }

  return (
    <div className="stack">
      <h1>Sync &amp; settings</h1>
      {msg && (
        <p className="notice" role="status">
          {msg}
        </p>
      )}
      {!storageOk && (
        <p className="notice notice-warn">
          This browser is blocking local storage (private browsing?). Progress may not be saved. Use a normal window, or sign in
          to sync.
        </p>
      )}

      <Card title="Sync between phone and laptop">
        <p className={`sync-line ${status}`}>{STATUS_TEXT[status]}</p>
        {!syncConfigured ? (
          <p className="muted small">
            Sync isn't set up in this copy of the app yet. Follow the Supabase steps in README.md, then rebuild. Until then,
            use Export and Import below to move progress between devices.
          </p>
        ) : email ? (
          <>
            <p>
              Signed in as <strong>{email}</strong>
            </p>
            <div className="row">
              <button className="btn" onClick={() => void ctx.syncNow()}>
                Sync now
              </button>
              <button className="btn btn-secondary" onClick={() => void ctx.signOut()}>
                Sign out
              </button>
            </div>
          </>
        ) : (
          <>
            <form onSubmit={send} className="form">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" required autoComplete="email" value={addr} onChange={(e) => setAddr(e.target.value)} />
              <button className="btn" disabled={busy}>
                {sent ? 'Send again' : 'Email me a sign-in link'}
              </button>
            </form>
            {sent && (
              <form onSubmit={verify} className="form">
                <label htmlFor="code">If your email shows a sign-in code, you can enter it here instead</label>
                <input
                  id="code"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]*"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                />
                <button className="btn btn-secondary" disabled={busy || code.trim().length < 6}>
                  Sign in with code
                </button>
              </form>
            )}
            <p className="muted small">
              Use the same email on your phone and laptop. Anything you did before signing in is kept and merged.
            </p>
          </>
        )}
      </Card>
      {email && <PrivateUpload />}

      <InterviewDateCard />

      <Card title="Backup">
        <p className="small muted">A copy of all your progress as a file, in case sync isn't set up yet.</p>
        <div className="row">
          <button className="btn btn-secondary" onClick={() => downloadJson(`dj-training-progress-${isoDate()}.json`, progress)}>
            Export progress
          </button>
          <button className="btn btn-secondary" onClick={() => fileRef.current?.click()}>
            Import progress
          </button>
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={(e) => onImport(e.target.files?.[0])} />
        </div>
      </Card>

      <Card title="Add to your home screen">
        <ul className="plain small">
          <li>
            <strong>iPhone (Safari):</strong> tap Share, then <em>Add to Home Screen</em>.
          </li>
          <li>
            <strong>Android (Chrome):</strong> tap ⋮, then <em>Add to Home screen</em>.
          </li>
          <li>
            <strong>Windows (Edge or Chrome):</strong> bookmark it, or use the browser menu to install it as an app.
          </li>
        </ul>
      </Card>

      <Card title="Reset progress" className="card-danger">
        {!confirmReset ? (
          <button className="btn btn-danger" onClick={() => setConfirmReset(true)}>
            Reset progress…
          </button>
        ) : (
          <>
            <p>
              <strong>Are you sure?</strong> This clears lessons, scores, XP, flashcards and plan status on this device
              {email ? ' and every synced device' : ''}. Export a backup first if you might want it back.
            </p>
            <div className="row">
              <button
                className="btn btn-danger"
                onClick={() => {
                  ctx.resetAll();
                  setConfirmReset(false);
                  setMsg('Progress reset.');
                }}
              >
                Yes, reset everything
              </button>
              <button className="btn btn-secondary" onClick={() => setConfirmReset(false)}>
                Cancel
              </button>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}

/** The study plan runs to the day before this date. An uploaded private profile overrides it. */
function InterviewDateCard() {
  const { progress, update } = useProgress();
  const profile = useProfile();
  const value = progress.settings.v.targetDate ?? '';
  const set = (d: string) => update((p) => setSingle(p, 'settings', { ...p.settings.v, targetDate: d || undefined }));
  return (
    <Card title="Interview date">
      {profile ? (
        <p className="small muted">Set by your private profile: {prettyDate(isoDate(new Date(Date.parse(profile.interviewAt))))}.</p>
      ) : (
        <>
          <p className="small muted">The study plan runs to the day before this date; the last three days focus on role plays and rapid-fire. Without a date it covers the next two weeks.</p>
          <div className="form">
            <label htmlFor="interview-date">Interview date</label>
            <input id="interview-date" type="date" value={value} min={isoDate()} onChange={(e) => set(e.target.value)} />
          </div>
        </>
      )}
    </Card>
  );
}
