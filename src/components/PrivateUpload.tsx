import { useState } from 'react';
import { localPrivateItems } from '../lib/privateLocal';
import { usePrivateContent } from '../state/PrivateContent';
import { Card } from './ui';

/** Settings card: shows what private content is loaded, and uploads it from the laptop. */
export default function PrivateUpload() {
  const { items, status, upload, refresh } = usePrivateContent();
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const localCount = Object.keys(localPrivateItems).length;
  const loaded = Object.keys(items).length;

  return (
    <Card title="Private interview content">
      <p className="small">
        Your personal answers load from your account only after sign-in. They are never in the public code.{' '}
        {status === 'loading' ? 'Loading…' : status === 'error' ? 'Couldn’t load them right now.' : `${loaded} item${loaded === 1 ? '' : 's'} loaded.`}
      </p>
      <div className="row">
        <button className="btn btn-secondary" onClick={() => void refresh()}>
          Reload
        </button>
        {localCount > 0 && (
          <button
            className="btn"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              const err = await upload(localPrivateItems);
              setBusy(false);
              setMsg(err ? `Upload failed: ${err}` : `Uploaded ${localCount} items.`);
            }}
          >
            Upload {localCount} items from this computer
          </button>
        )}
      </div>
      {msg && <p className="small">{msg}</p>}
    </Card>
  );
}
