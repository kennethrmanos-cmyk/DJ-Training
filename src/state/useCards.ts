import { useMemo } from 'react';
import { flashcards } from '../content';
import type { Flashcard } from '../content/types';
import { useProgress } from './ProgressContext';
import { useFirmPack } from './useFirm';

/** Flashcards to show: the public deck, plus firm-only cards and notes from private content after sign-in. */
export function useVisibleCards(): Flashcard[] {
  const pack = useFirmPack();
  return useMemo(() => {
    const notes = pack.cardNotes ?? {};
    const base = flashcards.map((c) => (notes[c.id] ? { ...c, firmNote: notes[c.id] } : c));
    return [...base, ...(pack.cards ?? [])];
  }, [pack]);
}

export function useSignedIn(): boolean {
  return !!useProgress().email;
}
