import { Link } from 'react-router-dom';
import { useProgress } from '../state/ProgressContext';

const LABELS = {
  synced: { text: 'Synced', cls: 'ok', title: 'Your progress is saved to the cloud.' },
  saving: { text: 'Saving…', cls: 'busy', title: 'Saving your latest changes to the cloud.' },
  offline: { text: 'Offline', cls: 'warn', title: 'Saved on this device. It will sync when you are back online.' },
  error: { text: 'Sync issue', cls: 'warn', title: 'Saved on this device. Sync will retry automatically.' },
  local: { text: 'This device only', cls: 'muted', title: 'Sign in under Sync & settings to sync your phone and laptop.' },
} as const;

export default function SyncBadge() {
  const { status } = useProgress();
  const l = LABELS[status];
  return (
    <Link to="/settings" className={`sync-badge ${l.cls}`} title={l.title} aria-label={`Sync status: ${l.text}. ${l.title}`}>
      <span className="dot" aria-hidden />
      {l.text}
    </Link>
  );
}
