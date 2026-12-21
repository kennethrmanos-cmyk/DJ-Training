import type { ReactNode } from 'react';
import type { Device } from '../lib/types';

import { useProfile } from '../state/useFirm';

export function ProgressBar({ value, label }: { value: number; label?: string }) {
  const pct = Math.round(Math.min(1, Math.max(0, value)) * 100);
  return (
    <div className="bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <div className="bar-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function DeviceTag({ device }: { device: Device }) {
  return device === 'phone' ? (
    <span className="tag tag-phone" title="Works well on a phone">📱 Phone-friendly</span>
  ) : (
    <span className="tag tag-laptop" title="Better on a laptop">💻 Better on laptop</span>
  );
}

/** "Typical setup" tag; names the firm only once private content has loaded. */
export function ConfirmSetup() {
  const firm = useProfile()?.firmShort;
  return (
    <span className="tag tag-confirm" title="Setups vary from firm to firm: ask in the interview.">
      {firm ? `Typical setup: confirm at ${firm}` : 'Typical setup: confirm with the firm'}
    </span>
  );
}

export function Card({ title, children, className = '' }: { title?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`card ${className}`}>
      {title && <h2 className="card-title">{title}</h2>}
      {children}
    </section>
  );
}

export function PhaseNote({ phase }: { phase: number }) {
  return <span className="tag tag-soon">Coming in Phase {phase}</span>;
}
