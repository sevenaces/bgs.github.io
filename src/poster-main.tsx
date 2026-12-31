import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { PosterBuilder } from './pages/PosterBuilder';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PosterBuilder />
  </StrictMode>
);
