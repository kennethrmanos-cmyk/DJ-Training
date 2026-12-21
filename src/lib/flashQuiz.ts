import type { Flashcard } from '../content/types';

// Turns flashcards into multiple-choice questions: "Which term matches this
// definition?" with three wrong answers from the same deck.

export interface McQuestion {
  id: string; // "card:<cardId>", so missed questions can go to spaced review
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}

export function questionId(cardId: string): string {
  return `card:${cardId}`;
}

/** Small seeded random generator so tests are repeatable. */
export function seededRandom(seed: number): () => number {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

export function shuffle<T>(arr: T[], rand: () => number = Math.random): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function cardToQuestion(card: Flashcard, pool: Flashcard[], rand: () => number = Math.random): McQuestion {
  const sameDeck = pool.filter((c) => c.id !== card.id && c.deck === card.deck);
  const others = sameDeck.length >= 3 ? sameDeck : pool.filter((c) => c.id !== card.id);
  const distractors = shuffle(others, rand).slice(0, 3).map((c) => c.term);
  const options = shuffle([card.term, ...distractors], rand);
  return {
    id: questionId(card.id),
    prompt: card.definition,
    options,
    answer: options.indexOf(card.term),
    explanation: card.example ? `${card.term}: ${card.example}` : `The answer is ${card.term}.`,
  };
}

/**
 * Builds a quiz: questions due for spaced review come first, then cards from
 * the requested deck that you know least well.
 */
export function buildFlashQuiz(opts: {
  deckCards: Flashcard[];
  allCards: Flashcard[];
  dueReviewIds: string[];
  n: number;
  rand?: () => number;
  /** Lesson-quiz questions ("q:<id>") that can come back for review. */
  bank?: Record<string, McQuestion>;
}): McQuestion[] {
  const rand = opts.rand ?? Math.random;
  const byId = new Map(opts.allCards.map((c) => [questionId(c.id), c]));
  // Up to 3 review questions ride along on top of the n you asked for.
  const review: McQuestion[] = [];
  const reviewCards: Flashcard[] = [];
  for (const id of opts.dueReviewIds) {
    if (review.length >= 3) break;
    const banked = opts.bank?.[id];
    const card = byId.get(id);
    if (banked) review.push(banked);
    else if (card) {
      reviewCards.push(card);
      review.push(cardToQuestion(card, opts.allCards, rand));
    }
  }
  const fresh: McQuestion[] = [];
  for (const c of shuffle(opts.deckCards, rand)) {
    if (fresh.length >= opts.n) break;
    if (!reviewCards.includes(c)) fresh.push(cardToQuestion(c, opts.allCards, rand));
  }
  return [...review, ...fresh];
}
