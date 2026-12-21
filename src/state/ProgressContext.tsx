import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import type { Progress } from '../lib/types';
import { loadLocal, saveLocal } from '../lib/storage';
import { mergeProgress, restampForImport, sameProgress } from '../lib/merge';
import { emptyProgress, normalize } from '../lib/progress';
import { pullRemote, pushRemote, redirectUrl, supabase, syncConfigured } from '../lib/sync';

export type SyncStatus = 'local' | 'synced' | 'saving' | 'offline' | 'error';

interface Ctx {
  progress: Progress;
  /** Apply a change. It saves to this device immediately, then syncs. */
  update: (fn: (p: Progress) => Progress) => void;
  status: SyncStatus;
  storageOk: boolean;
  email: string | null;
  /** Signed-in user's id (for private content), or null. */
  userId: string | null;
  syncConfigured: boolean;
  sendMagicLink: (email: string) => Promise<string | null>;
  verifyCode: (email: string, code: string) => Promise<string | null>;
  signOut: () => Promise<void>;
  syncNow: () => Promise<void>;
  resetAll: () => void;
  importBackup: (raw: unknown) => void;
}

const ProgressCtx = createContext<Ctx | null>(null);
const SYNC_DELAY = 1500;

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(() => loadLocal());
  const [session, setSession] = useState<Session | null>(null);
  const [status, setStatus] = useState<SyncStatus>('local');
  const [storageOk, setStorageOk] = useState(true);

  const latest = useRef(progress);
  const sessionRef = useRef<Session | null>(null);
  const inFlight = useRef(false);
  const again = useRef(false);
  const timer = useRef<number | undefined>(undefined);

  const commit = useCallback((p: Progress) => {
    latest.current = p;
    setProgress(p);
    setStorageOk(saveLocal(p));
  }, []);

  const syncNow = useCallback(async () => {
    const userId = sessionRef.current?.user.id;
    if (!supabase || !userId) {
      setStatus('local');
      return;
    }
    if (!navigator.onLine) {
      setStatus('offline');
      return;
    }
    if (inFlight.current) {
      again.current = true;
      return;
    }
    inFlight.current = true;
    setStatus('saving');
    try {
      const remote = await pullRemote(userId);
      const merged = remote ? mergeProgress(latest.current, remote) : latest.current;
      if (!remote || !sameProgress(merged, remote)) await pushRemote(userId, merged);
      // Merge again with whatever changed on this device while we were waiting.
      const final = mergeProgress(latest.current, merged);
      if (!sameProgress(final, latest.current)) commit(final);
      setStatus('synced');
    } catch {
      setStatus(navigator.onLine ? 'error' : 'offline');
    } finally {
      inFlight.current = false;
      if (again.current) {
        again.current = false;
        void syncNow();
      }
    }
  }, [commit]);

  const scheduleSync = useCallback(() => {
    if (!sessionRef.current) return;
    setStatus(navigator.onLine ? 'saving' : 'offline');
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => void syncNow(), SYNC_DELAY);
  }, [syncNow]);

  const update = useCallback(
    (fn: (p: Progress) => Progress) => {
      commit(fn(latest.current));
      scheduleSync();
    },
    [commit, scheduleSync],
  );

  // Sign-in state.
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      sessionRef.current = data.session;
      setSession(data.session);
      if (data.session) void syncNow();
    });
    const { data: sub } = supabase.auth.onAuthStateChange((event, s) => {
      sessionRef.current = s;
      setSession(s);
      if (event === 'SIGNED_IN') {
        // Tidy the ?code=... left in the address bar by the magic link.
        if (window.location.search.includes('code=')) {
          window.history.replaceState(null, '', window.location.pathname + window.location.hash);
        }
        void syncNow();
      }
      if (event === 'SIGNED_OUT') setStatus('local');
    });
    return () => sub.subscription.unsubscribe();
  }, [syncNow]);

  // Sync when the connection comes back, when the app returns to the foreground, and every minute.
  useEffect(() => {
    const onOnline = () => void syncNow();
    const onOffline = () => sessionRef.current && setStatus('offline');
    const onVisible = () => document.visibilityState === 'visible' && void syncNow();
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    document.addEventListener('visibilitychange', onVisible);
    const interval = window.setInterval(() => sessionRef.current && void syncNow(), 60_000);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      document.removeEventListener('visibilitychange', onVisible);
      window.clearInterval(interval);
    };
  }, [syncNow]);

  // Another tab on this device changed progress.
  useEffect(() => {
    const onStorage = () => {
      const merged = mergeProgress(latest.current, loadLocal());
      if (!sameProgress(merged, latest.current)) commit(merged);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [commit]);

  const sendMagicLink = useCallback(async (email: string) => {
    if (!supabase) return 'Sync is not set up yet.';
    const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: redirectUrl() } });
    return error ? error.message : null;
  }, []);

  const verifyCode = useCallback(async (email: string, code: string) => {
    if (!supabase) return 'Sync is not set up yet.';
    const { error } = await supabase.auth.verifyOtp({ email, token: code.trim(), type: 'email' });
    return error ? error.message : null;
  }, []);

  const signOut = useCallback(async () => {
    await supabase?.auth.signOut();
  }, []);

  const resetAll = useCallback(() => {
    // Keep preferences; everything else is marked as reset on every device at the next sync.
    const fresh = { ...emptyProgress(Date.now()), settings: latest.current.settings };
    commit(fresh);
    scheduleSync();
  }, [commit, scheduleSync]);

  const importBackup = useCallback(
    (raw: unknown) => {
      const imported = restampForImport(normalize(raw));
      commit(mergeProgress(latest.current, imported));
      scheduleSync();
    },
    [commit, scheduleSync],
  );

  const value = useMemo<Ctx>(
    () => ({
      progress,
      update,
      status: session ? status : 'local',
      storageOk,
      email: session?.user.email ?? null,
      userId: session?.user.id ?? null,
      syncConfigured,
      sendMagicLink,
      verifyCode,
      signOut,
      syncNow,
      resetAll,
      importBackup,
    }),
    [progress, update, status, session, storageOk, sendMagicLink, verifyCode, signOut, syncNow, resetAll, importBackup],
  );

  return <ProgressCtx.Provider value={value}>{children}</ProgressCtx.Provider>;
}

export function useProgress(): Ctx {
  const ctx = useContext(ProgressCtx);
  if (!ctx) throw new Error('useProgress must be used inside <ProgressProvider>');
  return ctx;
}
