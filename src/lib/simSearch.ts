import type { DateRange, FilterField, SearchState, SimDoc, SimUser } from '../content/simulator/types';

// The Search Simulator's engine. It's a teaching simulation of DeepJudge-style
// search, not the real thing: "semantic" matching is keyword matching plus a
// synonym list, which is enough to show why concept search beats exact words.

// ---------- Text helpers ----------

export function normalizeText(s: string): string {
  return s
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/§/g, ' ')
    .replace(/[–—]/g, ' ');
}

/** Light stemming so "motions" matches "motion" and "policies" matches "policy". */
export function stem(w: string): string {
  if (w.length > 4 && w.endsWith('ies')) return w.slice(0, -3) + 'y';
  if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') && !w.endsWith('us') && !w.endsWith('is')) return w.slice(0, -1);
  return w;
}

export function tokens(s: string): string[] {
  return normalizeText(s)
    .split(/[^a-z0-9']+/)
    .map((w) => w.replace(/^'+|'+$/g, '').replace(/'s$/, ''))
    .filter(Boolean)
    .map(stem);
}

function containsSeq(hay: string[], needle: string[]): boolean {
  if (!needle.length) return true;
  outer: for (let i = 0; i + needle.length <= hay.length; i++) {
    for (let j = 0; j < needle.length; j++) if (hay[i + j] !== needle[j]) continue outer;
    return true;
  }
  return false;
}

/** All the searchable text of a document, as tokens. */
export function docTokens(d: SimDoc): string[] {
  return tokens([d.title, d.type, d.aiClass ?? '', ...d.paragraphs].join(' \n '));
}

// ---------- Synonyms: the "semantic" part of the simulation ----------

/** Each group is one concept. Any phrase in a group matches the others. */
export const SYNONYMS: string[][] = [
  ['msj', 'summary judgment', 'motion for summary judgment'],
  ['qualified immunity', 'qi', 'clearly established'],
  ['1983', 'section 1983', 'civil rights', 'constitutional claim'],
  ['excessive force', 'use of force', 'takedown', 'force'],
  ['false arrest', 'unlawful arrest', 'warrantless arrest', 'probable cause'],
  ['late notice', 'untimely tender', 'late tender', 'delayed notice', 'notice condition', 'untimely notice'],
  ['coverage opinion', 'coverage analysis', 'coverage position', 'coverage'],
  ['additional insured', 'ai endorsement', 'additional insured endorsement'],
  ['deposition outline', 'depo outline', 'deposition prep', 'outline'],
  ['deposition', 'depo'],
  ['expert', 'engineer', 'engineering expert', 'expert witness'],
  ['budget', 'litigation budget', 'fee estimate'],
  ['approve', 'approved', 'sign off', 'authorized'],
  ['settlement', 'release', 'resolution', 'settle'],
  ['slip and fall', 'premises liability', 'slipped', 'fall'],
  ['retaliation', 'retaliatory', 'retaliate'],
  ['accommodation', 'interactive process', 'ada'],
  ['motion to compel', 'compel', 'discovery motion'],
  ['mediation statement', 'mediation brief', 'mediation'],
  ['malpractice', 'professional negligence', 'standard of care'],
  ['construction defect', 'water intrusion', 'defect', 'leak'],
  ['reporting letter', 'status report', 'carrier report', 'report to client', 'quarterly report'],
  ['initial case report', 'initial report', 'first report', 'icr'],
  ['monell', 'municipal liability', 'policy or custom'],
  ['deliberate indifference', 'medical care', 'medical needs'],
  ['sanction', 'spoliation'],
  ['tolling agreement', 'tolling', 'statute of limitations'],
  ['brief', 'motion', 'memorandum', 'response brief'],
];

/** Words ignored in semantic mode, so chat-style queries still mostly work. */
const STOP = new Set(
  tokens(
    'a an the of for to in on at by with from and or about any all me my our we us i you can could please find show get give look looking need want some that this these those is are was were be did do does have has had which what where who how every documents document file files copy copies one ones related re regarding like',
  ),
);

interface Concept {
  /** Each alternative is a token sequence. */
  alts: string[][];
  label: string;
}

/** Splits free text into concepts, grouping multi-word synonyms first. */
export function concepts(text: string): Concept[] {
  const toks = tokens(text);
  const out: Concept[] = [];
  const groups = SYNONYMS.map((g) => g.map((p) => tokens(p))).map((alts) => alts.sort((a, b) => b.length - a.length));
  // Longest phrase first, scanning left to right.
  let i = 0;
  while (i < toks.length) {
    let matched: { group: string[][]; len: number } | null = null;
    for (const g of groups) {
      for (const alt of g) {
        if (alt.length && alt.every((w, j) => toks[i + j] === w) && (!matched || alt.length > matched.len)) {
          matched = { group: g, len: alt.length };
        }
      }
    }
    if (matched) {
      out.push({ alts: matched.group, label: toks.slice(i, i + matched.len).join(' ') });
      i += matched.len;
    } else {
      if (!STOP.has(toks[i])) out.push({ alts: [[toks[i]]], label: toks[i] });
      i++;
    }
  }
  // Drop repeated concepts.
  const seen = new Set<string>();
  return out.filter((c) => {
    const k = c.alts.map((a) => a.join(' ')).join('|');
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

// ---------- Query parsing ----------

export interface ParsedQuery {
  boolean: boolean;
  /** Free text left after operators are removed (semantic mode). */
  text: string;
  required: string[][];
  excluded: string[][];
  /** Raw operator chips for display. */
  chips: { kind: 'required' | 'excluded'; text: string }[];
}

const BOOLEAN_RE = /\b(AND|OR|NOT|NEAR)\b|[()]/;

export function isBooleanQuery(q: string): boolean {
  // Operators must be typed in capitals, as in DeepJudge's Boolean Mode.
  return BOOLEAN_RE.test(q.replace(/"[^"]*"/g, ''));
}

export function parseQuery(q: string): ParsedQuery {
  const required: string[][] = [];
  const excluded: string[][] = [];
  const chips: ParsedQuery['chips'] = [];
  if (isBooleanQuery(q)) return { boolean: true, text: q, required, excluded, chips };
  // [+|-]"phrase"  or  [+|-]word
  const re = /([+-]?)"([^"]+)"|([+-])([^\s"]+)/g;
  const text = q.replace(re, (_m, sign1: string, phrase: string, sign2: string, word: string) => {
    const sign = phrase !== undefined ? sign1 : sign2;
    const body = phrase !== undefined ? phrase : word;
    const toks = tokens(body);
    if (!toks.length) return ' ';
    if (sign === '-') {
      excluded.push(toks);
      chips.push({ kind: 'excluded', text: phrase !== undefined ? `"${body}"` : body });
    } else {
      // "phrase" on its own and +word both require the text.
      required.push(toks);
      chips.push({ kind: 'required', text: phrase !== undefined ? `"${body}"` : body });
    }
    // A required phrase still counts toward relevance.
    return sign === '-' ? ' ' : ` ${body} `;
  });
  return { boolean: false, text: text.replace(/\s+/g, ' ').trim(), required, excluded, chips };
}

// ---------- Boolean Mode ----------

type BoolNode =
  | { op: 'term'; toks: string[] }
  | { op: 'and' | 'or'; a: BoolNode; b: BoolNode }
  | { op: 'not'; a: BoolNode }
  | { op: 'near'; a: string[]; b: string[] };

export class BooleanSyntaxError extends Error {}

function lexBoolean(q: string): string[] {
  const out: string[] = [];
  const re = /"([^"]*)"|\(|\)|[^\s()"]+/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(q))) out.push(m[1] !== undefined ? `"${m[1]}"` : m[0]);
  return out;
}

