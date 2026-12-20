import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Progress } from './types';
import { normalize } from './progress';

// Supabase is optional: without the two environment variables the app runs
// local-only (with Export/Import as the backup). Only the PUBLIC anon key is
// used here; row-level security on the table keeps each user's row private.

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const syncConfigured = !!(url && anonKey);

export const supabase: SupabaseClient | null = syncConfigured
  ? createClient(url!, anonKey!, {
      auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    })
  : null;

const TABLE = 'progress';

export async function pullRemote(userId: string): Promise<Progress | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.from(TABLE).select('data').eq('user_id', userId).maybeSingle();
  if (error) throw error;
  return data ? normalize(data.data) : null;
}

export async function pushRemote(userId: string, p: Progress): Promise<void> {
  if (!supabase) return;
  const { error } = await supabase
    .from(TABLE)
    .upsert({ user_id: userId, data: p, updated_at: new Date().toISOString() }, { onConflict: 'user_id' });
  if (error) throw error;
}

/** The page the magic link should come back to (works locally and on GitHub Pages). */
export function redirectUrl(): string {
  return window.location.origin + window.location.pathname;
}
