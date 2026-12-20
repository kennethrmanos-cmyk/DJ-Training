import { describe, expect, it } from 'vitest';
import { buildFlashQuiz, cardToQuestion, seededRandom } from './flashQuiz';
import { flashcards } from '../content';

describe('flashcard quiz', () => {
  it('builds a 4-option question with the right answer included', () => {
    const card = flashcards[0];
    const q = cardToQuestion(card, flashcards, seededRandom(1));
    expect(q.options).toHaveLength(4);
    expect(new Set(q.options).size).toBe(4);
    expect(q.options[q.answer]).toBe(card.term);
  });

  it('puts due review questions first and adds up to 3 on top of n', () => {
    const deck = flashcards.filter((c) => c.deck === 'deepjudge');
    const due = ['card:legal-sir', 'card:tech-sso'];
    const qs = buildFlashQuiz({ deckCards: deck, allCards: flashcards, dueReviewIds: due, n: 5, rand: seededRandom(2) });
    expect(qs).toHaveLength(7);
    expect(qs.slice(0, 2).map((q) => q.id)).toEqual(due);
  });
});

describe('content sanity', () => {
  it('has unique card ids whose prefix matches the deck', () => {
    const ids = flashcards.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    const prefix = { deepjudge: 'dj-', legal: 'legal-', tech: 'tech-', support: 'support-' };
    for (const c of flashcards) expect(c.id.startsWith(prefix[c.deck])).toBe(true);
  });
});
