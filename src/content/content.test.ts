import { describe, expect, it } from 'vitest';
import { academyModules, flashcards, planItems, resourceGroups } from '.';
import type { Block } from './types';

const FIRM = /\b(Firm|Firm|Partner|HQ)\b/;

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
      expect(m.quiz, m.id).toHaveLength(5);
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
