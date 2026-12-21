import { usePrivate } from './PrivateContent';
import { useSignedIn } from './useCards';
import type { PrivateInterviewer } from '../content/interview/types';

/** Who plays the role plays: a name from private content when signed in, otherwise "The interviewer". */
export function useInterviewer(): string {
  const signedIn = useSignedIn();
  const who = usePrivate<PrivateInterviewer>('interviewer');
  return signedIn && who?.name ? who.name : 'The interviewer';
}
