import { useEffect, useMemo, useState } from 'react';
import type { DateRange, FilterField, SearchState, SimDoc } from '../../content/simulator/types';
import { SIM_TODAY, simDocs, simUsers } from '../../content/simulator/docs';
import {
  DATE_LABELS,
  FILTER_FIELDS,
  activeFilterCount,
  encodeShare,
  facetCounts,
  isBooleanQuery,
  runSearch,
  type SimResult,
} from '../../lib/simSearch';
import { useIsPhone } from '../../state/useIsPhone';

// A DeepJudge-style search screen for practice. It's a simulation: the real
// product looks and behaves differently in many details.

export interface SearchScreenProps {
  state: SearchState;
  onChange: (next: SearchState, countsAsStep: boolean) => void;
  /** Whether the "just saved" document has finished indexing. */
  indexed: boolean;
  /** Selection for challenges (checkboxes). */
  selected?: string[];
  onSelect?: (ids: string[]) => void;
  /** Show the broken search without letting the user change it. */
  readOnly?: boolean;
  /** Hide the "View as" switcher (some challenges and puzzles fix it). */
  lockViewer?: boolean;
  /** Extra controls for free-search mode (collections, simulate save). */
  extras?: boolean;
}

const COLLECTIONS_KEY = 'dj-sim-collections';

function loadCollections(): Record<string, string[]> {
  try {
    return JSON.parse(localStorage.getItem(COLLECTIONS_KEY) ?? '{}') as Record<string, string[]>;
  } catch {
    return {};
  }
}

const fmtDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

const FIELD_SHORT: Record<FilterField, string> = {
  type: 'Type',
  aiClass: 'Contract type',
  practice: 'Practice',
  client: 'Client',
  matter: 'Matter',
  author: 'Author',
  office: 'Office',
};

