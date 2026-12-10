import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Main from './components/Main.jsx';

createRoot(document.getElementById('container')).render(
  <StrictMode>
    <Main />
  </StrictMode>,
);
