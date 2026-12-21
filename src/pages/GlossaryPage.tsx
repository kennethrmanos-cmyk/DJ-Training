import { useMemo, useState } from 'react';
import { decks } from '../content';
import { useVisibleCards } from '../state/useCards';
import { useProfile } from '../state/useFirm';
import type { DeckId } from '../content/types';
import { ConfirmSetup } from '../components/ui';

export default function GlossaryPage() {
  const flashcards = useVisibleCards();
  const firm = useProfile()?.firmShort;
  const [q, setQ] = useState('');
  const [deck, setDeck] = useState<DeckId | 'all'>('all');
  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return flashcards
      .filter((c) => deck === 'all' || c.deck === deck)
      .filter((c) => !needle || `${c.term} ${c.definition} ${c.example ?? ''} ${c.firmNote ?? ''}`.toLowerCase().includes(needle))
      .sort((a, b) => a.term.localeCompare(b.term));
  }, [q, deck, flashcards]);

  return (
    <div className="stack">
      <h1>Glossary</h1>
      <input
        className="search"
        type="search"
        placeholder="Search terms, e.g. filter, SSO, tender"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        aria-label="Search the glossary"
      />
      <div className="chips" role="group" aria-label="Deck">
        <button className={`chip chip-sm ${deck === 'all' ? 'active' : ''}`} onClick={() => setDeck('all')}>
          All
        </button>
        {decks.map((d) => (
          <button key={d.id} className={`chip chip-sm ${deck === d.id ? 'active' : ''}`} onClick={() => setDeck(d.id)}>
            {d.title}
          </button>
        ))}
      </div>
      <p className="muted small">{results.length} terms</p>
      <dl className="glossary">
        {results.map((c) => (
          <div key={c.id} className="gl-item">
            <dt>{c.term}</dt>
            <dd>
              {c.definition}
              {c.example && <div className="fc-example">{c.example}</div>}
              {c.firmNote && <div className="fc-example fc-firm">{firm ? `At ${firm}` : 'At the firm'}: {c.firmNote}</div>}
              {c.confirmSetup && <ConfirmSetup />}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
