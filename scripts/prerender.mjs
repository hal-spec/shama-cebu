// Pre-renders every page to static HTML after `vite build`, so search engines and visitors
// get the full content (and each page's own title, description and structured data) before
// any JavaScript runs. The browser then hydrates it into the React app.
//   dist/index.html                     → home
//   dist/<page>/index.html              → each service and policy page
//   dist/404.html                       → served by Netlify for unknown URLs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const server = path.join(root, 'dist-server');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const { render, paths } = await import(pathToFileURL(path.join(server, 'entry-server.js')).href);

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const OG_IMAGE = 'https://shama-cebu.vercel.app/og-image.jpg';

function headTags(head, pathname) {
  const t = [`<title>${esc(head.title)}</title>`];
  if (head.description) t.push(`<meta name="description" content="${esc(head.description)}">`);
  if (head.canonical) t.push(`<link rel="canonical" href="${head.canonical}">`);
  if (head.robots) t.push(`<meta name="robots" content="${head.robots}">`);
  if (head.canonical) {
    t.push(
      `<meta property="og:type" content="website">`,
      `<meta property="og:site_name" content="${pathname === '/' ? 'Shama Travel &amp; Tours' : 'SHAMA Travel and Tours'}">`,
      `<meta property="og:title" content="${esc(head.title)}">`,
      `<meta property="og:description" content="${esc(head.description)}">`,
      `<meta property="og:url" content="${head.canonical}">`,
      `<meta property="og:image" content="${OG_IMAGE}">`,
      `<meta property="og:image:width" content="1200">`,
      `<meta property="og:image:height" content="630">`,
      `<meta property="og:image:alt" content="SHAMA Travel and Tours: car and van rental in Cebu, self-drive or with driver">`,
      `<meta property="og:locale" content="en_PH">`,
      `<meta name="twitter:card" content="summary_large_image">`,
      `<meta name="twitter:title" content="${esc(head.title)}">`,
      `<meta name="twitter:description" content="${esc(head.description)}">`,
      `<meta name="twitter:image" content="${OG_IMAGE}">`,
    );
  }
  if (pathname === '/') t.push(`<link rel="preload" href="/hero-photo.webp" as="image" type="image/webp" fetchpriority="high">`);
  // JSON-LD comes from the original pages unchanged; "</" can't appear inside the script tag.
  if (head.jsonLd) t.push(`<script type="application/ld+json">${head.jsonLd.replace(/<\//g, '<\\/')}</script>`);
  return t.join('');
}

function write(file, pathname) {
  const { html, head } = render(pathname);
  const page = template.replace('<!--app-head-->', headTags(head, pathname)).replace('<div id="root"><!--app-html-->', `<div id="root" data-page="${pathname}">${html}`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page);
  console.log('  ' + path.relative(root, file));
}

console.log('Pre-rendering:');
for (const pathname of paths) write(path.join(dist, pathname, 'index.html'), pathname);
write(path.join(dist, '404.html'), '404');
fs.rmSync(server, { recursive: true, force: true });
