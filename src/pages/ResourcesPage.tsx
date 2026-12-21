import { useProgress } from '../state/ProgressContext';
import { useFirmPack } from '../state/useFirm';
import { resourceGroups } from '../content';
import { getEntry, setEntry } from '../lib/progress';
import { Card, ProgressBar } from '../components/ui';

const KIND_ICON = { guide: '📄', video: '🎬', webinar: '🎥', article: '📰', podcast: '🎧', help: '❓' } as const;

export default function ResourcesPage() {
  const { progress, update } = useProgress();
  const extra = useFirmPack().resources ?? [];
  // Firm-only resources come from private content (after sign-in); each names the group it belongs in.
  const groups = resourceGroups
    .map((g, i) => ({ ...g, items: [...extra.filter((r) => r.group === g.title || (!r.group && i === 0)), ...g.items] }))
    .filter((g) => g.items.length);
  const all = groups.flatMap((g) => g.items);
  const doneCount = all.filter((r) => getEntry(progress, 'resources', r.id)).length;
  const toggle = (id: string) => update((p) => setEntry(p, 'resources', id, !getEntry(p, 'resources', id)));

  return (
    <div className="stack">
      <h1>Resources</h1>
      <p className="muted">
        Free DeepJudge material to read, watch or listen to. Links open in a new tab; tick each one off when you’re done (+10 XP).
      </p>
      <div>
        <div className="track-head small">
          <span>
            {doneCount} of {all.length} done
          </span>
        </div>
        <ProgressBar value={all.length ? doneCount / all.length : 0} label="Resources done" />
      </div>
      <p className="notice small">
        DeepJudge’s public user guide was taken offline in December 2026, so the Academy lessons summarize it from earlier notes.
        The links below are what’s still public.
      </p>
      {groups.map((g) => (
        <Card key={g.title} title={g.title}>
          <ul className="resource-list">
            {g.items.map((r) => {
              const done = !!getEntry(progress, 'resources', r.id);
              return (
                <li key={r.id} className={done ? 'is-done' : ''}>
                  <input type="checkbox" checked={done} onChange={() => toggle(r.id)} aria-label={`Mark “${r.title}” done`} />
                  <div>
                    <a href={r.url} target="_blank" rel="noreferrer">
                      <span aria-hidden>{KIND_ICON[r.kind]} </span>
                      {r.title}
                    </a>
                    <div className="small muted">
                      {r.minutes ? `~${r.minutes} min · ` : ''}
                      {r.why}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      ))}
    </div>
  );
}
