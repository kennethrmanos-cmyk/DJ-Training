import { useEffect, useRef, useState } from 'react';

// Shared pieces for interview drills: a countdown timer, dictation and a 1-5 rating.

export function useCountdown(seconds: number) {
  const [left, setLeft] = useState(seconds);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => setLeft((x) => x - 1), 1000);
    return () => window.clearInterval(t);
  }, [running]);
  return {
    left,
    running,
    total: seconds,
    start: () => setRunning(true),
    stop: () => setRunning(false),
    reset: (s = seconds) => {
      setRunning(false);
      setLeft(s);
    },
  };
}

export function Timer({ left }: { left: number }) {
  const abs = Math.abs(left);
  const txt = `${left < 0 ? '+' : ''}${Math.floor(abs / 60)}:${String(abs % 60).padStart(2, '0')}`;
  return (
    <span className={`timer ${left < 0 ? 'over' : ''}`} role="timer" aria-live="off">
      {txt}
    </span>
  );
}

/** Start / Pause / Resume, plus Reset once the timer has moved. */
export function TimerControls({ timer, startLabel = 'Start', small = false }: { timer: ReturnType<typeof useCountdown>; startLabel?: string; small?: boolean }) {
  const sz = small ? ' btn-sm' : '';
  const fresh = timer.left === timer.total;
  return (
    <div className="row">
      {timer.running ? (
        <button type="button" className={`btn btn-secondary${sz}`} onClick={timer.stop}>
          Pause
        </button>
      ) : (
        <button type="button" className={`btn${sz}`} onClick={timer.start}>
          {fresh ? startLabel : 'Resume'}
        </button>
      )}
      {!fresh && (
        <button type="button" className={`btn btn-secondary${sz}`} onClick={() => timer.reset()}>
          Reset
        </button>
      )}
    </div>
  );
}

interface SpeechRec {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }>; resultIndex: number }) => void) | null;
  onend: (() => void) | null;
}

/** Dictation button (Chrome on Android and desktop). Hidden where unsupported. */
export function MicButton({ onText }: { onText: (t: string) => void }) {
  const W = window as unknown as { SpeechRecognition?: new () => SpeechRec; webkitSpeechRecognition?: new () => SpeechRec };
  const Rec = W.SpeechRecognition ?? W.webkitSpeechRecognition;
  const rec = useRef<SpeechRec | null>(null);
  const [on, setOn] = useState(false);
  if (!Rec) return null;
  function toggle() {
    if (on) {
      rec.current?.stop();
      return;
    }
    const r = new Rec!();
    r.continuous = true;
    r.interimResults = false;
    r.lang = 'en-US';
    r.onresult = (e) => {
      for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) onText(e.results[i][0].transcript.trim());
    };
    r.onend = () => setOn(false);
    rec.current = r;
    r.start();
    setOn(true);
  }
  return (
    <button type="button" className="btn btn-secondary btn-sm" onClick={toggle} aria-pressed={on}>
      {on ? '⏹ Stop dictation' : '🎤 Speak my answer'}
    </button>
  );
}

export function Rating({ value, onChange }: { value: number | null; onChange: (n: number) => void }) {
  return (
    <div>
      <p className="small">
        <strong>Rate your answer</strong> (1 = rough, 5 = interview-ready)
      </p>
      <div className="rating" role="group" aria-label="Self-rating">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} className={value === n ? 'on' : ''} aria-pressed={value === n} onClick={() => onChange(n)}>
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}
