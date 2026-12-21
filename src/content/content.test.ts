import { describe, expect, it } from 'vitest';
import { allModules as academyModules, flashcards, planItems, resourceGroups } from '.';
import type { Block } from './types';

const FIRM = /\b(Firm|Firm|Partner|HQ)\b/;
// Personal details (interviewers, current employer, home town) belong in src/private/ only.
// The word list itself is private (src/private/terms.ts), so this check runs on the laptop
// before each commit; in the public CI build it matches nothing.
const privateTerms = Object.values(import.meta.glob<{ personalTerms?: string[] }>('../private/terms.ts', { eager: true })).flatMap((m) => m.personalTerms ?? []);
const PERSONAL = privateTerms.length ? new RegExp(`\\b(${privateTerms.join('|')})\\b`) : /(?!)/;

function blockText(b: Block): string {
  switch (b.type) {
    case 'list':
      return b.items.join(' ');
    case 'pairs':
      return b.rows.map((r) => `${r.label} ${r.text}`).join(' ');
    default:
      return 'title' in b ? `${b.title ?? ''} ${b.text}` : b.text;
  }
}

describe('academy content', () => {
  it('has unique lesson and question ids', () => {
    const lessonIds = academyModules.flatMap((m) => m.lessons.map((l) => l.id));
    const qIds = academyModules.flatMap((m) => m.quiz.map((q) => q.id));
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
    expect(new Set(qIds).size).toBe(qIds.length);
  });

  it('gives every module 5 valid quiz questions, an explain-back and a recap', () => {
    for (const m of academyModules) {
      expect(m.quiz.length, m.id).toBe(m.track === 'academy' ? 5 : 8);
      for (const q of m.quiz) {
        expect(q.options.length, q.id).toBeGreaterThanOrEqual(3);
        expect(q.answer, q.id).toBeGreaterThanOrEqual(0);
        expect(q.answer, q.id).toBeLessThan(q.options.length);
        expect(q.explanation.length, q.id).toBeGreaterThan(20);
      }
      expect(m.explainBack.modelAnswer.length).toBeGreaterThan(0);
      expect(m.recap.length).toBeGreaterThan(2);
    }
  });

  it('keeps lessons short and cites sources', () => {
    for (const m of academyModules) {
      for (const l of m.lessons) {
        expect(l.minutes, l.id).toBeGreaterThanOrEqual(3);
        expect(l.minutes, l.id).toBeLessThanOrEqual(10);
        expect(l.sources.length, l.id).toBeGreaterThan(0);
        expect(l.pages.filter((p) => !p.firm).length, l.id).toBeGreaterThan(0);
      }
    }
  });
});

describe('privacy: nothing public names the interview firm', () => {
  it('lessons: only firm-marked pages, blocks and sources mention the firm', () => {
    for (const m of academyModules) {
      expect(`${m.title} ${m.summary} ${m.recap.join(' ')} ${m.explainBack.prompt} ${m.explainBack.modelAnswer.join(' ')}`).not.toMatch(FIRM);
      for (const q of m.quiz) expect(`${q.prompt} ${q.options.join(' ')} ${q.explanation}`, q.id).not.toMatch(FIRM);
      for (const l of m.lessons) {
        expect(l.title).not.toMatch(FIRM);
        for (const s of l.sources) if (!s.firm) expect(`${s.title} ${s.note ?? ''}`, l.id).not.toMatch(FIRM);
        for (const page of l.pages) {
          if (page.firm) continue;
          expect(page.heading, l.id).not.toMatch(FIRM);
          for (const b of page.blocks) if (!b.firm) expect(blockText(b), `${l.id}: ${page.heading}`).not.toMatch(FIRM);
        }
      }
    }
  });

  it('flashcards, plan items and resources keep firm details in sign-in-only fields', () => {
    for (const c of flashcards) if (!c.firmOnly) expect(`${c.term} ${c.definition} ${c.example ?? ''}`, c.id).not.toMatch(FIRM);
    for (const i of planItems) expect(i.title, i.id).not.toMatch(FIRM);
    for (const g of resourceGroups) for (const r of g.items) if (!r.firmOnly) expect(`${r.title} ${r.why}`, r.id).not.toMatch(FIRM);
  });
});

describe('simulator content', () => {
  it('is fictional and never names the interview firm', async () => {
    const { simDocs, simUsers, matters } = await import('./simulator/docs');
    const { challenges, fixPuzzles } = await import('./simulator/challenges');
    expect(JSON.stringify({ simDocs, simUsers, matters, challenges, fixPuzzles })).not.toMatch(FIRM);
  });
});

describe('ticket and interview content', () => {
  it('tickets never name the interview firm', async () => {
    const { tickets } = await import('./tickets/tickets');
    expect(JSON.stringify(tickets)).not.toMatch(FIRM);
  });
  it('has 25+ public interview questions in all six categories, unique ids', async () => {
    const { interviewQuestions } = await import('./interview/questions');
    const { CATEGORY_LABELS } = await import('./interview/types');
    const pub = interviewQuestions.filter((q) => !q.firmOnly);
    expect(pub.length).toBeGreaterThanOrEqual(25);
    expect(new Set(interviewQuestions.map((q) => q.id)).size).toBe(interviewQuestions.length);
    for (const c of Object.keys(CATEGORY_LABELS)) expect(pub.some((q) => q.category === c), c).toBe(true);
    for (const q of pub) expect(JSON.stringify(q), q.id).not.toMatch(FIRM);
    expect(pub.filter((q) => q.deepjudge).length).toBeGreaterThanOrEqual(5);
  });
  it('drills never name the interview firm', async () => {
    const { explainer, demoScript } = await import('./interview/drills');
    expect(JSON.stringify({ explainer, demoScript })).not.toMatch(FIRM);
  });
});

