import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SearchScreen from '../../components/sim/SearchScreen';
import { decodeShare } from '../../lib/simSearch';
import type { SearchState } from '../../content/simulator/types';

const INDEX_SECONDS = 20;

/** Free practice search. A shared link (?q=…) opens with that search. */
export default function SimSearchPage() {
  const [params] = useSearchParams();
  const initial = useMemo(() => decodeShare(params.toString(), 'associate'), [params]);
  const [state, setState] = useState<SearchState>(initial);
  const [selected, setSelected] = useState<string[]>([]);
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());

  useEffect(() => setState(initial), [initial]);
  useEffect(() => {
    if (savedAt === null) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [savedAt]);

  const left = savedAt === null ? null : Math.max(0, INDEX_SECONDS - Math.floor((now - savedAt) / 1000));
  const indexed = left === 0;

  return (
    <div className="stack sim-wide">
      <div className="row-between">
        <h1>Practice search</h1>
        <Link to="/simulator" className="small">
          ← Simulator
        </Link>
      </div>
      <SearchScreen state={state} onChange={(s) => setState(s)} indexed={indexed} selected={selected} onSelect={setSelected} extras />
      <div className="sim-index">
        {savedAt === null ? (
          <>
            <strong>Try it:</strong> pretend Marcus Lee just saved a response brief in the Okafor case to the DMS.{' '}
            <button className="link-btn" onClick={() => { setSavedAt(Date.now()); setNow(Date.now()); }}>
              Simulate saving a new document
            </button>
            , then search <code>Okafor sanctions</code>.
          </>
        ) : indexed ? (
          <>✅ Indexed. Search <code>Okafor sanctions</code> now. In real life this takes a few minutes, up to about an hour.</>
        ) : (
          <>⏳ Saved to the DMS. Syncing and indexing… about {left} s left (simulated; real life: a few minutes, up to about an hour).</>
        )}
      </div>
    </div>
  );
}