export function parseBoolean(q: string): BoolNode {
  const toks = lexBoolean(q);
  let i = 0;
  const peek = () => toks[i];
  const isOp = (t?: string) => t === 'AND' || t === 'OR' || t === 'NOT' || t === 'NEAR' || t === ')';

  function primary(): BoolNode {
    const t = toks[i++];
    if (t === undefined) throw new BooleanSyntaxError('The search ends with an operator. Add a term after it.');
    if (t === '(') {
      const n = orExpr();
      if (toks[i++] !== ')') throw new BooleanSyntaxError('A bracket is missing its closing ")".');
      return n;
    }
    if (t === 'NOT') return { op: 'not', a: primary() };
    if (isOp(t)) throw new BooleanSyntaxError(`"${t}" needs a term before and after it.`);
    const words = tokens(t.replace(/^"|"$/g, ''));
    if (peek() === 'NEAR') {
      i++;
      const right = toks[i++];
      if (!right || isOp(right) || right === '(') throw new BooleanSyntaxError('NEAR needs a word on each side.');
      return { op: 'near', a: words, b: tokens(right.replace(/^"|"$/g, '')) };
    }
    return { op: 'term', toks: words };
  }
  // Adjacent terms are joined by AND; "a NOT b" means a AND NOT b.
  function andExpr(): BoolNode {
    let left = primary();
    while (i < toks.length && peek() !== 'OR' && peek() !== ')') {
      if (peek() === 'AND') i++;
      const right = primary();
      left = { op: 'and', a: left, b: right };
    }
    return left;
  }
  function orExpr(): BoolNode {
    let left = andExpr();
    while (peek() === 'OR') {
      i++;
      left = { op: 'or', a: left, b: andExpr() };
    }
    return left;
  }
  const tree = orExpr();
  if (i < toks.length) throw new BooleanSyntaxError('There is an extra ")" in the search.');
  return tree;
}

