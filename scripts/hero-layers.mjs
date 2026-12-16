// Makes the hero's two layers from art/hero-bridge.png (the full-size original, not deployed):
//   public/hero-photo.webp  the photo, 2200 px wide
//   public/hero-front.webp  the same pixels, but only the van and everything below its roof line;
//                           transparent above, so the giant "SHAMA" can sit behind the van
// Run from the project folder: node scripts/hero-layers.mjs [path to a new photo]
// The van search box below fits this photo; a different photo may need new numbers.
// Uses your installed Chrome; set CHROME_PATH if it is not in the default macOS place.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = process.argv[2] || path.join(root, 'art', 'hero-bridge.png');
const src = 'data:image/png;base64,' + fs.readFileSync(file).toString('base64');
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', timeout: 90000 });
const page = await browser.newPage();
await page.setContent('<body></body>');
const out = await page.evaluate(async src => {
  const img = new Image(); img.src = src; await img.decode();
  const W = 2200, H = Math.round(img.height * W / img.width);
  const photo = document.createElement('canvas'); photo.width = W; photo.height = H;
  const px = photo.getContext('2d');
  px.imageSmoothingQuality = 'high';
  px.drawImage(img, 0, 0, W, H);
  const photoUrl = photo.toDataURL('image/webp', 0.82);

  const data = px.getImageData(0, 0, W, H), d = data.data;
  const luma = (x, y) => { const i = (y * W + x) * 4; return 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; };
  // The van is dark against the bright sky and bridge (its roof catches the sky, so it reads as
  // navy, not black). Per column inside the van's box, its top is the first pixel where at least
  // 27 of the next 30 are dark: the van body is a long dark stretch, railing shadows are thin.
  const DARK = 105;
  const x0 = Math.round(W * 0.31), x1 = Math.round(W * 0.69), yTop = Math.round(H * 0.38), yEnd = Math.round(H * 0.62);
  const tops = new Float32Array(W).fill(-1);
  for (let x = x0; x < x1; x++) {
    for (let y = yTop; y < yEnd; y++) {
      if (luma(x, y) >= DARK) continue;
      let n = 0;
      for (let k = 0; k < 30; k++) if (luma(x, y + k) < DARK) n++;
      if (n >= 27) { tops[x] = y; break; }
    }
  }
  // Keep only the van: the longest run of columns with a top (gaps up to 4 px allowed).
  let best = [0, 0];
  for (let x = x0, start = -1, gap = 0; x <= x1; x++) {
    if (x < x1 && tops[x] >= 0) { if (start < 0) start = x; gap = 0; continue; }
    if (start >= 0 && x < x1 && ++gap <= 4) continue;
    if (start >= 0 && x - gap - start > best[1] - best[0]) best = [start, x - gap];
    start = -1; gap = 0;
  }
  for (let x = x0; x < x1; x++) if (x < best[0] || x >= best[1]) tops[x] = -1;
  // Fill dips narrower than 80 px (light reflections in the side windows): a column's top may
  // rise to the lower of the highest tops on its left and on its right. Outer edges stay put.
  const R = 80, raw = tops.slice(), hi = (a, b) => { let m = Infinity; for (let x = Math.max(a, 0); x <= Math.min(b, W - 1); x++) if (raw[x] >= 0) m = Math.min(m, raw[x]); return m; };
  for (let x = best[0]; x < best[1]; x++) {
    const fill = Math.max(hi(x - R, x), hi(x, x + R));
    if (raw[x] < 0 || fill < raw[x]) tops[x] = fill;
  }
  // Smooth the edge (median of 7 neighbours), then draw it with a 1.5 px anti-aliased edge.
  const alpha = new Float32Array(W * H);
  for (let x = x0; x < x1; x++) {
    if (tops[x] < 0) continue;
    const near = [];
    for (let k = -3; k <= 3; k++) if (tops[x + k] >= 0) near.push(tops[x + k]);
    near.sort((a, b) => a - b);
    const top = near[near.length >> 1];
    for (let y = Math.max(0, Math.floor(top) - 2); y < H; y++) alpha[y * W + x] = Math.min(1, Math.max(0, (y - top + 1.5) / 1.5));
  }
  for (let i = 0; i < W * H; i++) d[i * 4 + 3] = Math.round(alpha[i] * 255);
  px.putImageData(data, 0, 0);
  return { photo: photoUrl, front: photo.toDataURL('image/webp', 0.82), size: [W, H] };
}, src);
await browser.close();
const save = (name, url) => fs.writeFileSync(path.join(root, 'public', name), Buffer.from(url.split(',')[1], 'base64'));
save('hero-photo.webp', out.photo);
save('hero-front.webp', out.front);
console.log('size', out.size.join(' × '));
for (const f of ['hero-photo.webp', 'hero-front.webp']) console.log(f, fs.statSync(path.join(root, 'public', f)).size, 'bytes');
