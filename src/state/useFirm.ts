import { useMemo } from 'react';
import type { FirmPack, PrivateProfile } from '../content/types';
import { interviewQuestions } from '../content/interview/questions';
import type { InterviewQuestion } from '../content/interview/types';
import { usePrivate } from './PrivateContent';
import { useSignedIn } from './useCards';
import { useProgress } from './ProgressContext';
import { planWindow, targetFrom, type PlanWindow } from '../lib/dates';

// Firm-specific content is private: it's uploaded from src/private/ and only
// loads after sign-in. Signed out (or before uploading), the app is generic.

const EMPTY: FirmPack = {};

export function useProfile(): PrivateProfile | undefined {
  const signedIn = useSignedIn();
  const p = usePrivate<PrivateProfile>('profile');
  return signedIn ? p : undefined;
}

export function useFirmPack(): FirmPack {
  const signedIn = useSignedIn();
  const pack = usePrivate<FirmPack>('firm-pack');
  return signedIn && pack ? pack : EMPTY;
}

/** "the firm" until the private profile loads. */
export function useFirmName(): string {
  return useProfile()?.firmShort ?? 'the firm';
}

/** Public questions plus any firm-specific ones from the private pack. */
export function useInterviewQuestions(): InterviewQuestion[] {
  const pack = useFirmPack();
  return useMemo(() => [...interviewQuestions, ...(pack.questions ?? [])], [pack]);
}

/** The interview (or target) moment in ms: the private profile, else the date set in Settings. */
export function useTarget(): number | null {
  const profile = useProfile();
  const { progress } = useProgress();
  return targetFrom(profile?.interviewAt, progress.settings.v.targetDate);
}

/** Target moment, last study day and the three focus days. */
export function usePlanWindow(today: string): { target: number | null } & PlanWindow {
  const target = useTarget();
  return useMemo(() => ({ target, ...planWindow(target, today) }), [target, today]);
}