const NEAR_WINDOW = 10;

function evalBoolean(n: BoolNode, toks: string[]): boolean {
  switch (n.op) {
    case 'term':
      return containsSeq(toks, n.toks);
    case 'and':
      return evalBoolean(n.a, toks) && evalBoolean(n.b, toks);
    case 'or':
      return evalBoolean(n.a, toks) || evalBoolean(n.b, toks);
    case 'not':
      return !evalBoolean(n.a, toks);
    case 'near': {
      const pa: number[] = [];
      const pb: number[] = [];
      for (let i = 0; i < toks.length; i++) {
        if (n.a.every((w, j) => toks[i + j] === w)) pa.push(i);
        if (n.b.every((w, j) => toks[i + j] === w)) pb.push(i);
      }
      return pa.some((x) => pb.some((y) => Math.abs(x - y) <= NEAR_WINDOW));
    }
  }
}

function booleanTerms(n: BoolNode): string[][] {
  switch (n.op) {
    case 'term':
      return [n.toks];
    case 'and':
    case 'or':
      return [...booleanTerms(n.a), ...booleanTerms(n.b)];
    case 'not':
      return [];
    case 'near':
      return [n.a, n.b];
  }
}

// ---------- Permissions, pre-sets, filters and dates ----------

export function canSee(d: SimDoc, user: SimUser, indexed: boolean): boolean {
  if (d.justSaved && !indexed) return false;
  if (d.privateTo && d.privateTo !== user.id) return false;
  if (user.walledFrom.includes(d.matterId)) return false;
  return true;
}

export function passesPresets(d: SimDoc, p: SearchState['presets']): boolean {
  if (p.emails && d.kind === 'email') return false;
  if (p.attachments && d.kind === 'attachment') return false;
  if (p.redlines && d.redline) return false;
  return true;
}

export const FILTER_FIELDS: { field: FilterField; label: string }[] = [
  { field: 'type', label: 'Document type (AI-Predicted Property)' },
  { field: 'aiClass', label: 'Contract type (AI-Predicted Class)' },
  { field: 'practice', label: 'Practice area' },
  { field: 'client', label: 'Client' },
  { field: 'matter', label: 'Matter' },
  { field: 'author', label: 'Author' },
  { field: 'office', label: 'Office' },
];

export function fieldValue(d: SimDoc, f: FilterField): string | undefined {
  return d[f];
}

export function passesFilters(d: SimDoc, s: Pick<SearchState, 'include' | 'exclude'>): boolean {
  for (const { field } of FILTER_FIELDS) {
    const inc = s.include[field];
    const v = fieldValue(d, field);
    if (inc?.length && (!v || !inc.includes(v))) return false;
    const exc = s.exclude[field];
    if (exc?.length && v && exc.includes(v)) return false;
  }
  return true;
}

export const DATE_LABELS: Record<DateRange, string> = {
  any: 'Any time',
  last2m: 'Last 2 months',
  last12m: 'Last 12 months',
  '2026': '2026',
  '2025': '2025',
  '2024': '2024',
  older: 'Before 2024',
};

