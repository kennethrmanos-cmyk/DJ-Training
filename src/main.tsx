import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { ProgressProvider } from './state/ProgressContext';
import { PrivateContentProvider } from './state/PrivateContent';
import App from './App';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <ProgressProvider>
        <PrivateContentProvider>
          <App />
        </PrivateContentProvider>
      </ProgressProvider>
    </HashRouter>
  </StrictMode>,
);
