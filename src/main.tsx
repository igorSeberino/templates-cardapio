import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/libre-franklin/400';
import '@fontsource/libre-franklin/700';
import '@fontsource/big-shoulders-display/800';
import './base.css';
import { App } from './App';

const raiz = document.getElementById('raiz');
if (raiz) {
  createRoot(raiz).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
