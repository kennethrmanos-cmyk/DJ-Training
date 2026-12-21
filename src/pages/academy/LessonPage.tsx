import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useEffect } from 'react';
import { useProgress } from '../../state/ProgressContext';
import { useFirmPack } from '../../state/useFirm';
import { getEntry, setEntry } from '../../lib/progress';
import { clearResume, markStepDone, setResume } from '../../lib/activity';
import { lessonRoute, moduleLabel, modulePrefix, moduleRoute, moduleStatus } from '../../lib/academy';
import { Blocks, SourceList } from '../../components/Blocks';
import { ProgressBar } from '../../components/ui';
import { NotFound } from './ModulePage';
import { useModuleParam } from './useModule';
import type { LessonPage } from '../../content/types';

function withFirmPages(pages: LessonPage[], extra?: { at: number; page: LessonPage }[]): LessonPage[] {
  if (!extra?.length) return pages;
  const out = [...pages];
  for (const e of [...extra].sort((a, b) => a.at - b.at)) out.splice(Math.min(e.at, out.length), 0, e.page);
  return out;
}

export default function LessonPage() {
  const m = useModuleParam();
  const { lessonId } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { progress, update } = useProgress();
  const pack = useFirmPack();
  const lesson = m?.lessons.find((l) => l.id === lessonId);
  // Firm-specific pages and sources come from private content, after sign-in.
  const pages = lesson ? withFirmPages(lesson.pages, pack.lessonPages?.[lesson.id]) : [];
  const sources = lesson ? [...lesson.sources, ...(pack.sources?.[lesson.id] ?? [])] : [];
  const step = params.get('step');
  const done = params.get('done') === '1';
  const pageNum = Math.min(Math.max(0, Number(params.get('page')) || 0), Math.max(0, pages.length - 1));

  const route = (page: number, extra = '') => `${lessonRoute(m!, lesson!.id)}?page=${page}${step ? `&step=${encodeURIComponent(step)}` : ''}${extra}`;

  // Remember exactly where you are, so "Continue where you left off" brings you back to this page.
  useEffect(() => {
    if (!m || !lesson || done) return;
    update((p) => setResume(p, route(pageNum), `${modulePrefix(m)}: ${lesson.title} (page ${pageNum + 1} of ${pages.length})`));
  }, [m?.id, lesson?.id, pageNum, done]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!m || !lesson) return <NotFound />;

  const idx = m.lessons.findIndex((l) => l.id === lesson.id);
  const nextLesson = m.lessons[idx + 1];

  function finish() {
    update((p) => {
      let next = setEntry(p, 'lessons', lesson!.id, true);
      next = markStepDone(next, step);
      return clearResume(next, p.resume.v?.route ?? '');
    });
    navigate(route(pageNum, '&done=1'), { replace: true });
  }

  if (done) {
    const s = moduleStatus(progress, m);
    return (
      <div className="stack">
        <h1>Lesson complete ✓</h1>
        <p>
          <strong>{lesson.title}</strong>. {moduleLabel(m)}: {s.lessonsDone} of {s.lessonsTotal} lessons read.
        </p>
        <div className="row">
          {nextLesson ? (
            <Link className="btn" to={lessonRoute(m, nextLesson.id)}>
              Next lesson: {nextLesson.title}
            </Link>
          ) : (
            <Link className="btn" to={`${moduleRoute(m)}/quiz`}>
              {m.track === 'academy' ? 'Take the module quiz' : 'Take the checkpoint quiz'}
            </Link>
          )}
          <Link className="btn btn-secondary" to={step ? '/' : moduleRoute(m)}>
            {step ? 'Back to today’s session' : `${moduleLabel(m)} overview`}
          </Link>
        </div>
      </div>
    );
  }

  const page = pages[pageNum];
  const isLast = pageNum === pages.length - 1;
  const alreadyRead = getEntry(progress, 'lessons', lesson.id) === true;

  return (
    <article className="stack lesson">
      <Link to={moduleRoute(m)} className="back">
        ← {moduleLabel(m)}: {m.title}
      </Link>
      <div>
        <h1 className="h-small">{lesson.title}</h1>
        <div className="track-head small muted">
          <span>
            Page {pageNum + 1} of {pages.length} · ~{lesson.minutes} min
          </span>
          {alreadyRead && <span className="tag tag-phone">Read</span>}
        </div>
        <ProgressBar value={(pageNum + 1) / pages.length} label="Lesson progress" />
      </div>
      <section className="card lesson-body">
        <h2 className="card-title">{page.heading}</h2>
        <Blocks blocks={page.blocks} />
      </section>
      {isLast && <SourceList sources={sources} />}
      <div className="lesson-nav">
        <button className="btn btn-secondary" disabled={pageNum === 0} onClick={() => navigate(route(pageNum - 1), { replace: true })}>
          ← Back
        </button>
        {isLast ? (
          <button className="btn" onClick={finish}>
            Finish lesson ✓
          </button>
        ) : (
          <button className="btn" onClick={() => navigate(route(pageNum + 1), { replace: true })}>
            Next →
          </button>
        )}
      </div>
    </article>
  );
}
