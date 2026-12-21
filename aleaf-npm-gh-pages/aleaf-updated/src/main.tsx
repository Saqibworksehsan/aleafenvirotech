import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

// Restore BrowserRouter paths after GitHub Pages' 404.html fallback redirect.
const savedPath = sessionStorage.getItem('gh-pages-path');
if (savedPath) {
  sessionStorage.removeItem('gh-pages-path');
  if (location.pathname.endsWith('/')) history.replaceState(null, '', savedPath);
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
