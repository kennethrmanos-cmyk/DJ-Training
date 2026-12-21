import { Link, useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useProgress } from '../state/ProgressContext';
import { decks } from '../content';
import { useVisibleCards } from '../state/useCards';
import { useProfile } from '../state/useFirm';
import { getEntry, setEntry } from '../lib/progress';
import { pickCards, reviewCard } from '../lib/srs';
import { clearResume, markStepDone, setResume } from '../lib/activity';
import type { CardState } from '../lib/types';
import { ConfirmSetup, ProgressBar } from '../components/ui';

export default function StudyCards() {
  const [params] = useSearchParams();
  const deck = params.get('deck') ?? 'deepjudge';
  const n = Math.max(1, Number(params.get('n')) || 15);
  const step = params.get('step');
  const { progress, update } = useProgress();
  const flashcards = useVisibleCards();
  const firm = useProfile()?.firmShort;
  const byId = Object.fromEntries(flashcards.map((c) => [c.id, c]));
  const route = `/cards/study?${params.toString()}`;
  const deckTitle = deck === 'all' ? 'All decks' : decks.find((d) => d.id === deck)?.title ?? 'Flashcards';

  // Choose the cards once when the page opens, so the order doesn't jump around.
  const [queue, setQueue] = useState<string[]>(() => {
    const pool = flashcards.filter((c) => deck === 'all' || c.deck === deck).map((c) => c.id);
    const states: Record<string, CardState | undefined> = {};
    for (const id of pool) states[id] = getEntry(progress, 'cards', id);
    return pickCards(pool, states, n);
  });
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [knew, setKnew] = useState(0);
  const [requeued, setRequeued] = useState<Set<string>>(new Set());
  const finished = pos >= queue.length;

  useEffect(() => {
    if (!finished) update((p) => setResume(p, route, `${deckTitle} flashcards`));
  }, [finished]);

  useEffect(() => {
    if (finished) update((p) => clearResume(markStepDone(p, step), route));
  }, [finished]);

  function answer(k: boolean) {
    const id = queue[pos];
    update((p) => setEntry(p, 'cards', id, reviewCard(getEntry(p, 'cards', id), k)));
    if (k) setKnew((x) => x + 1);
    else if (!requeued.has(id)) {
      // "Review again" cards come back once more at the end of this round.
      setQueue((q) => [...q, id]);
      setRequeued((s) => new Set(s).add(id));
    }
    setFlipped(false);
    setPos((x) => x + 1);
  }

  if (queue.length === 0) {
    return (
      <div className="stack">
        <h1>{deckTitle}</h1>
        <p>No cards in this deck yet.</p>
        <Link to="/cards" className="btn">Back to decks</Link>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="stack">
        <h1>Round complete</h1>
        <p>
          You knew <strong>{knew}</strong> of {queue.length} cards. Cards you marked <em>Review again</em> will come back in later
          sessions.
        </p>
        <div className="row">
          <Link className="btn" to="/">Back to Home</Link>
          <Link className="btn btn-secondary" to={`/quiz?area=${deck === 'all' ? 'deepjudge' : decks.find((d) => d.id === deck)?.area ?? 'deepjudge'}&n=5`}>
            Quiz me on these
          </Link>
        </div>
      </div>
    );
  }

  const card = byId[queue[pos]];
  return (
    <div className="stack">
      <div className="track-head">
        <h1 className="h-small">{deckTitle}</h1>
        <span className="muted small">
          {pos + 1} / {queue.length}
        </span>
      </div>
      <ProgressBar value={pos / queue.length} label="Round progress" />

      <button
        className={`flashcard ${flipped ? 'flipped' : ''}`}
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
      >
        {!flipped ? (
          <span className="fc-front">
            <span className="fc-term">{card.term}</span>
            <span className="muted small">Tap to flip</span>
          </span>
        ) : (
          <span className="fc-back">
            <span className="fc-term-sm">{card.term}</span>
            <span>{card.definition}</span>
            {card.example && <span className="fc-example">{card.example}</span>}
            {card.firmNote && <span className="fc-example fc-firm">{firm ? `At ${firm}` : 'At the firm'}: {card.firmNote}</span>}
            {card.confirmSetup && <ConfirmSetup />}
          </span>
        )}
      </button>

      {flipped ? (
        <div className="answer-row">
          <button className="btn btn-again" onClick={() => answer(false)}>
            Review again
          </button>
          <button className="btn btn-knew" onClick={() => answer(true)}>
            I knew it
          </button>
        </div>
      ) : (
        <button className="btn btn-secondary" onClick={() => setFlipped(true)}>
          Show answer
        </button>
      )}
    </div>
  );
}
