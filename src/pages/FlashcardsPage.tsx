import { Link } from 'react-router-dom';
import { useProgress } from '../state/ProgressContext';
import { decks } from '../content';
import { useVisibleCards } from '../state/useCards';
import { getEntry } from '../lib/progress';
import { isMastered } from '../lib/srs';
import { Card, DeviceTag, ProgressBar } from '../components/ui';

export default function FlashcardsPage() {
  const { progress } = useProgress();
  const flashcards = useVisibleCards();
  const now = Date.now();
  return (
    <div className="stack">
      <h1>Flashcards</h1>
      <p className="muted">
        Tap a card to flip it. <em>I knew it</em> pushes a card further out; <em>Review again</em> brings it back soon. <DeviceTag device="phone" />
      </p>
      {decks.map((d) => {
        const cards = flashcards.filter((c) => c.deck === d.id);
        const states = cards.map((c) => getEntry(progress, 'cards', c.id));
        const mastered = states.filter(isMastered).length;
        const due = states.filter((s) => !s || s.due <= now).length;
        return (
          <Card key={d.id} title={d.title}>
            <p className="small muted">{d.description}</p>
            <div className="track-head">
              <span className="small">
                {cards.length} cards · {mastered} mastered
              </span>
              <span className="small muted">{due} due now</span>
            </div>
            <ProgressBar value={cards.length ? mastered / cards.length : 0} label={`${d.title} mastered`} />
            <div className="row">
              <Link className="btn" to={`/cards/study?deck=${d.id}&n=15`}>
                Study {Math.min(15, cards.length)}
              </Link>
              <Link className="btn btn-secondary" to={`/quiz?area=${d.area}&n=5`}>
                Quiz me
              </Link>
            </div>
          </Card>
        );
      })}
      <Link className="btn btn-secondary" to="/cards/study?deck=all&n=20">
        Mixed review: all decks
      </Link>
    </div>
  );
}