export default function SearchScreen(props: SearchScreenProps) {
  const { state, onChange, indexed, readOnly, selected = [], onSelect, lockViewer, extras } = props;
  const isPhone = useIsPhone();
  const [draft, setDraft] = useState(state.q);
  const [showFilters, setShowFilters] = useState(!isPhone);
  const [openDoc, setOpenDoc] = useState<SimDoc | null>(null);
  const [expandedDup, setExpandedDup] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [collections, setCollections] = useState(loadCollections);
  const [collectionMsg, setCollectionMsg] = useState('');

  useEffect(() => setDraft(state.q), [state.q]);

  const user = simUsers.find((u) => u.id === state.viewer) ?? simUsers[0];
  const out = useMemo(() => runSearch(simDocs, state, user, { indexed, today: SIM_TODAY }), [state, user, indexed]);
  const typingBoolean = isBooleanQuery(draft);

  const set = (patch: Partial<SearchState>, step = true) => !readOnly && onChange({ ...state, ...patch }, step);

  function submit(e?: React.FormEvent) {
    e?.preventDefault();
    if (readOnly) return;
    onChange({ ...state, q: draft }, true);
  }

  function toggleFilter(kind: 'include' | 'exclude', field: FilterField, value: string) {
    const cur = state[kind][field] ?? [];
    const nextVals = cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value];
    const other = kind === 'include' ? 'exclude' : 'include';
    const otherVals = (state[other][field] ?? []).filter((v) => v !== value);
    set({ [kind]: { ...state[kind], [field]: nextVals }, [other]: { ...state[other], [field]: otherVals } } as Partial<SearchState>);
  }

  function clearAll() {
    set({ include: {}, exclude: {}, date: 'any', presets: { emails: false, attachments: false, redlines: false } });
  }

  function select(id: string) {
    if (!onSelect) return;
    onSelect(selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id]);
  }

  async function copyLink() {
    const url = `${location.origin}${location.pathname}#/simulator/search?${encodeShare(state)}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt('Copy this link:', url);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  function addToCollection() {
    const name = window.prompt('Add the selected documents to which collection?', Object.keys(collections)[0] ?? 'My research');
    if (!name) return;
    const next = { ...collections, [name]: [...new Set([...(collections[name] ?? []), ...selected])] };
    setCollections(next);
    try {
      localStorage.setItem(COLLECTIONS_KEY, JSON.stringify(next));
    } catch {
      /* storage full or blocked: keep it in memory */
    }
    setCollectionMsg(`Added ${selected.length} to "${name}".`);
    setTimeout(() => setCollectionMsg(''), 3000);
  }

  const filterCount = activeFilterCount(state);
  const metaChips = (['include', 'exclude'] as const).flatMap((kind) =>
    FILTER_FIELDS.flatMap(({ field }) => (state[kind][field] ?? []).map((value) => ({ kind, field, value }))),
  );

  return (
    <div className={`sim ${readOnly ? 'sim-readonly' : ''}`}>
      <div className="sim-banner" role="note">
        🧪 Practice mock-up, not the real DeepJudge. Every document, name and matter is fictional.
      </div>

      {!lockViewer && (
        <label className="sim-viewas">
          View as{' '}
          <select value={state.viewer} disabled={readOnly} onChange={(e) => set({ viewer: e.target.value })}>
            {simUsers.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name}: {u.role}
              </option>
            ))}
          </select>
        </label>
      )}
      {lockViewer && (
        <p className="muted small">
          Searching as <strong>{user.name}</strong> ({user.role}, {user.office})
        </p>
      )}

      <form className="sim-searchbar" onSubmit={submit}>
        {typingBoolean && <div className="sim-boolean">Boolean Mode</div>}
        <div className="row">
          <input
            type="search"
            value={draft}
            readOnly={readOnly}
            aria-label="Search"
            placeholder="Search your firm’s documents…"
            onChange={(e) => setDraft(e.target.value)}
            enterKeyHint="search"
          />
          {!readOnly && (
            <button className="btn" type="submit">
              Search
            </button>
          )}
        </div>
        {out.chips.length > 0 && (
          <div className="sim-chips">
            {out.chips.map((c, i) => (
              <span key={i} className={`sim-chip ${c.kind === 'excluded' ? 'sim-chip-ex' : 'sim-chip-req'}`}>
                {c.kind === 'excluded' ? 'Must not contain' : 'Must contain'}: {c.text}
              </span>
            ))}
          </div>
        )}
      </form>

      <div className="sim-active">
        {(
          [
            ['emails', 'Emails'],
            ['attachments', 'Email attachments'],
            ['redlines', 'Redlines'],
          ] as const
        ).map(([k, label]) =>
          state.presets[k] ? (
            <span key={k} className="sim-chip sim-chip-preset">
              Pre-set: no {label.toLowerCase()}
              {!readOnly && (
                <button aria-label={`Remove the ${label} pre-set`} onClick={() => set({ presets: { ...state.presets, [k]: false } })}>
                  ×
                </button>
              )}
            </span>
          ) : null,
        )}
        {metaChips.map((c) => (
          <span key={`${c.kind}-${c.field}-${c.value}`} className={`sim-chip ${c.kind === 'exclude' ? 'sim-chip-ex' : 'sim-chip-filter'}`}>
            {c.kind === 'exclude' ? 'Not ' : ''}
            {FIELD_SHORT[c.field]}: {c.value}
            {!readOnly && (
              <button aria-label="Remove filter" onClick={() => toggleFilter(c.kind, c.field, c.value)}>
                ×
              </button>
            )}
          </span>
        ))}
        {state.date !== 'any' && (
          <span className="sim-chip sim-chip-filter">
            Date: {DATE_LABELS[state.date]}
            {!readOnly && (
              <button aria-label="Remove date filter" onClick={() => set({ date: 'any' })}>
                ×
              </button>
            )}
          </span>
        )}
        {!readOnly && filterCount > 0 && (
          <button className="link-btn" onClick={clearAll}>
            Clear all filters
          </button>
        )}
        {!readOnly && !(state.presets.emails && state.presets.attachments && state.presets.redlines) && (
          <button className="link-btn" onClick={() => set({ presets: { emails: true, attachments: true, redlines: true } })}>
            Restore pre-sets
          </button>
        )}
      </div>

      <div className="sim-layout">
        <aside className="sim-filters">
          <button className="btn btn-secondary sim-filter-toggle" onClick={() => setShowFilters((x) => !x)} aria-expanded={showFilters}>
            {showFilters ? 'Hide filters' : `Filters${filterCount ? ` (${filterCount} on)` : ''}`}
          </button>
          {showFilters && (
            <div className="stack-sm">
              <div>
                <h2 className="sim-facet-title" id="sim-date-label">Date created</h2>
                <select aria-labelledby="sim-date-label" value={state.date} disabled={readOnly} onChange={(e) => set({ date: e.target.value as DateRange })}>
                  {(Object.keys(DATE_LABELS) as DateRange[]).map((d) => (
                    <option key={d} value={d}>
                      {DATE_LABELS[d]}
                    </option>
                  ))}
                </select>
              </div>
              {FILTER_FIELDS.map(({ field, label }) => {
                const facets = facetCounts(out.facetBase, field);
                if (!facets.length) return null;
                return (
                  <details key={field} className="sim-facet" open={!isPhone && (field === 'type' || field === 'practice')}>
                    <summary className="sim-facet-title">{label}</summary>
                    <ul className="plain">
                      {facets.slice(0, 14).map((f) => {
                        const inc = state.include[field]?.includes(f.value);
                        const exc = state.exclude[field]?.includes(f.value);
                        return (
                          <li key={f.value} className="sim-facet-row">
                            <button
                              className={`sim-facet-btn ${inc ? 'on' : ''}`}
                              disabled={readOnly}
                              onClick={() => toggleFilter('include', field, f.value)}
                              aria-pressed={!!inc}
                            >
                              {f.value} <span className="muted">({f.count})</span>
                            </button>
                            <button
                              className={`sim-exclude-btn ${exc ? 'on' : ''}`}
                              disabled={readOnly}
                              title={`Exclude ${f.value}`}
                              aria-label={`Exclude ${f.value}`}
                              aria-pressed={!!exc}
                              onClick={() => toggleFilter('exclude', field, f.value)}
                            >
                              −
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </details>
                );
              })}
            </div>
          )}
        </aside>

        <section className="sim-results">
          <div className="sim-toolbar">
            <span>
              <strong>{out.results.length}</strong> result{out.results.length === 1 ? '' : 's'}
              {out.hiddenByPresets > 0 && <span className="muted"> · {out.hiddenByPresets} hidden by pre-set filters</span>}
            </span>
            <div className="row">
              <select aria-label="Sort" value={state.sort} disabled={readOnly} onChange={(e) => set({ sort: e.target.value as SearchState['sort'] })}>
                <option value="relevance">Sort: relevance</option>
                <option value="newest">Sort: newest</option>
                <option value="oldest">Sort: oldest</option>
              </select>
              <div className="seg" role="group" aria-label="View">
                <button className={state.view === 'list' ? 'on' : ''} onClick={() => onChange({ ...state, view: 'list' }, false)}>
                  List
                </button>
                <button className={state.view === 'table' ? 'on' : ''} onClick={() => onChange({ ...state, view: 'table' }, false)}>
                  Table
                </button>
              </div>
            </div>
          </div>

          {!readOnly && (
            <div className="row sim-actions">
              <button className="btn btn-secondary btn-sm" onClick={copyLink}>
                {copied ? 'Link copied ✓' : '🔗 Copy share link'}
              </button>
              {extras && onSelect && (!isPhone || selected.length > 0) && (
                <>
                  <button className="btn btn-secondary btn-sm" disabled={!selected.length} onClick={addToCollection}>
                    + Add to Collection{selected.length ? ` (${selected.length})` : ''}
                  </button>
                  <button
                    className="btn btn-secondary btn-sm"
                    disabled={!selected.length}
                    onClick={() =>
                      window.alert(
                        'In DeepJudge, "Use in Workflow" sends the selected documents to an AI Workflow (for example a summary or a comparison). This mock-up stops here: see Academy Module 6.',
                      )
                    }
                  >
                    ⚙️ Use in Workflow
                  </button>
                </>
              )}
            </div>
          )}
          {collectionMsg && <p className="small">{collectionMsg}</p>}
          {copied && <p className="small muted">Anyone who opens the link sees only the documents they are allowed to see.</p>}

          {out.error && (
            <div className="callout callout-warn">
              <strong>Boolean Mode:</strong> {out.error}
            </div>
          )}
          {!out.error && out.results.length === 0 && (
            <div className="callout callout-tip">
              No results.
              {filterCount > 0 && ' Check the filters above: are any left over from an earlier search?'}
              {out.boolean && ' Boolean Mode is on: every word must appear exactly.'}
            </div>
          )}

          {state.view === 'list' ? (
            <ol className="plain sim-list">
              {out.results.map((r) => (
                <ResultCard
                  key={r.doc.id}
                  r={r}
                  checked={selected.includes(r.doc.id)}
                  selectable={!!onSelect && !readOnly}
                  onCheck={() => select(r.doc.id)}
                  onOpen={() => setOpenDoc(r.doc)}
                  expanded={expandedDup === r.doc.id}
                  onExpand={() => setExpandedDup(expandedDup === r.doc.id ? null : r.doc.id)}
                  selected={selected}
                  onCheckDup={select}
                  onFilter={(field, value) => toggleFilter('include', field, value)}
                  readOnly={readOnly}
                />
              ))}
            </ol>
          ) : (
            <div className="sim-table-wrap">
              <table className="sim-table">
                <thead>
                  <tr>
                    {onSelect && !readOnly && <th aria-label="Select" />}
                    <th>Title</th>
                    <th>Type</th>
                    <th>Matter</th>
                    <th>Author</th>
                    <th>
                      <button className="link-btn" disabled={readOnly} onClick={() => set({ sort: state.sort === 'newest' ? 'oldest' : 'newest' })}>
                        Created {state.sort === 'newest' ? '↓' : state.sort === 'oldest' ? '↑' : ''}
                      </button>
                    </th>
                    <th>Relevance</th>
                  </tr>
                </thead>
                <tbody>
                  {out.results.map((r) => (
                    <tr key={r.doc.id}>
                      {onSelect && !readOnly && (
                        <td>
                          <input type="checkbox" aria-label={`Select ${r.doc.title}`} checked={selected.includes(r.doc.id)} onChange={() => select(r.doc.id)} />
                        </td>
                      )}
                      <td>
                        <button className="link-btn" onClick={() => setOpenDoc(r.doc)}>
                          {r.doc.title}
                        </button>
                        {r.duplicates.length > 0 && <span className="muted small"> +{r.duplicates.length} duplicate</span>}
                      </td>
                      <td>{r.doc.type}</td>
                      <td>{r.doc.matter}</td>
                      <td>{r.doc.author}</td>
                      <td>{fmtDate(r.doc.date)}</td>
                      <td>
                        <span className={`rel rel-${r.relevance.toLowerCase()}`}>{r.relevance}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      {extras && Object.keys(collections).length > 0 && (
        <details className="card">
          <summary>
            <strong>My collections</strong> ({Object.keys(collections).length})
          </summary>
          <ul className="plain">
            {Object.entries(collections).map(([name, ids]) => (
              <li key={name}>
                <strong>{name}</strong>: {ids.map((id) => simDocs.find((d) => d.id === id)?.title ?? id).join('; ')}{' '}
                <button
                  className="link-btn"
                  onClick={() => {
                    const next = { ...collections };
                    delete next[name];
                    setCollections(next);
                    localStorage.setItem(COLLECTIONS_KEY, JSON.stringify(next));
                  }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </details>
      )}

      {openDoc && <DocPreview doc={openDoc} onClose={() => setOpenDoc(null)} />}
    </div>
  );
}

function ResultCard(props: {
  r: SimResult;
  checked: boolean;
  selectable: boolean;
  onCheck: () => void;
  onOpen: () => void;
  expanded: boolean;
  onExpand: () => void;
  selected: string[];
  onCheckDup: (id: string) => void;
  onFilter: (field: FilterField, value: string) => void;
  readOnly?: boolean;
}) {
  const { r, checked, selectable, onCheck, onOpen, expanded, onExpand, selected, onCheckDup, onFilter, readOnly } = props;
  const d = r.doc;
  const meta = (field: FilterField, value?: string) =>
    value ? (
      <button className="sim-meta" disabled={readOnly} title={`Filter by ${value}`} onClick={() => onFilter(field, value)}>
        {value}
      </button>
    ) : null;
  return (
    <li className="sim-result">
      <div className="sim-result-head">
        {selectable && <input type="checkbox" aria-label={`Select ${d.title}`} checked={checked} onChange={onCheck} />}
        <button className="sim-title" onClick={onOpen}>
          {d.kind === 'email' ? '✉️ ' : d.kind === 'attachment' ? '📎 ' : '📄 '}
          {d.title}
        </button>
        <span className={`rel rel-${r.relevance.toLowerCase()}`}>{r.relevance}</span>
      </div>
      <div className="sim-metas">
        {meta('type', d.type)}
        {meta('aiClass', d.aiClass)}
        {meta('client', d.client)}
        {meta('matter', d.matter)}
        {meta('author', d.author)}
        <span className="muted small">
          {fmtDate(d.date)} · #{d.docNum}
          {d.redline ? ' · has tracked changes' : ''}
          {d.privateTo ? ' · 🔒 Private' : ''}
        </span>
      </div>
      <p className="sim-preview">{r.preview}</p>
      {r.duplicates.length > 0 && (
        <div>
          <button className="link-btn small" onClick={onExpand} aria-expanded={expanded}>
            {expanded ? 'Hide' : 'Show'} {r.duplicates.length} duplicate{r.duplicates.length > 1 ? 's' : ''}
          </button>
          {expanded && (
            <ul className="plain sim-dups">
              {r.duplicates.map((x) => (
                <li key={x.id}>
                  {selectable && (
                    <input type="checkbox" aria-label={`Select ${x.title}`} checked={selected.includes(x.id)} onChange={() => onCheckDup(x.id)} />
                  )}{' '}
                  {x.title} <span className="muted small">({fmtDate(x.date)}, #{x.docNum})</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </li>
  );
}

function DocPreview({ doc, onClose }: { doc: SimDoc; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={doc.title} onClick={(e) => e.stopPropagation()}>
        <div className="row-between">
          <h2 className="card-title">{doc.title}</h2>
          <button className="btn btn-secondary btn-sm" onClick={onClose}>
            Close
          </button>
        </div>
        <dl className="sim-dl">
          <dt>Document #</dt>
          <dd>{doc.docNum}</dd>
          <dt>Type</dt>
          <dd>{doc.type}</dd>
          {doc.aiClass && (
            <>
              <dt>Contract type</dt>
              <dd>{doc.aiClass}</dd>
            </>
          )}
          <dt>Client / matter</dt>
          <dd>
            {doc.client} / {doc.matter}
          </dd>
          <dt>Author</dt>
          <dd>
            {doc.author} ({doc.office})
          </dd>
          <dt>Created</dt>
          <dd>{fmtDate(doc.date)}</dd>
        </dl>
        {doc.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <p className="muted small">
          In DeepJudge you could also open this in the DMS, copy text, download it, search inside it with Ctrl+F, or send it to the Assistant.
        </p>
      </div>
    </div>
  );
}
