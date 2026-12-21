import type { Progress } from './types';
import { emptyProgress, normalize } from './progress';

const KEY = 'dj-training-progress-v1';
// Earlier builds used a different prefix; read that once so no progress is lost.
const LEGACY = /-training-progress-v1$/;

function legacyRaw(): string | null {
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k !== KEY && LEGACY.test(k)) return localStorage.getItem(k);
  }
  return null;
}

/** Loads progress from this browser. Never throws: bad or missing data gives a fresh start. */
export function loadLocal(): Progress {
  try {
    const raw = localStorage.getItem(KEY) ?? legacyRaw();
    return normalize(raw ? JSON.parse(raw) : null);
  } catch {
    return emptyProgress();
  }
}

/** Saves progress to this browser. Returns false if storage is full or blocked (e.g. private mode). */
export function saveLocal(p: Progress): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
    return true;
  } catch {
    return false;
  }
}

export function downloadJson(filename: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
