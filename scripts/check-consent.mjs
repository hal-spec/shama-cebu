// Checks the Privacy Policy promise: no Google Analytics, Plerdy or PostHog request and no cookie before
// the visitor taps "Accept"; all of them load after it. PostHog's requests are blocked once seen, so the
// test never shows up as a visit in PostHog. Run after `npm run build`: npm run check:consent
// Uses your installed Chrome; set CHROME_PATH if it is not in the default macOS place.
import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';
import { preview } from 'vite';

const TRACKERS = /googletagmanager|google-analytics|plerdy|posthog/;
const server = await preview({ preview: { port: 4174, strictPort: true }, logLevel: 'silent' });
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
});
try {
  const page = await browser.newPage();
  const hits = [];
  await page.setRequestInterception(true);
  page.on('request', r => {
    if (TRACKERS.test(r.url())) hits.push(r.url());
    if (/posthog\.com/.test(r.url())) r.abort(); else r.continue();
  });

  for (const path of ['/', '/privacy-policy/', '/airport-pier-transfers/']) {
    await page.goto('http://localhost:4174' + path, { waitUntil: 'networkidle0' });
    assert.deepEqual(hits, [], `tracker loaded on ${path} before consent`);
    assert.deepEqual(await page.cookies(), [], `cookie set on ${path} before consent`);
  }

  await page.click('.cookie-bar button'); // "Accept" is the first button
  await page.waitForNetworkIdle();
  assert.ok(hits.some(u => u.includes('googletagmanager')), 'Google Analytics did not load after Accept');
  assert.ok(hits.some(u => u.includes('gtm.js?id=GTM-')), 'Google Tag Manager did not load after Accept');
  assert.ok(hits.some(u => u.includes('plerdy')), 'Plerdy did not load after Accept');
  assert.ok(hits.some(u => u.includes('posthog')), 'PostHog did not start after Accept (is VITE_PUBLIC_POSTHOG_PROJECT_TOKEN set?)');
  console.log('Consent check passed: no tracking before Accept; GA4, Tag Manager, Plerdy and PostHog load after it.');
} finally {
  await browser.close();
  await server.close();
}
