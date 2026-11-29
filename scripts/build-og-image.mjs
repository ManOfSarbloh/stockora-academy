#!/usr/bin/env node
/**
 * Renders the social preview images shown when a page is shared (1200×630): public/og-default.png in English
 * and public/og-<lang>.png for the other site languages, with each language's home-page title and badge.
 * It is an HTML card screenshotted by a headless Chromium browser (Chrome, Brave, Edge, …) over the
 * DevTools protocol (Node's built-in WebSocket, so no extra dependency):
 *
 *   CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npm run build:og-image
 *
 * Run it after changing the name, the home-page title or badge, or the brand colours, and commit the PNGs.
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const chrome = process.env.CHROME_PATH;
if (!chrome) {
  console.error('Set CHROME_PATH to a Chromium-based browser binary.');
  process.exit(1);
}

const fontFile = (pkg, file) => pathToFileURL(resolve(`node_modules/@fontsource-variable/${pkg}/files/${file}`)).href;
const inter = fontFile('inter', 'inter-latin-wght-normal.woff2');
const bricolage = fontFile('bricolage-grotesque', 'bricolage-grotesque-latin-opsz-normal.woff2');

// One image per site language, with that language's home-page texts (read from the UI dictionaries).
const LANGS = ['en', 'de', 'es', 'fr', 'it'];
function text(lang, key) {
  const src = readFileSync(resolve(`src/i18n/${lang}.ts`), 'utf8');
  const m = src.match(new RegExp(`^  '${key.replace(/\./g, '\\.')}': ('(?:[^'\\\\]|\\\\.)*'|"(?:[^"\\\\]|\\\\.)*"),?$`, 'm'));
  if (!m) throw new Error(`${lang}: no ${key}`);
  return m[1].startsWith('"') ? JSON.parse(m[1]) : m[1].slice(1, -1).replace(/\\'/g, "'");
}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// Decorative candles (fixed values, not market data): filled when the price rose, hollow when it fell.
const candles = [
  [300, 360, 280, 380], [355, 330, 320, 372], [335, 300, 290, 350], [305, 318, 280, 330], [318, 270, 255, 330],
  [272, 250, 238, 290], [252, 268, 240, 280], [266, 220, 205, 275], [222, 196, 180, 236], [198, 160, 150, 210],
];
const candleSvg = candles
  .map(([o, c, h, l], i) => {
    const x = 30 + i * 32;
    const up = c < o; // smaller y = higher price
    return `<line x1="${x + 9}" y1="${h}" x2="${x + 9}" y2="${l}" stroke="#0096fa" stroke-width="3" stroke-linecap="round"/>
      <rect x="${x}" y="${Math.min(o, c)}" width="18" height="${Math.max(Math.abs(o - c), 4)}" rx="3" fill="${up ? '#0096fa' : '#ffffff'}" stroke="#0096fa" stroke-width="3"/>`;
  })
  .join('');

const page = (lang) => {
  const title = text(lang, 'home.title');
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><style>
@font-face { font-family: Inter; src: url(${inter}) format('woff2'); font-weight: 100 900; }
@font-face { font-family: Bricolage; src: url(${bricolage}) format('woff2'); font-weight: 200 800; }
html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; }
/* Sky blue melting into snow white, like the bands on the site; the red line is the header's. */
body { font-family: Inter, sans-serif; background: linear-gradient(to bottom, #0096fa 0, #0096fa 74%, #fdfdfe 100%); color: #04182b; position: relative; }
.line { position: absolute; top: 0; left: 0; right: 0; height: 8px; background: #e0230a; }
.brand { position: absolute; left: 80px; top: 64px; display: flex; align-items: center; gap: 18px; }
.name { font-family: Bricolage, Inter, sans-serif; font-optical-sizing: auto; font-size: 44px; font-weight: 800; line-height: 1; color: #fff; }
.name span { display: block; font-family: Inter, sans-serif; font-size: 17px; font-weight: 700; letter-spacing: 0.3em; color: #04182b; margin-top: 6px; }
.badge { position: absolute; left: 80px; top: 196px; background: #fff; color: #003a66; border-radius: 999px; padding: 8px 18px; font-size: 22px; font-weight: 700; }
h1 { position: absolute; left: 80px; top: 252px; width: 620px; margin: 0; font-family: Bricolage, Inter, sans-serif; font-optical-sizing: auto;
  font-size: ${title.length > 34 ? 62 : 70}px; line-height: 1.05; font-weight: 800; color: #fff; letter-spacing: -0.005em; }
.card { position: absolute; right: 70px; top: 112px; width: 380px; height: 340px; background: #fff; border-radius: 26px; box-shadow: 0 18px 40px rgba(0, 58, 102, 0.22); }
.card svg { position: absolute; left: 20px; top: 0; }
.foot { position: absolute; left: 80px; bottom: 40px; font-size: 24px; font-weight: 600; color: #003a66; }
</style></head><body>
<div class="line"></div>
<div class="brand">
  <svg viewBox="0 0 48 48" width="92" height="92"><rect width="48" height="48" rx="11" fill="#fff"/>
    <path d="M34 10 H22 A7 7 0 0 0 22 24 H26 A7 7 0 0 1 26 38 H14" fill="none" stroke="#04182b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="35" cy="10" r="5" fill="#fa2406"/></svg>
  <div class="name">Stockora<span>ACADEMY</span></div>
</div>
<div class="badge">${esc(text(lang, 'home.badge'))}</div>
<h1>${esc(title)}</h1>
<div class="card"><svg width="360" height="340" viewBox="0 100 360 320" aria-hidden="true">
  <g stroke="#d6e6f5" stroke-width="2"><line x1="10" y1="180" x2="350" y2="180"/><line x1="10" y1="260" x2="350" y2="260"/><line x1="10" y1="340" x2="350" y2="340"/></g>
  ${candleSvg}</svg></div>
<div class="foot">${esc(text(lang, 'home.trust.education'))}</div>
</body></html>`;
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Minimal DevTools protocol client: send(method, params, sessionId) resolves with the result. */
function connect(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let id = 0;
  const pending = new Map();
  ws.addEventListener('message', (e) => {
    const msg = JSON.parse(e.data);
    const p = pending.get(msg.id);
    if (!p) return;
    pending.delete(msg.id);
    msg.error ? p.reject(new Error(msg.error.message)) : p.resolve(msg.result);
  });
  const send = (method, params = {}, sessionId) =>
    new Promise((resolve, reject) => {
      pending.set(++id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params, sessionId }));
    });
  return new Promise((resolve, reject) => {
    ws.addEventListener('open', () => resolve({ send, close: () => ws.close() }));
    ws.addEventListener('error', reject);
  });
}

const dir = mkdtempSync(join(tmpdir(), 'og-'));
const profile = join(dir, 'profile');
const browser = spawn(chrome, ['--headless=new', '--no-first-run', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], {
  stdio: 'ignore',
});
try {
  // The browser writes its DevTools port to <profile>/DevToolsActivePort once it is ready.
  const portFile = join(profile, 'DevToolsActivePort');
  for (let i = 0; i < 100 && !existsSync(portFile); i++) await sleep(100);
  const [port, path] = readFileSync(portFile, 'utf8').trim().split('\n');
  const cdp = await connect(`ws://127.0.0.1:${port}${path}`);

  for (const lang of LANGS) {
    const file = join(dir, `og-${lang}.html`);
    writeFileSync(file, page(lang));
    const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false }, sessionId);
    await cdp.send('Page.navigate', { url: pathToFileURL(file).href }, sessionId);
    await sleep(1500); // let the fonts load
    const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' }, sessionId);
    const out = resolve(lang === 'en' ? 'public/og-default.png' : `public/og-${lang}.png`);
    writeFileSync(out, Buffer.from(data, 'base64'));
    await cdp.send('Target.closeTarget', { targetId });
    console.log(`Wrote ${out}`);
  }
  cdp.close();
} finally {
  browser.kill();
  await sleep(300);
  rmSync(dir, { recursive: true, force: true });
}