function addDays(iso: string, n: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

export function passesDate(d: SimDoc, range: DateRange, today: string): boolean {
  switch (range) {
    case 'any':
      return true;
    case 'last2m':
      return d.date >= addDays(today, -61);
    case 'last12m':
      return d.date >= addDays(today, -365);
    case 'older':
      return d.date < '2024-01-01';
    default:
      return d.date.startsWith(range);
  }
}

// ---------- Search ----------

export type Relevance = 'High' | 'Medium' | 'Low';

export interface SimResult {
  doc: SimDoc;
  score: number;
  relevance: Relevance;
  /** The paragraph that best matches (the preview). */
  preview: string;
  /** Other copies hidden behind the duplicates indicator. */
  duplicates: SimDoc[];
}

export interface SearchOutput {
  results: SimResult[];
  boolean: boolean;
  error?: string;
  chips: ParsedQuery['chips'];
  /** Visible documents after permissions, pre-sets and date (before metadata filters), for facet counts. */
  facetBase: SimDoc[];
  /** How many matching documents the pre-set filters hid. */
  hiddenByPresets: number;
}

function bestParagraph(d: SimDoc, alts: string[][][]): string {
  let best = d.paragraphs[0] ?? '';
  let bestHits = -1;
  for (const p of d.paragraphs) {
    const t = tokens(p);
    const hits = alts.filter((group) => group.some((a) => containsSeq(t, a))).length;
    if (hits > bestHits) {
      best = p;
      bestHits = hits;
    }
  }
  return best;
}

/** Scores one document against semantic concepts: title hits count triple. */
function semanticScore(d: SimDoc, cs: Concept[]): { score: number; coverage: number } {
  if (!cs.length) return { score: 0, coverage: 1 };
  const title = tokens(`${d.title} ${d.type} ${d.aiClass ?? ''}`);
  const body = tokens(d.paragraphs.join(' \n '));
  let score = 0;
  let covered = 0;
  for (const c of cs) {
    const inTitle = c.alts.some((a) => containsSeq(title, a));
    const inBody = c.alts.some((a) => containsSeq(body, a));
    if (inTitle || inBody) covered++;
    score += (inTitle ? 3 : 0) + (inBody ? 1 : 0);
  }
  return { score, coverage: covered / cs.length };
}

export function runSearch(
  docs: SimDoc[],
  s: SearchState,
  user: SimUser,
  opts: { indexed: boolean; today: string },
): SearchOutput {
  const q = s.q.trim();
  const parsed = parseQuery(q);
  let tree: BoolNode | null = null;
  let error: string | undefined;
  if (parsed.boolean) {
    try {
      tree = parseBoolean(q);
    } catch (e) {
      error = e instanceof BooleanSyntaxError ? e.message : 'The Boolean search could not be read.';
    }
  }
  const cs = parsed.boolean ? [] : concepts(parsed.text);

  const visible = docs.filter((d) => canSee(d, user, opts.indexed) && passesDate(d, s.date, opts.today));
  const matched: { doc: SimDoc; score: number; coverage: number }[] = [];
  if (!error) {
    for (const d of visible) {
      const toks = docTokens(d);
      if (tree) {
        if (!evalBoolean(tree, toks)) continue;
        const terms = booleanTerms(tree);
        const score = terms.filter((t) => containsSeq(toks, t)).length;
        matched.push({ doc: d, score, coverage: 1 });
        continue;
      }
      if (parsed.required.some((r) => !containsSeq(toks, r))) continue;
      if (parsed.excluded.some((r) => containsSeq(toks, r))) continue;
      const { score, coverage } = semanticScore(d, cs);
      // Concept search: a document needs at least half of the query's concepts.
      if (cs.length && coverage < 0.5) continue;
      matched.push({ doc: d, score: score * coverage, coverage });
    }
  }

  const afterPresets = matched.filter((m) => passesPresets(m.doc, s.presets));
  const hiddenByPresets = matched.length - afterPresets.length;
  const filtered = afterPresets.filter((m) => passesFilters(m.doc, s));

  const maxScore = Math.max(1, ...filtered.map((m) => m.score));
  const sorted = [...filtered].sort((a, b) => {
    if (s.sort === 'newest') return b.doc.date.localeCompare(a.doc.date);
    if (s.sort === 'oldest') return a.doc.date.localeCompare(b.doc.date);
    return b.score - a.score || b.doc.date.localeCompare(a.doc.date);
  });

  // Group duplicates under the first (highest-ranked) copy.
  const groups = new Map<string, SimResult>();
  const results: SimResult[] = [];
  const altsForPreview = tree ? booleanTerms(tree).map((t) => [t]) : cs.map((c) => c.alts);
  for (const m of sorted) {
    const g = m.doc.dupGroup;
    if (g && groups.has(g)) {
      groups.get(g)!.duplicates.push(m.doc);
      continue;
    }
    const ratio = m.score / maxScore;
    const relevance: Relevance =
      !q || tree ? 'Medium' : m.coverage === 1 && ratio >= 0.6 ? 'High' : ratio >= 0.3 ? 'Medium' : 'Low';
    const r: SimResult = {
      doc: m.doc,
      score: m.score,
      relevance: !q ? 'Medium' : relevance,
      preview: bestParagraph(m.doc, altsForPreview),
      duplicates: [],
    };
    if (g) groups.set(g, r);
    results.push(r);
  }

  return {
    results,
    boolean: parsed.boolean,
    error,
    chips: parsed.chips,
    facetBase: afterPresets.map((m) => m.doc),
    hiddenByPresets,
  };
}

/** Facet values with counts, for the filter panel. */
export function facetCounts(docs: SimDoc[], field: FilterField): { value: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const d of docs) {
    const v = fieldValue(d, field);
    if (v) counts.set(v, (counts.get(v) ?? 0) + 1);
  }
  return [...counts.entries()].map(([value, count]) => ({ value, count })).sort((a, b) => b.count - a.count || a.value.localeCompare(b.value));
}

