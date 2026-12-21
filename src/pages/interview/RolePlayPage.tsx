import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { rolePlays } from '../../content/interview/roleplays';
import type { Mood, RpChoice } from '../../content/interview/types';
import { tickets } from '../../content/tickets/tickets';
import { useProgress } from '../../state/ProgressContext';
import { useInterviewer } from '../../state/useInterviewer';
import { nodeById, recordRolePlay, rolePlayScore } from '../../lib/roleplay';
import { loadMock, saveMock } from '../../lib/mock';
import { markStepDone } from '../../lib/activity';
import { seededRandom, shuffle } from '../../lib/flashQuiz';
import { MicButton } from '../../components/interview/DrillKit';
import { ProgressBar } from '../../components/ui';

const MOOD: Record<Mood, string> = {
  frustrated: '😤 frustrated',
  angry: '😠 angry',
  confused: '😕 confused',
  worried: '😟 worried',
  skeptical: '🤨 skeptical',
  busy: '⏱️ busy',
  calmer: '🙂 calmer',
  satisfied: '😊 satisfied',
};

export default function RolePlayRoute() {
  const { id } = useParams();
  return <RolePlayPage key={id} />;
}

interface Turn {
  nodeId: string;
  line: string;
  mood: Mood;
  typed: string;
  choice: RpChoice;
}

function RolePlayPage() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const mock = params.get('mock') === '1';
  const { update } = useProgress();
  const who = useInterviewer();
  const rp = rolePlays.find((r) => r.id === id);
  const byId = useMemo(() => (rp ? nodeById(rp) : {}), [rp]);
  const [started, setStarted] = useState(false);
  const [nodeId, setNodeId] = useState<string | null>(rp?.start ?? null);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [picked, setPicked] = useState<RpChoice | null>(null);
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);

  if (!rp) {
    return (
      <div className="stack">
        <h1>Role play not found</h1>
        <Link to="/interview/roleplays">All role plays</Link>
      </div>
    );
  }
  const node = nodeId ? byId[nodeId] : null;
  // Shuffle the replies so the best one isn't always first (stable per node).
  const choices = node ? shuffle(node.choices, seededRandom([...(rp.id + node.id)].reduce((a, c) => a + c.charCodeAt(0), 0))) : [];
  const ticket = rp.ticketId ? tickets.find((t) => t.id === rp.ticketId) : undefined;

  function pick(c: RpChoice) {
    setPicked(c);
    setTurns((t) => [...t, { nodeId: node!.id, line: node!.line, mood: node!.mood, typed, choice: c }]);
  }

  function next() {
    const nxt = picked?.[3] ?? null;
    setPicked(null);
    setTyped('');
    if (nxt && byId[nxt]) {
      setNodeId(nxt);
      return;
    }
    const score = rolePlayScore(turns.map((t) => t.choice[1]));
    setDone(true);
    setNodeId(null);
    update((p) => {
      let n = recordRolePlay(p, rp!.id, score);
      if (mock) {
        const m = loadMock(n);
        if (m) n = saveMock(n, { ...m, rpScores: { ...m.rpScores, [rp!.id]: score } });
      }
      return markStepDone(n, params.get('step'));
    });
  }

  if (!started) {
    return (
      <div className="stack">
        <Link to={mock ? '/interview/mock' : '/interview/roleplays'} className="back">
          ← {mock ? 'Mock interview day' : 'Role plays'}
        </Link>
        <h1 className="h-small">{rp.title}</h1>
        <section className="card">
          <p>
            <strong>{who} plays:</strong> {rp.persona}
          </p>
          <p>{rp.setup}</p>
          <p className="small muted">
            For each line, say your reply out loud first (or type it), then pick the reply closest to what you said. Be honest: picking the
            “right” answer you didn’t say only fools you.
          </p>
        </section>
        <button className="btn" onClick={() => setStarted(true)}>
          Start the role play
        </button>
      </div>
    );
  }

  if (done) {
    const score = rolePlayScore(turns.map((t) => t.choice[1]));
    return (
      <div className="stack">
        <h1>
          {Math.round(score * 100)}% {score >= 0.8 && '🏅'}
        </h1>
        <ProgressBar value={score} label="Role play score" />
        <section className="card">
          <h2 className="card-title">What a great answer covers</h2>
          <ul className="lesson-list">
            {rp.debrief.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </section>
        <section className="card">
          <h2 className="card-title">Your conversation</h2>
          {turns.map((t, i) => (
            <div key={i} className="rp-turn">
              <p className="rp-them">“{t.line}”</p>
              {t.typed && <p className="small muted">You said: {t.typed}</p>}
              <p className="rp-you">
                {t.choice[0]} <span className={`tag ${t.choice[1] === 10 ? 'tag-done' : ''}`}>{t.choice[1]}/10</span>
              </p>
              {t.choice[1] < 10 && <p className="small">Better: {byId[t.nodeId].choices.find((c) => c[1] === 10)?.[0]}</p>}
            </div>
          ))}
        </section>
        {ticket && (
          <p className="small">
            Practice the same situation as a ticket: <Link to={`/tickets/t/${ticket.id}`}>{ticket.subject}</Link>
          </p>
        )}
        <div className="row">
          {mock ? (
            <Link className="btn" to="/interview/mock">
              Back to mock interview day
            </Link>
          ) : (
            <Link className="btn" to="/interview/roleplays">
              All role plays
            </Link>
          )}
          <button
            className="btn btn-secondary"
            onClick={() => {
              setTurns([]);
              setDone(false);
              setNodeId(rp.start);
            }}
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="stack">
      <div className="row-between">
        <h1 className="small muted rp-title">{rp.title}</h1>
        <span className="tag">{MOOD[node!.mood]}</span>
      </div>
      {turns.length > 0 && !picked && (
        <p className="small muted">
          Reply {turns.length + 1} · so far {turns.reduce((a, t) => a + t.choice[1], 0)}/{turns.length * 10}
        </p>
      )}
      <section className="card rp-line">
        <p className="small muted">{who} (as the {rp.character}):</p>
        <p className="question">“{node!.line}”</p>
      </section>
      {!picked ? (
        <>
          <label htmlFor="rp-say" className="small muted">
            Your reply (optional: say it out loud, type it or dictate it)
          </label>
          <textarea id="rp-say" className="textarea" rows={3} value={typed} onChange={(e) => setTyped(e.target.value)} />
          <MicButton onText={(t) => setTyped((a) => (a ? `${a} ${t}` : t))} />
          <p className="small">
            <strong>Which reply is closest to yours?</strong>
          </p>
          <div className="options" role="group" aria-label="Replies">
            {choices.map((c) => (
              <button key={c[0]} className="option" onClick={() => pick(c)}>
                {c[0]}
              </button>
            ))}
          </div>
        </>
      ) : (
        <section className={`card ${picked[1] === 10 ? 'callout-tip' : picked[1] >= 5 ? 'callout-example' : 'callout-warn'}`}>
          <p>
            <strong>{picked[1]}/10.</strong> {picked[2]}
          </p>
          {picked[1] < 10 && <p className="small">Stronger reply: {node!.choices.find((c) => c[1] === 10)?.[0]}</p>}
          <button className="btn" onClick={next}>
            {picked[3] && byId[picked[3]] ? 'Continue' : 'Finish'}
          </button>
        </section>
      )}
    </div>
  );
}
