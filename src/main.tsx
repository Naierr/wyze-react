import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Gilroy substitute — Plus Jakarta Sans (see src/fonts/README.md).
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';

import './styles/global.scss';
import App from '@/App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
