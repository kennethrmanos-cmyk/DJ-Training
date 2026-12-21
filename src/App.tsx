import { NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useProgress } from './state/ProgressContext';
import { NAV, PHONE_TABS } from './nav';
import { CURRENT_PHASE } from './content';
import SyncBadge from './components/SyncBadge';
import Dashboard from './pages/Dashboard';
import PlanPage from './pages/PlanPage';
import FlashcardsPage from './pages/FlashcardsPage';
import StudyCards from './pages/StudyCards';
import QuizPage from './pages/QuizPage';
import GlossaryPage from './pages/GlossaryPage';
import SettingsPage from './pages/SettingsPage';
import MorePage from './pages/MorePage';
import ComingSoon from './pages/ComingSoon';
import AcademyPage from './pages/academy/AcademyPage';
import ModulePage from './pages/academy/ModulePage';
import LessonPage from './pages/academy/LessonPage';
import ModuleQuizPage from './pages/academy/ModuleQuizPage';
import ExplainBackPage from './pages/academy/ExplainBackPage';
import ResourcesPage from './pages/ResourcesPage';
import SimulatorPage from './pages/simulator/SimulatorPage';
import SimSearchPage from './pages/simulator/SimSearchPage';
import ChallengeRoute from './pages/simulator/ChallengePage';
import FixPuzzleRoute from './pages/simulator/FixPuzzlePage';
import TicketDeskPage from './pages/tickets/TicketDeskPage';
import TicketRoute from './pages/tickets/TicketPage';
import ShiftPage from './pages/tickets/ShiftPage';
import InterviewPage from './pages/interview/InterviewPage';
import QuestionRoute from './pages/interview/QuestionDrill';
import ExplainerDrill from './pages/interview/ExplainerDrill';
import DemoScriptPage from './pages/interview/DemoScriptPage';
import RolePlaysPage from './pages/interview/RolePlaysPage';
import RolePlayRoute from './pages/interview/RolePlayPage';
import RapidFirePage from './pages/interview/RapidFirePage';
import PitchPage from './pages/interview/PitchPage';
import Plan306090Page from './pages/interview/Plan306090Page';
import AskPage from './pages/interview/AskPage';
import MockDayPage, { MockQuestionsPage } from './pages/interview/MockDayPage';
import LearnPage from './pages/learn/LearnPage';
import ExamPage from './pages/learn/ExamPage';

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    // Braces matter: newer Chrome returns a Promise from scrollTo, and React would treat it as a cleanup function.
    window.scrollTo(0, 0);
  }, [pathname]);
  // Anything that names Firm as the candidate's interview only shows after sign-in.
  const signedIn = !!useProgress().email;
  useEffect(() => {
    document.title = signedIn ? 'Firm DeepJudge Training' : 'DeepJudge Training';
  }, [signedIn]);

  return (
    <div className="shell">
      <header className="topbar">
        {/* Keyboard users can jump past the navigation. (A plain #main link would change the hash route.) */}
        <a
          href="#/"
          className="skip-link"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('main')?.focus();
          }}
        >
          Skip to main content
        </a>
        <NavLink to="/" className="brand">
          <span className="brand-mark">DJ</span>
          <span className="brand-text">
            {signedIn ? 'Firm DeepJudge' : 'DeepJudge'} <span className="brand-sub">Training</span>
          </span>
        </NavLink>
        <SyncBadge />
      </header>

      <nav className="sidebar" aria-label="Main">
        {NAV.map((n) => (
          <NavLink key={n.path} to={n.path} end={n.path === '/'} className="side-link">
            <span aria-hidden>{n.icon}</span> {n.label}
            {n.phase > CURRENT_PHASE && <span className="soon">soon</span>}
          </NavLink>
        ))}
      </nav>

      <main className="main" id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/plan" element={<PlanPage />} />
          <Route path="/cards" element={<FlashcardsPage />} />
          <Route path="/cards/study" element={<StudyCards />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/glossary" element={<GlossaryPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/more" element={<MorePage />} />
          <Route path="/academy" element={<AcademyPage />} />
          <Route path="/academy/:moduleId" element={<ModulePage />} />
          <Route path="/academy/:moduleId/quiz" element={<ModuleQuizPage />} />
          <Route path="/academy/:moduleId/explain" element={<ExplainBackPage />} />
          <Route path="/academy/:moduleId/:lessonId" element={<LessonPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/simulator" element={<SimulatorPage />} />
          <Route path="/simulator/search" element={<SimSearchPage />} />
          <Route path="/simulator/challenge/:id" element={<ChallengeRoute />} />
          <Route path="/simulator/fix/:id" element={<FixPuzzleRoute />} />
          <Route path="/tickets" element={<TicketDeskPage />} />
          <Route path="/tickets/shift" element={<ShiftPage />} />
          <Route path="/tickets/t/:id" element={<TicketRoute />} />
          <Route path="/interview" element={<InterviewPage />} />
          <Route path="/interview/q/:id" element={<QuestionRoute />} />
          <Route path="/interview/explainer" element={<ExplainerDrill />} />
          <Route path="/interview/demo" element={<DemoScriptPage />} />
          <Route path="/interview/roleplays" element={<RolePlaysPage />} />
          <Route path="/interview/roleplay/:id" element={<RolePlayRoute />} />
          <Route path="/interview/rapid" element={<RapidFirePage />} />
          <Route path="/interview/pitch" element={<PitchPage />} />
          <Route path="/interview/plan" element={<Plan306090Page />} />
          <Route path="/interview/ask" element={<AskPage />} />
          <Route path="/interview/mock" element={<MockDayPage />} />
          <Route path="/interview/mock/questions" element={<MockQuestionsPage />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/learn/exam" element={<ExamPage />} />
          <Route path="/learn/:moduleId" element={<ModulePage />} />
          <Route path="/learn/:moduleId/quiz" element={<ModuleQuizPage />} />
          <Route path="/learn/:moduleId/explain" element={<ExplainBackPage />} />
          <Route path="/learn/:moduleId/:lessonId" element={<LessonPage />} />
          {NAV.filter((n) => n.phase > CURRENT_PHASE).map((n) => (
            <Route key={n.path} path={n.path} element={<ComingSoon item={n} />} />
          ))}
          <Route path="*" element={<Dashboard />} />
        </Routes>
      </main>

      <nav className="bottombar" aria-label="Main">
        {PHONE_TABS.map((path) => {
          const n = NAV.find((x) => x.path === path)!;
          return (
            <NavLink key={path} to={path} end={path === '/'} className="tab">
              <span className="tab-icon" aria-hidden>
                {n.icon}
              </span>
              <span>{n.short ?? n.label}</span>
            </NavLink>
          );
        })}
        <NavLink to="/more" className="tab">
          <span className="tab-icon" aria-hidden>
            ☰
          </span>
          <span>More</span>
        </NavLink>
      </nav>
    </div>
  );
}
