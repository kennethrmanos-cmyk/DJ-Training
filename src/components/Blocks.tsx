import type { ReactNode } from 'react';
import type { Block, Source } from '../content/types';
import { ConfirmFirm } from './ui';
import { useSignedIn } from '../state/useCards';

/** Renders **bold** and `code` inside lesson text. */
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
        if (part.startsWith('`') && part.endsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>;
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

function Callout({ kind, title, children }: { kind: string; title?: string; children: ReactNode }) {
  const labels: Record<string, string> = { tip: 'Tip', warn: 'Watch out', example: 'Example', confirm: '' };
  return (
    <div className={`callout callout-${kind}`}>
      {kind === 'confirm' ? <ConfirmFirm /> : <strong className="callout-title">{title ?? labels[kind]}</strong>}
      <div>{children}</div>
    </div>
  );
}

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'p':
      return (
        <p>
          <Inline text={block.text} />
        </p>
      );
    case 'list': {
      const items = block.items.map((t, i) => (
        <li key={i}>
          <Inline text={t} />
        </li>
      ));
      return block.ordered ? <ol className="lesson-list">{items}</ol> : <ul className="lesson-list">{items}</ul>;
    }
    case 'pairs':
      return (
        <dl className="pairs">
          {block.rows.map((r, i) => (
            <div key={i} className="pair">
              <dt>
                <Inline text={r.label} />
              </dt>
              <dd>
                <Inline text={r.text} />
              </dd>
            </div>
          ))}
        </dl>
      );
    default:
      return (
        <Callout kind={block.type} title={block.title}>
          <Inline text={block.text} />
        </Callout>
      );
  }
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  const signedIn = useSignedIn();
  return (
    <>
      {blocks
        .filter((b) => signedIn || !b.firm)
        .map((b, i) => (
          <BlockView key={i} block={b} />
        ))}
    </>
  );
}

export function SourceList({ sources }: { sources: Source[] }) {
  const signedIn = useSignedIn();
  const shown = sources.filter((s) => signedIn || !s.firm);
  if (!shown.length) return null;
  return (
    <section className="sources">
      <h3 className="mini-title">Sources</h3>
      <ul className="plain small">
        {shown.map((s) => (
          <li key={s.title}>
            {s.url ? (
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.title}
              </a>
            ) : (
              s.title
            )}
            {s.note && <div className="muted">{s.note}</div>}
          </li>
        ))}
      </ul>
    </section>
  );
}
