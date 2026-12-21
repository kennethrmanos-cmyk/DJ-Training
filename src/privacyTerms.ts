// Words that must never appear in the public repo: the interview firm, personal
// names, the interview date. The lists themselves are private (src/private/terms.ts,
// git-ignored), so these checks run on the laptop before each commit. In the public
// CI build the file is missing and the patterns match nothing.

type Terms = { personalTerms?: string[]; firmTerms?: string[] };
const files = Object.values(import.meta.glob<Terms>('./private/terms.ts', { eager: true }));

const esc = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function pattern(terms: string[], flags = ''): RegExp {
  return terms.length ? new RegExp(`(?<![\\w])(${terms.map(esc).join('|')})(?![\\w])`, flags) : /(?!)/;
}

export const HAS_PRIVATE_TERMS = files.length > 0;
/** The interview firm (any case) and the interview date. */
export const FIRM = pattern(files.flatMap((f) => f.firmTerms ?? []), 'i');
/** Interviewers, employer, home town, the candidate's own name. */
export const PERSONAL = pattern(files.flatMap((f) => f.personalTerms ?? []));
