import { useMemo } from 'react';
import { flashcards } from '../content';
import type { Flashcard } from '../content/types';
import { useProgress } from './ProgressContext';

/** Flashcards to show: Firm-only cards appear only after sign-in. */
export function useVisibleCards(): Flashcard[] {
  const signedIn = !!useProgress().email;
  return useMemo(() => (signedIn ? flashcards : flashcards.filter((c) => !c.firmOnly)), [signedIn]);
}

export function useSignedIn(): boolean {
  return !!useProgress().email;
}