// ---------- Search state helpers ----------

export const DEFAULT_PRESETS = { emails: true, attachments: true, redlines: true };

export function defaultSearchState(viewer = 'associate'): SearchState {
  return { q: '', viewer, presets: { ...DEFAULT_PRESETS }, include: {}, exclude: {}, date: 'any', sort: 'relevance', view: 'list' };
}

export function withDefaults(partial: Partial<SearchState>): SearchState {
  const base = defaultSearchState(partial.viewer);
  return {
    ...base,
    ...partial,
    presets: { ...base.presets, ...(partial.presets ?? {}) },
    include: { ...(partial.include ?? {}) },
    exclude: { ...(partial.exclude ?? {}) },
  };
}

/** Counts active filters, for the "N filters on" badge. Pre-sets count too. */
export function activeFilterCount(s: SearchState): number {
  const meta = [...Object.values(s.include), ...Object.values(s.exclude)].reduce((n, v) => n + (v?.length ?? 0), 0);
  const presets = Object.values(s.presets).filter(Boolean).length;
  return meta + presets + (s.date !== 'any' ? 1 : 0);
}

/** Encodes a search as a share link (like copying a DeepJudge query URL). */
export function encodeShare(s: SearchState): string {
  const params = new URLSearchParams();
  if (s.q) params.set('q', s.q);
  const off = (Object.keys(s.presets) as (keyof SearchState['presets'])[]).filter((k) => !s.presets[k]);
  if (off.length) params.set('presetsOff', off.join(','));
  for (const [f, vals] of Object.entries(s.include)) if (vals?.length) params.set(`in.${f}`, vals.join('|'));
  for (const [f, vals] of Object.entries(s.exclude)) if (vals?.length) params.set(`ex.${f}`, vals.join('|'));
  if (s.date !== 'any') params.set('date', s.date);
  if (s.sort !== 'relevance') params.set('sort', s.sort);
  return params.toString();
}

export function decodeShare(qs: string, viewer: string): SearchState {
  const p = new URLSearchParams(qs);
  const s = defaultSearchState(viewer);
  s.q = p.get('q') ?? '';
  for (const k of (p.get('presetsOff') ?? '').split(',')) if (k in s.presets) s.presets[k as keyof SearchState['presets']] = false;
  for (const [k, v] of p.entries()) {
    const [kind, field] = k.split('.');
    if ((kind === 'in' || kind === 'ex') && field && FILTER_FIELDS.some((f) => f.field === field)) {
      (kind === 'in' ? s.include : s.exclude)[field as FilterField] = v.split('|');
    }
  }
  const date = p.get('date');
  if (date && date in DATE_LABELS) s.date = date as DateRange;
  const sort = p.get('sort');
  if (sort === 'newest' || sort === 'oldest') s.sort = sort;
  return s;
}

/** Grades a challenge answer: any copy in a target's duplicate group counts. */
export function gradeSelection(
  selected: string[],
  targets: string[],
  docsById: Record<string, SimDoc>,
  selectAll = false,
): { correct: boolean; hits: number; wrong: number; missed: number } {
  const key = (id: string) => docsById[id]?.dupGroup ?? id;
  const want = new Set(targets.map(key));
  const got = new Set(selected.map(key));
  const hits = [...got].filter((k) => want.has(k)).length;
  const wrong = [...got].filter((k) => !want.has(k)).length;
  const missed = want.size - hits;
  const correct = selectAll ? hits === want.size && wrong === 0 : hits >= 1 && wrong === 0;
  return { correct, hits, wrong, missed };
}

/** Challenge score 0..1: 70% accuracy, 30% efficiency (steps vs. par). */
export function challengeScore(correct: boolean, partial: number, steps: number, par: number): number {
  const accuracy = correct ? 1 : Math.max(0, Math.min(0.6, partial));
  const efficiency = steps <= par ? 1 : Math.max(0, 1 - (steps - par) * 0.2);
  return Math.round((0.7 * accuracy + 0.3 * (correct ? efficiency : efficiency * 0.5)) * 100) / 100;
}
