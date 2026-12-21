import { describe, expect, it } from 'vitest';
import { SIM_TODAY, simDocs, simDocsById, simUsers } from '../content/simulator/docs';
import { challenges, fixPuzzles } from '../content/simulator/challenges';
import type { SearchState } from '../content/simulator/types';
import {
  challengeScore,
  concepts,
  decodeShare,
  defaultSearchState,
  encodeShare,
  gradeSelection,
  isBooleanQuery,
  parseQuery,
  runSearch,
  tokens,
  withDefaults,
} from './simSearch';

const user = (id: string) => simUsers.find((u) => u.id === id)!;
const search = (s: Partial<SearchState>, indexed = true) =>
  runSearch(simDocs, withDefaults(s), user(s.viewer ?? 'associate'), { indexed, today: SIM_TODAY });
const ids = (s: Partial<SearchState>, indexed = true) =>
  search(s, indexed).results.flatMap((r) => [r.doc.id, ...r.duplicates.map((d) => d.id)]);

describe('library', () => {
  it('has 60-100 fictional documents with unique ids', () => {
    expect(simDocs.length).toBeGreaterThanOrEqual(60);
    expect(simDocs.length).toBeLessThanOrEqual(100);
    expect(new Set(simDocs.map((d) => d.id)).size).toBe(simDocs.length);
  });
});

describe('query parsing', () => {
  it('stems plurals', () => {
    expect(tokens('Motions Briefs policies')).toEqual(['motion', 'brief', 'policy']);
  });
  it('reads + - and quotes', () => {
    const p = parseQuery('+Harlan -draft "summary judgment" deputies');
    expect(p.boolean).toBe(false);
    expect(p.required).toEqual([['harlan'], ['summary', 'judgment']]);
    expect(p.excluded).toEqual([['draft']]);
  });
  it('switches to Boolean Mode only for capital operators', () => {
    expect(isBooleanQuery('immunity AND force')).toBe(true);
    expect(isBooleanQuery('immunity and force')).toBe(false);
    expect(isBooleanQuery('"AND" clause')).toBe(false);
    expect(isBooleanQuery('(a OR b)')).toBe(true);
  });
  it('groups synonyms into concepts and drops chat words', () => {
    const c = concepts('please find me the MSJ on qualified immunity');
    expect(c.map((x) => x.label)).toEqual(['msj', 'qualified immunity']);
  });
});

describe('search behaviour', () => {
  it('finds documents by meaning (late notice -> untimely tender)', () => {
    expect(ids({ q: 'late notice' })).toContain('brightwater-opinion');
  });
  it('Boolean Mode is literal', () => {
    expect(ids({ q: 'late AND notice' })).not.toContain('brightwater-opinion');
    expect(ids({ q: 'untimely AND tender' })).toContain('brightwater-opinion');
    expect(ids({ q: 'immunity NOT excessive' })).toContain('vance-msj');
    expect(ids({ q: 'immunity NOT excessive' })).not.toContain('harlan-msj');
  });
  it('reports Boolean syntax errors', () => {
    expect(search({ q: '(immunity AND force' }).error).toMatch(/closing/);
    expect(search({ q: 'immunity AND' }).error).toBeTruthy();
  });
  it('pre-sets hide emails, attachments and redlines', () => {
    const on = search({ q: 'Brightwater budget' });
    expect(on.results.map((r) => r.doc.id)).not.toContain('brightwater-budget-email');
    expect(on.hiddenByPresets).toBeGreaterThan(0);
    expect(ids({ q: 'Brightwater budget', presets: { emails: false, attachments: false, redlines: false } })).toEqual(
      expect.arrayContaining(['brightwater-budget-email', 'brightwater-budget-attachment']),
    );
  });
  it('groups duplicates under one result', () => {
    const r = search({ q: 'qualified immunity summary judgment' }).results.find((x) => x.doc.dupGroup === 'harlan-msj')!;
    expect(r.duplicates).toHaveLength(1);
  });
  it('respects private documents and ethical walls', () => {
    expect(ids({ q: 'settlement authority', viewer: 'partner' })).toContain('harlan-strategy');
    expect(ids({ q: 'settlement authority', viewer: 'associate' })).not.toContain('harlan-strategy');
    expect(ids({ q: 'Lakeshore mediation', viewer: 'associate' })).toContain('ridgeway-mediation');
    expect(ids({ q: 'Lakeshore', viewer: 'walled' })).toHaveLength(0);
  });
  it('hides a just-saved document until it is indexed', () => {
    expect(ids({ q: 'Okafor sanctions' }, false)).not.toContain('okafor-brief-new');
    expect(ids({ q: 'Okafor sanctions' }, true)).toContain('okafor-brief-new');
  });
  it('round-trips a share link', () => {
    const s: SearchState = {
      ...defaultSearchState('paralegal'),
      q: 'motion to compel',
      presets: { emails: false, attachments: true, redlines: true },
      include: { client: ['Harborline Mutual Insurance'] },
      exclude: { office: ['Dallas'] },
      date: '2025',
      sort: 'newest',
    };
    expect(decodeShare(encodeShare(s), 'paralegal')).toEqual(s);
  });
});

describe('challenges', () => {
  for (const c of challenges) {
    it(`${c.id}: the model route finds the answer`, () => {
      const s = { viewer: c.viewer, ...c.solution };
      const out = search(s);
      const top = out.results.slice(0, c.selectAll ? out.results.length : 3);
      const found = top.flatMap((r) => [r.doc.id, ...r.duplicates.map((d) => d.id)]);
      for (const t of c.targets) expect(found).toContain(t);
      if (c.selectAll) {
        const g = gradeSelection(out.results.map((r) => r.doc.id), c.targets, simDocsById, true);
        expect(g.correct).toBe(true);
      } else {
        // The answer should be the top result on the model route.
        expect([out.results[0].doc.id, ...out.results[0].duplicates.map((d) => d.id)]).toContain(c.targets[0]);
      }
    });
  }
  it('targets exist', () => {
    for (const c of challenges) for (const t of c.targets) expect(simDocsById[t], `${c.id}: ${t}`).toBeDefined();
  });
});

describe('fix-my-search puzzles', () => {
  for (const p of fixPuzzles) {
    it(`${p.id}: broken misses the target, fixed finds it`, () => {
      const indexed = p.id !== 'not-indexed';
      if (p.target) expect(ids(p.broken, indexed)).not.toContain(p.target);
      if (p.fixed && p.target) expect(ids(p.fixed)).toContain(p.target);
      expect(p.answer).toBeLessThan(p.options.length);
    });
  }
});

describe('grading', () => {
  it('counts any duplicate copy as the right answer', () => {
    expect(gradeSelection(['harlan-msj-filed'], ['harlan-msj'], simDocsById).correct).toBe(true);
    expect(gradeSelection(['harlan-msj-draft'], ['harlan-msj'], simDocsById).correct).toBe(false);
  });
  it('select-all needs every target and nothing else', () => {
    expect(gradeSelection(['okafor-mtc'], ['okafor-mtc', 'morales-mtc'], simDocsById, true).correct).toBe(false);
    expect(gradeSelection(['okafor-mtc', 'morales-mtc', 'harlan-mtc'], ['okafor-mtc', 'morales-mtc'], simDocsById, true).correct).toBe(false);
  });
  it('scores accuracy and efficiency', () => {
    expect(challengeScore(true, 1, 2, 2)).toBe(1);
    expect(challengeScore(true, 1, 4, 2)).toBeCloseTo(0.88);
    expect(challengeScore(false, 0, 1, 2)).toBeLessThan(0.5);
  });
});