describe('phase 5 content', () => {
  it('has 150+ flashcards with unique ids and no personal details', () => {
    expect(flashcards.length).toBeGreaterThanOrEqual(150);
    expect(new Set(flashcards.map((c) => c.id)).size).toBe(flashcards.length);
    expect(new Set(flashcards.map((c) => c.term.toLowerCase())).size).toBe(flashcards.length);
    for (const c of flashcards) expect(c.id.startsWith(c.deck === 'deepjudge' ? 'dj-' : `${c.deck}-`), c.id).toBe(true);
    expect(JSON.stringify(flashcards)).not.toMatch(PERSONAL);
  });

  it('has Levels 1-4 with lessons, an 80% checkpoint quiz and a recap', async () => {
    const { levelModules } = await import('./levels');
    expect(levelModules.map((m) => m.number)).toEqual([1, 2, 3, 4]);
    for (const m of levelModules) {
      expect(m.lessons.length, m.id).toBeGreaterThanOrEqual(4);
      expect(m.quiz.length, m.id).toBeGreaterThanOrEqual(5);
      expect(m.area, m.id).toBeDefined();
    }
    expect(JSON.stringify(levelModules)).not.toMatch(PERSONAL);
  });

  it('has 10+ role plays: valid branches, one best reply per line, a reachable ending', async () => {
    const { rolePlays } = await import('./interview/roleplays');
    const { tickets } = await import('./tickets/tickets');
    const { bestPath } = await import('../lib/roleplay');
    expect(rolePlays.length).toBeGreaterThanOrEqual(10);
    expect(new Set(rolePlays.map((r) => r.id)).size).toBe(rolePlays.length);
    for (const c of ['attorney', 'paralegal', 'manager']) expect(rolePlays.some((r) => r.character === c), c).toBe(true);
    expect(rolePlays.filter((r) => r.ticketId).length).toBeGreaterThanOrEqual(5);
    for (const r of rolePlays) {
      const ids = new Set(r.nodes.map((n) => n.id));
      expect(ids.has(r.start), r.id).toBe(true);
      if (r.ticketId) expect(tickets.some((t) => t.id === r.ticketId), r.id).toBe(true);
      for (const n of r.nodes) {
        expect(n.choices.filter((c) => c[1] === 10).length, `${r.id}/${n.id}`).toBe(1);
        for (const c of n.choices) if (c[3]) expect(ids.has(c[3]), `${r.id}/${n.id} → ${c[3]}`).toBe(true);
      }
      // Following the best replies ends the conversation.
      const path = bestPath(r);
      const last = r.nodes.find((n) => n.id === path[path.length - 1])!;
      expect(last.choices.find((c) => c[1] === 10)![3], r.id).toBeNull();
    }
    expect(JSON.stringify(rolePlays)).not.toMatch(FIRM);
    expect(JSON.stringify(rolePlays)).not.toMatch(PERSONAL);
  });

  it('has 30+ rapid-fire questions across every topic', async () => {
    const { rapidFire } = await import('./interview/rapidfire');
    const { RAPID_TOPICS } = await import('./interview/types');
    expect(rapidFire.length).toBeGreaterThanOrEqual(30);
    expect(new Set(rapidFire.map((q) => q.id)).size).toBe(rapidFire.length);
    for (const t of Object.keys(RAPID_TOPICS)) expect(rapidFire.filter((q) => q.topic === t).length, t).toBeGreaterThanOrEqual(4);
    expect(JSON.stringify(rapidFire)).not.toMatch(FIRM);
    expect(JSON.stringify(rapidFire)).not.toMatch(PERSONAL);
  });

  it('pitch, 30-60-90 and questions-to-ask templates stay generic', async () => {
    const prep = await import('./interview/prep');
    const text = JSON.stringify(prep);
    expect(text).not.toMatch(FIRM);
    expect(text).not.toMatch(PERSONAL);
  });

  it('the last three study days focus on role plays, rapid-fire and the tech-admin answer', () => {
    for (const d of ['2030-01-12', '2030-01-13', '2030-01-14']) {
      const day = planItems.filter((i) => i.fixedDate === d);
      expect(day.length, d).toBeGreaterThan(0);
      expect(day.every((i) => i.area === 'interview'), d).toBe(true);
    }
    const final = planItems.filter((i) => i.fixedDate).map((i) => i.route).join(' ');
    expect(final).toContain('/interview/roleplays');
    expect(final).toContain('/interview/rapid');
    expect(final).toContain('iq-tech-admin-gap');
    for (const i of planItems) expect(i.title, i.id).not.toMatch(PERSONAL);
  });
});
