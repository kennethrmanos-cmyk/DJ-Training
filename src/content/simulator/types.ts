// Types for the DeepJudge-style Search Simulator. Everything here is fictional
// practice data: no real people, clients, matters or firm documents.

export type Practice =
  | 'Government Liability'
  | 'Insurance Coverage'
  | 'Construction'
  | 'Employment'
  | 'Professional Liability'
  | 'General Liability';

export type DocKind = 'document' | 'email' | 'attachment';

export interface SimDoc {
  id: string;
  /** iManage-style number.version, e.g. 2148831.3 */
  docNum: string;
  title: string;
  /** AI-Predicted Property (SALI-style document type). */
  type: string;
  /** AI-Predicted Class, for contracts only. */
  aiClass?: string;
  practice: Practice;
  client: string;
  matter: string;
  matterId: string;
  author: string;
  office: string;
  /** Created date, YYYY-MM-DD. */
  date: string;
  kind: DocKind;
  /** Has tracked changes (hidden by the Redline pre-set). */
  redline?: boolean;
  /** Documents with the same group are duplicates/versions of each other. */
  dupGroup?: string;
  /** iManage security "Private" to this user id. */
  privateTo?: string;
  /** Only appears after the "save a new document" simulation finishes indexing. */
  justSaved?: boolean;
  paragraphs: string[];
}

export interface SimUser {
  id: string;
  name: string;
  role: string;
  office: string;
  /** Matter ids this user is ethically walled off from. */
  walledFrom: string[];
}

export type FilterField = 'type' | 'aiClass' | 'practice' | 'client' | 'matter' | 'author' | 'office';
export type DateRange = 'any' | 'last2m' | 'last12m' | '2026' | '2025' | '2024' | 'older';
export type SortOrder = 'relevance' | 'newest' | 'oldest';

export interface SearchState {
  q: string;
  viewer: string;
  presets: { emails: boolean; attachments: boolean; redlines: boolean };
  include: Partial<Record<FilterField, string[]>>;
  exclude: Partial<Record<FilterField, string[]>>;
  date: DateRange;
  sort: SortOrder;
  view: 'list' | 'table';
}

export interface Challenge {
  id: string;
  title: string;
  prompt: string;
  /** Who you're searching as. */
  viewer: string;
  /** Correct document ids (any member of a duplicate group counts). */
  targets: string[];
  /** True when the answer is a set and you should select all of them. */
  selectAll?: boolean;
  /** Steps an efficient searcher needs. */
  par: number;
  /** The fast route, shown after you submit. */
  solution: Pick<SearchState, 'q'> & Partial<SearchState>;
  tip: string;
  /** Requires the "save a new document" simulation first. */
  needsSave?: boolean;
}

export interface FixPuzzle {
  id: string;
  title: string;
  /** What the user told you. */
  complaint: string;
  /** The broken setup. */
  broken: Partial<SearchState> & { q: string; viewer: string };
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  /** A working setup to compare with (omit when "working as designed"). */
  fixed?: Partial<SearchState> & { q: string; viewer: string };
  /** The document the user was after (used by tests). */
  target?: string;
}
