import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './index.css';

// Tells the head script that the motion code is here (otherwise it drops html.motion-ready on load).
window.__shamaMotion = true;

const container = document.getElementById('root')!;
// Pre-rendered HTML says which page it is (404.html is served for any unknown address).
const page = container.dataset.page;
const app = (
  <StrictMode>
    <App pathname={page === '404' ? '/404/' : page ?? location.pathname} />
  </StrictMode>
);

// Built pages arrive pre-rendered: hydrate them. The dev server sends an empty root: render.
if (container.hasChildNodes()) hydrateRoot(container, app);
else createRoot(container).render(app);

// Dev server: content renders after load, so jump to the #section in the address ourselves.
if (import.meta.env.DEV && location.hash.length > 1) {
  requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView());
}
