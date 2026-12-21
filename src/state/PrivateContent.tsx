import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { supabase } from '../lib/sync';
import { useProgress } from './ProgressContext';

// Personal interview content (STAR answers, pitch, notes about the interview)
// never ships in the public repo or bundle. It lives in the Supabase
// private_content table (owner-only row-level security) and loads here only
// after sign-in. A copy is cached on this device so it works offline, and is
// removed on sign-out.

type Items = Record<string, unknown>;

interface PrivateCtx {
  items: Items;
  status: 'signed-out' | 'loading' | 'ready' | 'error';
  refresh: () => Promise<void>;
  /** Uploads items (key → JSON) using the signed-in user's own session. */
  upload: (items: Items) => Promise<string | null>;
}

const Ctx = createContext<PrivateCtx | null>(null);
const cacheKey = (userId: string) => `dj-private-${userId}`;
const CACHE_PREFIX = 'dj-private-';

function readCache(userId: string): Items {
  try {
    return JSON.parse(localStorage.getItem(cacheKey(userId)) ?? '{}') as Items;
  } catch {
    return {};
  }
}

function clearCaches() {
  try {
    for (const k of Object.keys(localStorage)) if (k.startsWith(CACHE_PREFIX)) localStorage.removeItem(k);
  } catch {
    /* ignore */
  }
}

export function PrivateContentProvider({ children }: { children: ReactNode }) {
  const { userId } = useProgress();
  const [items, setItems] = useState<Items>({});
  const [status, setStatus] = useState<PrivateCtx['status']>('signed-out');

  const refresh = useCallback(async () => {
    if (!supabase || !userId) return;
    setStatus('loading');
    const { data, error } = await supabase.from('private_content').select('key, data');
    if (error) {
      setStatus('error');
      return;
    }
    const next: Items = {};
    for (const row of data ?? []) next[row.key as string] = row.data;
    setItems(next);
    setStatus('ready');
    try {
      localStorage.setItem(cacheKey(userId), JSON.stringify(next));
    } catch {
      /* storage full: keep in memory */
    }
  }, [userId]);

  useEffect(() => {
    if (!userId) {
      setItems({});
      setStatus('signed-out');
      clearCaches();
      return;
    }
    const cached = readCache(userId);
    if (Object.keys(cached).length) {
      setItems(cached);
      setStatus('ready');
    }
    void refresh();
  }, [userId, refresh]);

  const upload = useCallback(
    async (toUpload: Items) => {
      if (!supabase || !userId) return 'Sign in first.';
      const rows = Object.entries(toUpload).map(([key, data]) => ({ user_id: userId, key, data, updated_at: new Date().toISOString() }));
      if (!rows.length) return 'Nothing to upload.';
      const { error } = await supabase.from('private_content').upsert(rows, { onConflict: 'user_id,key' });
      if (error) return error.message;
      await refresh();
      return null;
    },
    [userId, refresh],
  );

  const value = useMemo(() => ({ items, status, refresh, upload }), [items, status, refresh, upload]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function usePrivateContent(): PrivateCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error('usePrivateContent must be used inside PrivateContentProvider');
  return c;
}

/** One private item by key, or undefined when signed out or missing. */
export function usePrivate<T>(key: string): T | undefined {
  return usePrivateContent().items[key] as T | undefined;
}
