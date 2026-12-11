// Build-time renderer used by scripts/prerender.mjs: one HTML string per page.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { NOT_FOUND, ROUTES, type Head } from './routes';

export const paths = Object.keys(ROUTES);

export function render(pathname: string): { html: string; head: Head } {
  const head = pathname === '404' ? NOT_FOUND.head : ROUTES[pathname].head;
  const html = renderToString(
    <StrictMode>
      <App pathname={pathname === '404' ? '/404/' : pathname} />
    </StrictMode>,
  );
  return { html, head };
}
