#!/usr/bin/env node
/**
 * Generates concept diagrams for lessons outside the Chart School (original SVG artwork).
 * Every number drawn here comes from the worked example of the lesson the image belongs to;
 * change the lesson and the drawing together. Output: content/lessons/<topic>/img/<name>.svg.
 * Run with `npm run build:lesson-images` and commit the SVGs.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// ---- Style ------------------------------------------------------------------------------------
const C = {
  // "Stone and sign" palette (December 2026), sampled from the owner's photos of the New York Stock Exchange:
  // sign black, bronze, limestone and a sky blue deepened so it stays readable as text (5.5:1 on white).
  navy: '#181A1B',
  teal: '#1F6AB8',
  slate: '#64544A',
  light: '#D6CEC7',
  pale: '#EDEBE8',
  up: '#16834a',
  down: '#c8352f',
  amber: '#c98500',
  text: '#181A1B',
  muted: '#575754',
  grid: '#E4E2DE',
  white: '#ffffff',
  // Brand red: only for the one "breakthrough" in a drawing (the moment it clicks), never for losses.
  red: '#AC070A',
  redText: '#AC070A',
};
const FONT = "Inter, system-ui, -apple-system, 'Segoe UI', sans-serif";
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const r1 = (n) => Math.round(n * 10) / 10;

function doc(W, H, body, title, defs = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(title)}" font-family="${FONT}"><title>${esc(title)}</title>${defs ? `<defs>${defs}</defs>` : ''}<rect width="${W}" height="${H}" rx="14" fill="${C.white}"/>${body}</svg>\n`;
}
const T = (x, y, s, o = {}) =>
  `<text x="${r1(x)}" y="${r1(y)}" font-size="${o.size ?? 13}" font-weight="${o.weight ?? 500}" fill="${o.fill ?? C.text}" text-anchor="${o.anchor ?? 'start'}"${o.italic ? ' font-style="italic"' : ''}>${esc(s)}</text>`;
const R = (x, y, w, h, fill, o = {}) =>
  `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(Math.max(0, w))}" height="${r1(Math.max(0, h))}" rx="${o.rx ?? 4}" fill="${fill}"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw ?? 1.5}"` : ''}${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
const L = (x1, y1, x2, y2, o = {}) =>
  `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${o.stroke ?? C.muted}" stroke-width="${o.w ?? 1.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.arrow ? ` marker-end="url(#${o.arrow})"` : ''} stroke-linecap="round"/>`;
const P = (d, o = {}) =>
  `<path d="${d}" fill="${o.fill ?? 'none'}" stroke="${o.stroke ?? C.muted}" stroke-width="${o.w ?? 1.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.arrow ? ` marker-end="url(#${o.arrow})"` : ''} stroke-linecap="round" stroke-linejoin="round"/>`;
const arrowDef = (id, color) =>
  `<marker id="${id}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10Z" fill="${color}"/></marker>`;
const eur = (n, d = 0) => `€${n.toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d })}`;
const pct = (n, d = 0) => `${n > 0 ? '+' : n < 0 ? '−' : ''}${Math.abs(n).toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d })}%`;
const legend = (x, y, items) =>
  items
    .map(([color, label], i) => R(x, y + i * 22 - 11, 14, 14, color, { rx: 3 }) + T(x + 22, y + i * 22, label, { size: 12.5, fill: C.muted }))
    .join('');
/** Box with up to three centred lines of text. */
const box = (x, y, w, h, lines, o = {}) =>
  R(x, y, w, h, o.fill ?? C.pale, { rx: 10, stroke: o.stroke ?? C.light }) +
  lines.map((s, i) => T(x + w / 2, y + h / 2 + (i - (lines.length - 1) / 2) * 18 + 5, s, { anchor: 'middle', size: i === 0 ? 14 : 12.5, weight: i === 0 ? 700 : 500, fill: i === 0 ? (o.titleFill ?? C.text) : C.muted })).join('');

const files = [];
function write(topic, name, svg) {
  const dir = join('content/lessons', topic, 'img');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, name), svg);
  files.push(`${topic}/img/${name}`);
}

// ---- A: a price is an agreement (lesson: why-prices-move) ------------------------------------
{
  const W = 760;
  const H = 340;
  const prices = [42, 41, 40, 39, 38];
  const sellers = { 42: 1, 41: 2 };
  const buyers = { 40: 1, 39: 1, 38: 1 };
  const cw = 86; // chip width (room for longer words such as "Compratore")
  const rowY = (p) => 112 + prices.indexOf(p) * 36;
  const chip = (x, y, label, fill, o = {}) =>
    R(x, y - 13, cw, 26, fill, { rx: 13, stroke: o.stroke, sw: 2 }) + T(x + cw / 2, y + 4.5, label, { anchor: 'middle', size: 11.5, weight: 700, fill: o.text ?? C.white });
  const ladder = (px, trade) => {
    let s = R(px + 100, 92, 62, prices.length * 36 + 4, C.pale, { rx: 10 });
    for (const p of prices) {
      const y = rowY(p);
      if (trade && p === 41) s += R(px + 105, y - 14, 52, 28, C.red, { rx: 8 });
      s += T(px + 131, y + 5, eur(p), { anchor: 'middle', size: 14, weight: 700, fill: trade && p === 41 ? C.white : C.text });
      for (let i = 0; i < (sellers[p] ?? 0); i++) s += chip(px + 170 + i * (cw + 6), y, 'Seller', C.navy);
      for (let i = 0; i < (buyers[p] ?? 0); i++) s += chip(px + 8, y, 'Buyer', C.teal);
    }
    return s;
  };
  let b = T(40, 36, 'A price is where a buyer and a seller agree', { size: 16, weight: 700 });
  // 1: the gap
  const p1 = 24;
  b += T(p1 + 16, 72, '1 · Nobody trades yet', { size: 13, weight: 700, fill: C.navy });
  b += ladder(p1, false);
  b += L(p1 + 8, (rowY(41) + rowY(40)) / 2, p1 + 348, (rowY(41) + rowY(40)) / 2, { stroke: C.slate, w: 1.2, dash: '4 4' });
  b += T(p1 + 16, 300, 'The cheapest seller wants €41,', { size: 12.5, fill: C.muted });
  b += T(p1 + 16, 318, 'the best buyer offers only €40.', { size: 12.5, fill: C.muted });
  // 2: a new buyer accepts €41
  const p2 = 392;
  b += L(380, 64, 380, 322, { stroke: C.grid, w: 1.5 });
  b += T(p2 + 16, 72, '2 · A new buyer accepts €41', { size: 13, weight: 700, fill: C.navy });
  b += ladder(p2, true);
  b += chip(p2 + 8, rowY(41), 'Buyer', C.white, { stroke: C.red, text: C.redText });
  b += T(p2 + 16, 300, 'Trade at €41:', { size: 14, weight: 700, fill: C.redText });
  b += T(p2 + 16, 318, 'this is now the share price on screen.', { size: 12.5, fill: C.muted });
  write('A', 'price-is-an-agreement.svg', doc(W, H, b, 'Order ladder: sellers want at least €42, €41 and €41; buyers offer at most €40, €39 and €38, so nobody trades. A new buyer accepts €41, a trade happens at €41 and that becomes the new share price'));
}

// ---- A: who takes part (lesson: who-takes-part) ------------------------------------------------
{
  const W = 760;
  const H = 400;
  const defs = arrowDef('wr', C.red);
  const c = [24, 290, 516];
  const cw = [220, 180, 220];
  const r = [60, 164, 268];
  const bh = 76;
  const cell = (ci, ri, lines, o = {}) => box(c[ci], r[ri], cw[ci], bh, lines, { fill: C.white, ...o });
  let b = T(40, 36, 'Who takes part in the stock market', { size: 16, weight: 700 });
  b += cell(0, 0, ['Institutional investors', 'funds, pension funds,', 'insurers, banks']);
  b += cell(1, 0, ['Market makers', 'always quote a buying', 'and a selling price']);
  b += cell(2, 0, ['Companies', 'issue new shares,', 'buy back their own']);
  b += cell(0, 1, ['Brokers', 'pass your orders on', 'and hold your shares']);
  b += R(c[1], r[1], cw[1], bh, C.navy, { rx: 10 });
  b += T(380, r[1] + 33, 'Stock exchange', { anchor: 'middle', size: 14, weight: 700, fill: C.white });
  b += T(380, r[1] + 52, 'matches buyers and sellers', { anchor: 'middle', size: 12, fill: C.light });
  b += cell(2, 1, ['Governments', 'own stakes (ÖBAG)', 'and make the rules']);
  b += cell(0, 2, ['Retail investors', 'people like you,', 'usually small amounts'], { stroke: C.red, titleFill: C.redText });
  b += R(c[2], r[2], cw[2], bh, C.white, { rx: 10, stroke: C.slate, dash: '5 4' });
  b += T(626, r[2] + 25, 'Regulators', { anchor: 'middle', size: 14, weight: 700 }) + T(626, r[2] + 43, 'supervise the market', { anchor: 'middle', size: 12.5, fill: C.muted }) + T(626, r[2] + 61, '(FMA in Austria)', { anchor: 'middle', size: 12.5, fill: C.muted });
  const link = { stroke: C.light, w: 2.5 };
  b += L(c[0] + cw[0] - 10, r[0] + bh, c[1] + 12, r[1], link) + L(380, r[0] + bh, 380, r[1], link) + L(c[2] + 10, r[0] + bh, c[1] + cw[1] - 12, r[1], link);
  b += L(c[2], r[1] + bh / 2, c[1] + cw[1], r[1] + bh / 2, link);
  b += L(c[2] + 10, r[2], c[1] + cw[1] - 12, r[1] + bh, { stroke: C.slate, w: 1.5, dash: '5 4' });
  // your path: retail investor -> broker -> exchange
  b += L(134, r[2] - 2, 134, r[1] + bh + 6, { stroke: C.red, w: 2.5, arrow: 'wr' });
  b += T(146, r[2] - 9, 'your order', { size: 12, weight: 700, fill: C.redText });
  b += L(c[0] + cw[0] + 2, r[1] + bh / 2, c[1] - 6, r[1] + bh / 2, { stroke: C.red, w: 2.5, arrow: 'wr' });
  b += T(40, 380, 'Many people also own shares indirectly, through pension funds and ETFs.', { size: 12.5, fill: C.muted });
  write('A', 'who-takes-part.svg', doc(W, H, b, 'Who takes part: institutional investors, market makers, companies, brokers and governments around the stock exchange, with regulators such as the FMA supervising; retail investors like you reach the exchange through a broker', defs));
}

// ---- A: lend or own (lesson: equity-vs-debt) ----------------------------------------------------
{
  const W = 760;
  const H = 384;
  const cx = [212, 480];
  const cwid = 256;
  const rows = [124, 192, 260];
  let b = T(40, 36, 'Two ways to put €10,000 into the same company', { size: 16, weight: 700 });
  const head = (x, t1, t2) => R(x, 56, cwid, 54, C.pale, { rx: 10 }) + T(x + 14, 78, t1, { size: 14, weight: 700 }) + T(x + 14, 97, t2, { size: 12, fill: C.muted });
  b += head(cx[0], 'Lena lends €10,000', 'a bond paying 5% a year for 5 years');
  b += head(cx[1], 'Max buys shares for €10,000', 'an owner: nothing is promised');
  const labels = [['The company', 'does very well'], ['A few bad years,', 'but it survives'], ['The company', 'goes bankrupt']];
  const cells = [
    [['€2,500 interest', 'plus her €10,000 back'], ['His shares might be worth', 'double, or more']],
    [['Still €2,500 interest', 'plus her €10,000 back'], ['His shares may be worth', 'less than he paid']],
    [['Paid before Max:', 'may get some or all back'], ['Paid last:', 'often nothing is left']],
  ];
  rows.forEach((y, i) => {
    b += T(24, y + 25, labels[i][0], { size: 13, weight: 700 }) + T(24, y + 43, labels[i][1], { size: 13, weight: 700 });
    cells[i].forEach(([t1, t2], j) => {
      const red = i === 2 && j === 0;
      b += R(cx[j], y, cwid, 58, C.white, { rx: 10, stroke: red ? C.red : C.light, sw: red ? 2 : 1.5 });
      b += T(cx[j] + 14, y + 25, t1, { size: 13.5, weight: 700, fill: red ? C.redText : C.text }) + T(cx[j] + 14, y + 44, t2, { size: 12.5, fill: C.muted });
    });
  });
  b += T(24, 352, 'Lenders get a limited return but more safety; owners take more risk, with no upper limit.', { size: 12.5, fill: C.muted });
  write('A', 'lend-or-own.svg', doc(W, H, b, 'Lena lends €10,000 through a bond at 5% a year for 5 years; Max buys shares for €10,000. If the company does well, Lena gets €2,500 interest plus her money back while Max\'s shares might double; after a few bad years Lena is still paid while Max\'s shares may be worth less; in a bankruptcy Lena is paid before Max, who often gets nothing'));
}

// ---- B: share capital and the first shares (lesson: share-capital-and-first-shares) -------------
{
  const W = 760;
  const H = 340;
  const defs = arrowDef('sc', C.teal);
  let b = T(40, 36, 'Two founders, €100,000 of share capital', { size: 16, weight: 700 });
  b += box(24, 62, 170, 56, ['Founder 1', 'pays in €50,000'], { fill: C.white });
  b += box(24, 140, 170, 56, ['Founder 2', 'pays in €50,000'], { fill: C.white });
  b += L(198, 92, 236, 116, { stroke: C.teal, w: 2, arrow: 'sc' }) + L(198, 166, 236, 144, { stroke: C.teal, w: 2, arrow: 'sc' });
  b += box(240, 90, 200, 78, ['Share capital', '€100,000, divided into', '100,000 shares'], { fill: C.pale, stroke: C.navy });
  b += L(444, 129, 480, 129, { stroke: C.teal, w: 2, arrow: 'sc' });
  b += R(486, 99, 123, 60, C.teal, { rx: 8 }) + R(612, 99, 124, 60, C.light, { rx: 8 });
  b += T(547, 124, 'Founder 1', { anchor: 'middle', size: 12.5, weight: 700, fill: C.white }) + T(547, 143, '50,000 shares', { anchor: 'middle', size: 12.5, fill: C.white });
  b += T(674, 124, 'Founder 2', { anchor: 'middle', size: 12.5, weight: 700 }) + T(674, 143, '50,000 shares', { anchor: 'middle', size: 12.5, fill: C.text });
  b += R(536, 170, 150, 30, C.red, { rx: 15 }) + T(611, 190, 'each owns 50%', { anchor: 'middle', size: 13, weight: 700, fill: C.white });
  b += L(24, 222, 736, 222, { stroke: C.grid, w: 1.5 });
  b += T(24, 248, 'The number of shares is a choice; each owner\'s fraction is what matters', { size: 13, weight: 700 });
  [['10,000 shares', '5,000 each'], ['100,000 shares', '50,000 each'], ['1,000,000 shares', '500,000 each']].forEach(([n, each], i) => {
    const y = 272 + i * 22;
    b += T(24, y + 4, n, { size: 12.5, weight: 600 }) + T(170, y + 4, each, { size: 12.5, fill: C.muted });
    b += R(330, y - 8, 99, 14, C.teal, { rx: 3 }) + R(431, y - 8, 99, 14, C.light, { rx: 3 });
    b += T(546, y + 4, '50% each', { size: 12.5, weight: 600, fill: C.muted });
  });
  write('B', 'share-capital-first-shares.svg', doc(W, H, b, 'Two founders each pay in €50,000, giving €100,000 of share capital divided into 100,000 shares; each founder receives 50,000 shares and owns 50%. With 10,000 or 1,000,000 shares, each would still own 50%', defs));
}

// ---- C: share classes and voting (lesson: share-classes-and-voting) ------------------------
{
  const W = 720;
  const H = 280;
  const x0 = 40;
  const bw = 640;
  const founderVotes = 100 / 190; // 10 m Class B × 10 votes vs 90 m Class A × 1 vote
  const rows = [
    ['Share of the economic value (dividends)', 0.1],
    ['Share of the votes', founderVotes],
  ];
  let b = T(x0, 38, 'One company, two very different shares of control', { size: 16, weight: 700 });
  rows.forEach(([label, f], i) => {
    const y = 74 + i * 78;
    b += T(x0, y, label, { weight: 600, fill: C.muted });
    b += R(x0, y + 10, bw * f, 40, C.navy, { rx: 6 }) + R(x0 + bw * f, y + 10, bw * (1 - f), 40, C.light, { rx: 6 });
    b += T(x0 + Math.max(bw * f, 46) - 10, y + 36, `${Math.round(f * 100)}%`, { anchor: 'end', weight: 700, fill: C.white });
    b += T(x0 + bw - 12, y + 36, `${Math.round((1 - f) * 100)}%`, { anchor: 'end', weight: 700, fill: C.navy });
  });
  b += legend(x0, 236, [[C.navy, 'Founder: 10 million Class B shares with 10 votes each']]);
  b += legend(x0 + 360, 236, [[C.light, 'Public: 90 million Class A shares, 1 vote each']]);
  write('C', 'dual-class-votes.svg', doc(W, H, b, 'Dual-class example: the founder holds 10% of the economic value but about 53% of the votes (100 of 190 million votes)'));
}

// ---- E: a trading day in Vienna, with the NYSE (lesson: regular-trading-hours) -----------------
{
  const W = 760;
  const H = 300;
  const x0 = 60;
  const x1 = 730;
  const start = 8 * 60;
  const end = 22 * 60;
  const X = (h, m = 0) => x0 + ((h * 60 + m - start) / (end - start)) * (x1 - x0);
  const seg = (y, a, b, fill) => R(X(...a), y, Math.max(4, X(...b) - X(...a)), 30, fill, { rx: 3 });
  let b = T(x0, 36, 'A normal trading day, in Vienna time', { size: 16, weight: 700 });
  for (let h = 8; h <= 22; h += 2) b += L(X(h), 58, X(h), 212, { stroke: C.grid, w: 1 }) + T(X(h), 230, `${String(h).padStart(2, '0')}:00`, { anchor: 'middle', size: 12, fill: C.muted });
  // overlap
  b += R(X(15, 30), 60, X(17, 30) - X(15, 30), 150, 'rgba(106,85,160,0.10)', { rx: 6, stroke: C.teal, dash: '4 4', sw: 1.2 });
  b += T((X(15, 30) + X(17, 30)) / 2, 74, 'Both open', { anchor: 'middle', size: 12, weight: 700, fill: C.teal });
  // Vienna
  const yV = 96;
  b += T(x0 - 6, yV - 8, 'Vienna Stock Exchange (ATX shares)', { size: 12.5, weight: 600, fill: C.muted });
  b += seg(yV, [8, 0], [8, 55], C.light) + seg(yV, [8, 55], [9, 0], C.amber) + seg(yV, [9, 0], [12, 0], C.teal) + seg(yV, [12, 0], [12, 3], C.amber);
  b += seg(yV, [12, 3], [17, 30], C.teal) + seg(yV, [17, 30], [17, 35], C.amber) + seg(yV, [17, 35], [17, 45], C.slate) + seg(yV, [17, 45], [17, 50], C.light);
  b += T(X(10, 30), yV + 20, '09:00–17:30', { anchor: 'middle', size: 12, weight: 700, fill: C.white });
  // NYSE
  const yN = 166;
  b += T(x0 - 6, yN - 8, 'New York Stock Exchange core session (normally)', { size: 12.5, weight: 600, fill: C.muted });
  b += seg(yN, [15, 30], [22, 0], C.navy);
  b += T(X(18, 45), yN + 20, '15:30–22:00', { anchor: 'middle', size: 12, weight: 700, fill: C.white });
  b += legend(x0, 264, [[C.teal, 'Continuous trading']]) + legend(x0 + 170, 264, [[C.amber, 'Auctions (open, midday, close)']]);
  b += legend(x0 + 400, 264, [[C.slate, 'Trade at close']]) + legend(x0 + 540, 264, [[C.light, 'Pre- and post-trading']]);
  write('E', 'trading-day-vienna.svg', doc(W, H, b, 'Timeline of a normal trading day in Vienna time: Vienna opening auction 08:55, continuous trading 09:00 to 17:30 with a short midday auction, closing auction 17:30 to 17:35, trade at close to 17:45; the NYSE core session normally runs 15:30 to 22:00 Vienna time, so both are open from 15:30 to 17:30'));
}

// ---- F: what a broker does (lesson: what-a-broker-does) -----------------------------------------
{
  const W = 760;
  const H = 330;
  const defs = arrowDef('bk', C.teal);
  let b = T(40, 36, 'What happens when you buy 20 shares through a broker', { size: 16, weight: 700 });
  const steps = [
    ['1 · You', 'place an order:', 'buy 20 shares'],
    ['2 · Your broker', 'checks the order', 'and passes it on'],
    ['3 · The exchange', 'matches it', 'with a seller'],
    ['4 · Your Depot', 'the 20 shares', 'are booked in'],
  ];
  steps.forEach((lines, i) => {
    const x = 24 + i * 186;
    b += box(x, 60, 152, 80, lines, { fill: i === 2 ? C.pale : C.white, stroke: i === 2 ? C.navy : C.light });
    if (i < 3) b += L(x + 156, 100, x + 182, 100, { stroke: C.teal, w: 2, arrow: 'bk' });
  });
  b += T(24, 176, 'Your broker also', { size: 13, weight: 700, fill: C.muted });
  b += box(24, 188, 348, 62, ['Keeps a cash account', 'pays for purchases, receives sales and dividends'], { fill: C.white });
  b += box(388, 188, 348, 62, ['Sends reports', 'confirmations, statements and tax documents'], { fill: C.white });
  b += R(24, 268, 712, 44, C.white, { rx: 10, stroke: C.red, sw: 2 });
  b += T(380, 296, 'The shares in your Depot belong to you, not to the broker.', { anchor: 'middle', size: 14, weight: 700, fill: C.redText });
  write('F', 'what-a-broker-does.svg', doc(W, H, b, 'You place an order to buy 20 shares, your broker checks it and passes it on, the exchange matches it with a seller and the shares are booked into your Depot; the broker also keeps a cash account and sends reports. The shares in your Depot belong to you, not to the broker', defs));
}

// ---- G: total return = price change + income (lesson: total-return) ------------------------------
{
  const W = 760;
  const H = 300;
  const x0 = 220;
  const unit = 44; // px per euro of gain
  const bar = (y, parts) => {
    let x = x0;
    let s = '';
    for (const [eurs, fill, label, textFill] of parts) {
      s += R(x, y, eurs * unit - 3, 40, fill, { rx: 6 });
      s += T(x + (eurs * unit - 3) / 2, y + 25, label, { anchor: 'middle', size: 12.5, weight: 700, fill: textFill ?? C.white });
      x += eurs * unit;
    }
    return s;
  };
  let b = T(40, 36, 'You buy at €80. A year later: €86, plus a €2 dividend', { size: 16, weight: 700 });
  b += L(x0 - 2, 62, x0 - 2, 214, { stroke: C.navy, w: 1.5 });
  b += T(x0 - 14, 94, 'Price alone', { anchor: 'end', weight: 700 }) + T(x0 - 14, 112, 'what the chart shows', { anchor: 'end', size: 12, fill: C.muted });
  b += bar(78, [[6, C.teal, '+€6 price']]);
  b += T(x0 + 6 * unit + 12, 103, '€6 ÷ €80 = 7.5%', { weight: 700, fill: C.text });
  b += T(x0 - 14, 170, 'Total return', { anchor: 'end', weight: 700 }) + T(x0 - 14, 188, 'what you really earned', { anchor: 'end', size: 12, fill: C.muted });
  b += bar(154, [[6, C.teal, '+€6 price'], [2, C.red, '+€2']]);
  b += T(x0 + 8 * unit + 12, 179, '€8 ÷ €80 = 10%', { size: 15, weight: 700, fill: C.redText });
  b += T(x0 + 7 * unit, 214, 'dividend', { anchor: 'middle', size: 12, weight: 700, fill: C.redText });
  b += R(40, 238, 680, 40, C.pale, { rx: 10 });
  b += T(56, 263, 'Total return = (end value − start value + income) ÷ start value', { size: 13, weight: 600 });
  write('G', 'total-return-price-plus-dividend.svg', doc(W, H, b, 'Two bars: looking at the price alone, the share gained €6 on €80, or 7.5%; adding the €2 dividend, the total return is €8 on €80, or 10%'));
}

// ---- G: dividend yield and payout ratio (lesson: dividend-yield-and-payout-ratio) ---------------
{
  const W = 760;
  const H = 330;
  const waffle = (x, y, filled) => {
    let s = '';
    for (let i = 0; i < 100; i++) s += R(x + (i % 10) * 11, y + Math.floor(i / 10) * 11, 9, 9, i < filled ? C.teal : C.pale, { rx: 1.5 });
    return s;
  };
  let b = T(40, 36, 'Two numbers about dividends', { size: 16, weight: 700 });
  // yield
  b += T(24, 70, 'Dividend yield', { size: 14, weight: 700 }) + T(24, 89, 'annual dividend ÷ share price', { size: 12.5, fill: C.muted });
  b += waffle(40, 106, 3) + waffle(204, 106, 4);
  b += T(40, 240, 'Price €200', { size: 13, weight: 700 }) + T(40, 258, '€6 ÷ €200 = 3%', { size: 13, weight: 600, fill: C.muted });
  b += T(204, 240, 'Price falls to €150', { size: 13, weight: 700 }) + T(204, 258, '€6 ÷ €150 = 4%', { size: 13, weight: 700, fill: C.redText });
  b += T(24, 292, 'Same €6 dividend: the yield rose', { size: 12.5, fill: C.muted }) + T(24, 310, 'only because the price fell.', { size: 12.5, fill: C.muted });
  b += L(372, 60, 372, 316, { stroke: C.grid, w: 1.5 });
  // payout ratio
  const x0 = 396;
  const bw = 340;
  b += T(x0, 70, 'Payout ratio', { size: 14, weight: 700 }) + T(x0, 89, 'dividend ÷ profit', { size: 12.5, fill: C.muted });
  b += T(x0, 124, 'Profit per share: €4.00', { size: 12.5, weight: 600, fill: C.muted });
  b += R(x0, 134, bw * 0.4 - 2, 48, C.teal, { rx: 6 }) + R(x0 + bw * 0.4 + 1, 134, bw * 0.6 - 1, 48, C.light, { rx: 6 });
  b += T(x0 + bw * 0.2, 163, '€1.60 paid out', { anchor: 'middle', size: 12.5, weight: 700, fill: C.white });
  b += T(x0 + bw * 0.7, 163, '€2.40 stays in', { anchor: 'middle', size: 12.5, weight: 700, fill: C.text });
  b += T(x0 + bw * 0.2, 202, '40%', { anchor: 'middle', size: 13, weight: 700 }) + T(x0 + bw * 0.7, 202, '60%', { anchor: 'middle', size: 13, weight: 700 });
  b += T(x0, 240, 'Payout ratio = €1.60 ÷ €4.00 = 40%', { size: 13, weight: 700 });
  b += T(x0, 258, 'The other 60% stays in the company.', { size: 13, weight: 600, fill: C.muted });
  b += T(x0, 292, 'Above 100%, a company pays out more', { size: 12.5, fill: C.muted }) + T(x0, 310, 'than it earns: not possible for ever.', { size: 12.5, fill: C.muted });
  write('G', 'dividend-yield-payout.svg', doc(W, H, b, 'Dividend yield: a €6 dividend on a €200 share is 3%, and 4% if the price falls to €150, although the dividend is the same. Payout ratio: of €4.00 profit per share, €1.60 is paid out (40%) and €2.40 stays in the company (60%)'));
}

// ---- G: capital gains in euros and percent (lesson: capital-gains-and-losses) -------------------
{
  const W = 760;
  const H = 320;
  let b = T(40, 36, 'Gains and losses: in euros and in percent', { size: 16, weight: 700 });
  // euros
  b += T(24, 70, 'In euros', { size: 14, weight: 700 }) + T(24, 89, '50 shares bought at €80, sold at €100', { size: 12.5, fill: C.muted });
  const row = (y, l, v, o = {}) => T(24, y, l, { size: 13, weight: o.bold ? 700 : 500 }) + T(350, y, v, { anchor: 'end', size: o.bold ? 15 : 13, weight: 700 });
  b += R(24, 106, 334, 128, C.pale, { rx: 10 });
  b += row(136, 'Price gain: 50 × €20', '€1,000') + row(166, 'Fees', '−€4');
  b += L(40, 184, 342, 184, { stroke: C.navy, w: 1.2 });
  b += row(214, 'Gain before tax', '€996', { bold: true });
  b += T(24, 266, 'A gain is only on paper (unrealised)', { size: 12.5, fill: C.muted }) + T(24, 284, 'until you sell; then it counts for tax.', { size: 12.5, fill: C.muted });
  b += L(372, 60, 372, 300, { stroke: C.grid, w: 1.5 });
  // percent
  b += T(396, 70, 'In percent', { size: 14, weight: 700 }) + T(396, 89, 'the same €20, measured from a different start', { size: 12.5, fill: C.muted });
  const pts = [[440, 136, '€80'], [566, 232, '€60'], [692, 136, '€80']];
  b += L(420, 136, 712, 136, { stroke: C.grid, w: 1, dash: '3 4' });
  b += P(`M${pts.map(([x, y]) => `${x} ${y}`).join(' L')}`, { stroke: C.navy, w: 2.5 });
  pts.forEach(([x, y, l], i) => (b += `<circle cx="${x}" cy="${y}" r="6" fill="${C.white}" stroke="${C.navy}" stroke-width="2.5"/>` + T(x, i === 1 ? y + 26 : y - 14, l, { anchor: 'middle', size: 13, weight: 700 })));
  b += T(496, 192, '−€20 = −25%', { anchor: 'end', size: 13, weight: 700 });
  b += T(636, 192, '+€20 = +33%', { size: 13, weight: 700, fill: C.redText });
  b += T(396, 290, 'Back to €80 needs +33%, not +25%.', { size: 12.5, fill: C.muted });
  write('G', 'capital-gains-euros-percent.svg', doc(W, H, b, '50 shares bought at €80 and sold at €100: a price gain of €1,000, minus €4 fees, is €996 before tax. In percent, a fall from €80 to €60 is −25%, but getting back from €60 to €80 needs +33%'));
}

// ---- H: how an ETF works (lesson: how-etfs-work) -----------------------------------------------
{
  const W = 760;
  const H = 360;
  const defs = arrowDef('ha', C.slate) + arrowDef('ht', C.teal);
  let b = T(40, 36, 'Two markets for one ETF', { size: 16, weight: 700 });
  // zone labels
  b += R(24, 54, 712, 120, 'rgba(106,85,160,0.06)', { rx: 12 });
  b += T(40, 76, '1 · On the exchange, all day: investors trade existing units with each other', { size: 12.5, weight: 600, fill: C.teal });
  b += R(24, 190, 712, 150, 'rgba(11,19,43,0.05)', { rx: 12 });
  b += T(40, 212, '2 · With the fund, in large blocks: units are created and redeemed', { size: 12.5, weight: 600, fill: C.navy });
  b += box(48, 92, 170, 64, ['You and other', 'investors'], { fill: C.white });
  b += box(296, 92, 170, 64, ['Stock exchange', 'ETF units change hands'], { fill: C.white });
  b += box(544, 92, 170, 64, ['Authorised', 'participant'], { fill: C.white });
  b += L(222, 116, 290, 116, { stroke: C.teal, w: 2, arrow: 'ht' }) + L(290, 132, 222, 132, { stroke: C.teal, w: 2, arrow: 'ht' });
  b += T(256, 108, 'buy', { anchor: 'middle', size: 11.5, fill: C.muted }) + T(256, 148, 'sell', { anchor: 'middle', size: 11.5, fill: C.muted });
  b += L(470, 116, 538, 116, { stroke: C.teal, w: 2, arrow: 'ht' }) + L(538, 132, 470, 132, { stroke: C.teal, w: 2, arrow: 'ht' });
  b += box(544, 236, 170, 84, ['ETF (the fund)', 'holds a basket of', 'shares or bonds'], { fill: C.white, stroke: C.navy });
  b += L(600, 160, 600, 230, { stroke: C.slate, w: 2, arrow: 'ha' }) + L(660, 230, 660, 160, { stroke: C.slate, w: 2, arrow: 'ha' });
  b += T(530, 254, 'Creation ↓', { anchor: 'end', size: 12.5, weight: 700, fill: C.slate }) + T(530, 270, 'basket in, new units out', { anchor: 'end', size: 12, fill: C.muted });
  b += T(530, 294, 'Redemption ↑', { anchor: 'end', size: 12.5, weight: 700, fill: C.slate }) + T(530, 310, 'units in, basket out', { anchor: 'end', size: 12, fill: C.muted });
  b += T(40, 252, 'Arbitrage by authorised', { size: 12, fill: C.muted }) + T(40, 270, 'participants keeps the ETF', { size: 12, fill: C.muted }) + T(40, 288, 'price close to its value (NAV)', { size: 12, fill: C.muted });
  write('H', 'how-an-etf-works.svg', doc(W, H, b, 'How an ETF works: investors buy and sell existing ETF units on the exchange all day; authorised participants create new units by delivering a basket of securities to the fund, or redeem units for the basket, which keeps the price close to the fund\'s value', defs));
}

// ---- H: three ways to weight an index (lesson: what-is-an-index) --------------------------------
{
  const W = 760;
  const H = 310;
  const x0 = 214;
  const bw = 300;
  const rows = [
    ['Market-cap weighted', 'bigger companies count more', 0.9, '+1%'],
    ['Price weighted', 'expensive shares count more', 20 / 220, 'about +9%'],
    ['Equal weighted', 'every member counts the same', 0.5, '+5%'],
  ];
  let b = T(40, 36, 'Two companies, three ways to weight an index', { size: 16, weight: 700 });
  b += T(548, 72, 'If Small AG rises 10%,', { size: 12.5, weight: 600, fill: C.muted }) + T(548, 89, 'the index rises', { size: 12.5, weight: 600, fill: C.muted });
  rows.forEach(([label, sub, big, result], i) => {
    const y = 104 + i * 56;
    b += T(24, y + 16, label, { size: 13.5, weight: 700 }) + T(24, y + 34, sub, { size: 12, fill: C.muted });
    b += R(x0, y, bw * big - 1.5, 40, C.teal, { rx: 5 }) + R(x0 + bw * big + 1.5, y, bw * (1 - big) - 1.5, 40, C.light, { rx: 5 });
    const fs = (f) => (bw * f < 44 ? 11 : 12.5);
    b += T(x0 + (bw * big) / 2, y + 25, `${Math.round(big * 100)}%`, { anchor: 'middle', size: fs(big), weight: 700, fill: C.white });
    b += T(x0 + bw * big + (bw * (1 - big)) / 2, y + 25, `${Math.round((1 - big) * 100)}%`, { anchor: 'middle', size: fs(1 - big), weight: 700, fill: C.text });
    b += T(548, y + 26, result, { size: i === 1 ? 15 : 14, weight: 700, fill: i === 1 ? C.redText : C.text });
  });
  b += legend(24, 288, [[C.teal, 'Big AG: €20 a share, market value €180m']]) + legend(372, 288, [[C.light, 'Small AG: €200 a share, market value €20m']]);
  write('H', 'index-weighting-three-ways.svg', doc(W, H, b, 'Big AG (market value €180m, share price €20) and Small AG (€20m, share price €200): market-cap weighted 90% and 10%, price weighted about 9% and 91%, equal weighted 50% each. If Small AG rises 10%, the index rises 1%, about 9% or 5%'));
}

// ---- I: Alpenrad AG balance sheet (lesson: balance-sheet) -------------------------------------
{
  const W = 780;
  const H = 420;
  const top = 70;
  const k = 0.62; // px per € million (500 → 310 px)
  const colW = 230;
  const xa = 140;
  const xl = 430;
  const stack = (x, items) => {
    let y = top;
    let s = '';
    for (const [label, v, fill, ink] of items) {
      const h = v * k;
      s += R(x, y, colW, h - 2, fill, { rx: 4 });
      if (h >= 22) s += T(x + 10, y + h / 2 + 4, label, { size: 12.5, weight: 600, fill: ink }) + T(x + colW - 10, y + h / 2 + 4, String(v), { size: 12.5, weight: 700, fill: ink, anchor: 'end' });
      y += h;
    }
    return s;
  };
  let b = T(40, 36, 'Alpenrad AG balance sheet, 31 December 2025 (€ millions)', { size: 16, weight: 700 });
  b += T(xa + colW / 2, top - 10, 'What it owns: assets 500', { anchor: 'middle', weight: 700, fill: C.muted });
  b += T(xl + colW / 2, top - 10, 'Who financed it: 300 + 200', { anchor: 'middle', weight: 700, fill: C.muted });
  b += stack(xa, [
    ['Cash', 40, '#ECE5F4', C.text],
    ['Receivables', 60, '#D8CCE7', C.text],
    ['Inventory', 100, '#B29FCF', C.text],
    ['Property, plant, equipment', 220, C.slate, C.white],
    ['Intangible assets', 80, '#26355A', C.white],
  ]);
  b += stack(xl, [
    ['Current liabilities', 120, '#F3D9D7', C.text],
    ['Long-term loans and bonds', 130, '#E3AFAB', C.text],
    ['Provisions and other', 50, '#D58C86', C.text],
    ["Shareholders' equity", 200, C.navy, C.white],
  ]);
  const brace = (x, y1, y2, label, side) => {
    const dx = side === 'left' ? -10 : 10;
    return P(`M${x} ${y1 + 2} h${dx} V${y2 - 2} h${-dx}`, { stroke: C.muted, w: 1.3 }) + T(x + dx * 1.6, (y1 + y2) / 2 + 4, label, { size: 12, weight: 600, fill: C.muted, anchor: side === 'left' ? 'end' : 'start' });
  };
  b += brace(xa - 4, top, top + 200 * k, 'Current 200', 'left') + brace(xa - 4, top + 200 * k, top + 500 * k, 'Non-current 300', 'left');
  b += brace(xl + colW + 4, top, top + 300 * k, 'Liabilities 300', 'right') + brace(xl + colW + 4, top + 300 * k, top + 500 * k, 'Equity 200', 'right');
  b += T(W / 2, top + 500 * k + 34, 'Assets 500 = liabilities 300 + equity 200. It always balances.', { anchor: 'middle', weight: 700 });
  write('I', 'balance-sheet-alpenrad.svg', doc(W, H, b, 'Alpenrad AG balance sheet in € millions: assets of 500 (cash 40, receivables 60, inventory 100, property plant and equipment 220, intangibles 80) equal liabilities of 300 (current 120, long-term loans and bonds 130, provisions 50) plus shareholders\' equity of 200'));
}

// ---- K: losses need bigger gains (lesson: bull-and-bear-markets) -------------------------------
{
  const rows = [
    [10, 11.1],
    [20, 25],
    [33, 50],
    [50, 100],
    [80, 400],
  ];
  const W = 760;
  const H = 70 + rows.length * 46 + 40;
  const axis = 250;
  const k = 1.1; // px per percentage point, same scale both sides
  let b = T(40, 36, 'A loss needs a bigger gain to break even', { size: 16, weight: 700 });
  b += T(axis - 10, 62, 'Loss', { anchor: 'end', weight: 700, fill: C.down }) + T(axis + 10, 62, 'Gain needed to get back', { weight: 700, fill: C.up });
  rows.forEach(([loss, gain], i) => {
    const y = 76 + i * 46;
    b += R(axis - loss * k, y, loss * k, 30, C.down, { rx: 4 });
    b += T(axis - loss * k - 8, y + 20, pct(-loss), { anchor: 'end', weight: 700, fill: C.down });
    b += R(axis, y, gain * k, 30, C.up, { rx: 4 });
    b += T(axis + gain * k + 8, y + 20, pct(gain, gain % 1 ? 1 : 0), { weight: 700, fill: C.up });
  });
  b += L(axis, 70, axis, 76 + rows.length * 46 - 10, { stroke: C.text, w: 1.5 });
  b += T(40, H - 18, 'Both sides use the same scale.', { size: 12, fill: C.muted });
  write('K', 'loss-gain-asymmetry.svg', doc(W, H, b, 'Bar chart on one scale: a 10% loss needs an 11.1% gain to break even, 20% needs 25%, 33% needs 50%, 50% needs 100% and 80% needs 400%'));
}

// ---- L: rates hit distant cash flows harder (lesson: interest-rates-and-stock-prices) ---------
{
  const W = 720;
  const H = 330;
  const base = 260;
  const k = 1.7; // px per €
  const groups = [
    ['Company A: €100 in 1 year', 96.15, 94.34, '−2%'],
    ['Company B: €100 in 20 years', 45.64, 31.18, '−32%'],
  ];
  let b = T(40, 36, 'What €100 of future cash is worth today', { size: 16, weight: 700 });
  b += legend(430, 34, [[C.slate, 'at a 4% discount rate'], [C.navy, 'at a 6% discount rate']]);
  for (const v of [0, 50, 100]) b += L(70, base - v * k, 680, base - v * k, { stroke: C.grid, w: 1 }) + T(62, base - v * k + 4, eur(v), { anchor: 'end', size: 12, fill: C.muted });
  groups.forEach(([label, a, c, drop], i) => {
    const x = 130 + i * 290;
    b += R(x, base - a * k, 80, a * k, C.slate, { rx: 4 }) + T(x + 40, base - a * k - 8, eur(a, 2), { anchor: 'middle', weight: 700 });
    b += R(x + 92, base - c * k, 80, c * k, C.navy, { rx: 4 }) + T(x + 132, base - c * k - 8, eur(c, 2), { anchor: 'middle', weight: 700 });
    b += T(x + 86, base + 24, label, { anchor: 'middle', weight: 600, fill: C.muted });
    b += T(x + 86, base + 46, `Higher rate: ${drop}`, { anchor: 'middle', weight: 700, fill: C.down });
  });
  write('L', 'discounting-near-far.svg', doc(W, H, b, 'Present value of €100: paid in 1 year it is worth €96.15 at 4% and €94.34 at 6% (about −2%); paid in 20 years it is worth €45.64 at 4% and €31.18 at 6% (about −32%)'));
}

// ---- M: share/bond mixes, 1928–2025 (lesson: asset-allocation) -------------------------------
{
  const mixes = [
    ['100/0', 10.0, -43.8],
    ['80/20', 9.3, -35.6],
    ['60/40', 8.3, -27.3],
    ['40/60', 7.2, -19.1],
    ['20/80', 6.0, -17.9],
    ['0/100', 4.5, -17.8],
  ];
  const W = 740;
  const H = 400;
  const zero = 150;
  const k = 4.2; // px per percentage point, both directions
  let b = T(40, 36, 'Shares / bonds mixes, US data 1928–2025', { size: 16, weight: 700 });
  b += legend(430, 34, [[C.up, 'Average yearly return (compound)'], [C.down, 'Worst calendar year']]);
  b += L(60, zero, 700, zero, { stroke: C.text, w: 1.5 });
  mixes.forEach(([label, avg, worst], i) => {
    const x = 92 + i * 104;
    b += R(x, zero - avg * k, 56, avg * k, C.up, { rx: 4 }) + T(x + 28, zero - avg * k - 8, `${avg.toFixed(1)}%`, { anchor: 'middle', weight: 700, fill: C.up });
    b += R(x, zero, 56, -worst * k, C.down, { rx: 4 }) + T(x + 28, zero - worst * k + 18, pct(worst, 1), { anchor: 'middle', weight: 700, fill: C.down });
    b += T(x + 28, H - 30, label, { anchor: 'middle', weight: 700 });
  });
  b += T(40, H - 30, 'Mix:', { weight: 600, fill: C.muted });
  write('M', 'mixes-return-vs-worst-year.svg', doc(W, H, b, 'For share and bond mixes from 100/0 to 0/100 in US data 1928–2025: average yearly returns of 10.0%, 9.3%, 8.3%, 7.2%, 6.0% and 4.5%, and worst calendar years of −43.8%, −35.6%, −27.3%, −19.1%, −17.9% and −17.8%'));
}

// ---- M: one failure, two portfolios (lesson: diversification) --------------------------------
{
  const W = 760;
  const H = 440;
  const cols = 25;
  const rows = 20; // 500 companies
  const cs = 9;
  const gap = 2;
  const gw = cols * (cs + gap) - gap; // 273
  const gh = rows * (cs + gap) - gap; // 218
  const ax = 70;
  const bx = 417;
  const gy = 116;
  const failed = (x, y, w, h) => R(x, y, w, h, C.white, { rx: 3, stroke: C.slate, sw: 1.2, dash: '3 3' });
  let b = T(40, 36, 'The same €20,000, and one company goes bankrupt', { size: 16, weight: 700 });
  // A: 5 strips of equal size
  b += T(ax, 76, 'Portfolio A: 5 shares', { weight: 700 }) + T(ax, 95, '€4,000 in each company', { size: 12.5, fill: C.muted });
  const sw = (gw - 4 * 4) / 5;
  for (let i = 0; i < 5; i++) b += i === 2 ? failed(ax + i * (sw + 4), gy, sw, gh) : R(ax + i * (sw + 4), gy, sw, gh, C.teal, { rx: 4 });
  b += T(ax + 2 * (sw + 4) + sw / 2, gy + gh / 2 + 6, '✕', { anchor: 'middle', size: 18, weight: 700, fill: C.slate });
  // B: 500 cells
  b += T(bx, 76, 'Portfolio B: a fund with 500 companies', { weight: 700 }) + T(bx, 95, '€40 in each company', { size: 12.5, fill: C.muted });
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const x = bx + c * (cs + gap);
      const y = gy + r * (cs + gap);
      b += r === 9 && c === 12 ? failed(x, y, cs, cs) : R(x, y, cs, cs, C.light, { rx: 1.5 });
    }
  b += `<circle cx="${r1(bx + 12 * (cs + gap) + cs / 2)}" cy="${r1(gy + 9 * (cs + gap) + cs / 2)}" r="13" fill="none" stroke="${C.navy}" stroke-width="2"/>`;
  b += T(ax + gw / 2, gy + gh + 32, 'Loss: €4,000 (20%)', { anchor: 'middle', size: 15, weight: 700 });
  b += T(bx + gw / 2, gy + gh + 32, 'Loss: €40 (0.2%)', { anchor: 'middle', size: 15, weight: 700 });
  b += R(180, 382, 400, 40, C.red, { rx: 20 });
  b += T(380, 407, 'Same failure, a loss 100 times smaller', { anchor: 'middle', size: 14, weight: 700, fill: C.white });
  write('M', 'diversification-one-failure.svg', doc(W, H, b, 'Two portfolios of €20,000: portfolio A holds 5 shares of €4,000, portfolio B a fund with 500 companies of €40 each. One company goes bankrupt: A loses €4,000 (20%), B loses €40 (0.2%), a loss 100 times smaller'));
}

// ---- M: steps before you invest (lesson: before-you-invest) -------------------------------------
{
  const W = 760;
  const H = 384;
  const steps = [
    ['What is the money for?', 'Define a goal; each goal can have its own pot.'],
    ['When will you need it?', 'The time horizon decides how much risk can fit.'],
    ['Build an emergency fund', 'Planners often suggest 3 to 6 months of expenses.'],
    ['Pay off expensive debt', 'Saving 12% overdraft interest is a sure 12%.'],
    ['Know yourself', 'How much loss could you afford, and bear?'],
    ['Only then: choose investments', 'Money needed soon should not be in shares.'],
  ];
  let b = T(40, 36, 'Five steps before you choose investments', { size: 16, weight: 700 });
  steps.forEach(([t1, t2], i) => {
    const last = i === steps.length - 1;
    const x = 24 + i * 40;
    const y = 56 + i * 52;
    b += R(x, y, 500, 44, last ? C.white : i % 2 ? C.white : C.pale, { rx: 10, stroke: last ? C.red : C.light, sw: last ? 2 : 1.5 });
    b += `<circle cx="${x + 24}" cy="${y + 22}" r="13" fill="${last ? C.red : C.teal}"/>`;
    b += T(x + 24, y + 27, last ? '→' : String(i + 1), { anchor: 'middle', size: 13, weight: 700, fill: C.white });
    b += T(x + 48, y + 19, t1, { size: 13.5, weight: 700, fill: last ? C.redText : C.text }) + T(x + 48, y + 36, t2, { size: 12, fill: C.muted });
  });
  write('M', 'steps-before-investing.svg', doc(W, H, b, 'Five steps before choosing investments: decide what the money is for, when you will need it, build an emergency fund of often 3 to 6 months of expenses, pay off expensive debt, and know how much loss you could afford and bear; only then choose investments'));
}

// ---- N: leverage multiplies results (lesson: leverage-and-margin) ------------------------------
{
  const cases = [
    ['Price −20%', -20, -100],
    ['Price −10%', -10, -50],
    ['Price +10%', 10, 50],
  ];
  const W = 720;
  const H = 330;
  const axis = 430;
  const k = 2.4;
  let b = T(40, 36, 'Your €1,000, with and without 5:1 leverage', { size: 16, weight: 700 });
  b += legend(40, 64, [[C.light, 'Without leverage (€1,000 position)']]) + legend(330, 64, [[C.navy, 'With 5:1 leverage (€5,000 position)']]);
  cases.forEach(([label, a, l], i) => {
    const y = 100 + i * 70;
    b += T(40, y + 30, label, { weight: 700 });
    for (const [v, fill, dy, ink] of [
      [a, C.light, 0, C.text],
      [l, C.navy, 26, C.white],
    ]) {
      const w = Math.abs(v) * k;
      const x = v < 0 ? axis - w : axis;
      b += R(x, y + dy, w, 22, fill, { rx: 4 });
      const t = `${pct(v)} (${v < 0 ? '−' : '+'}${eur(Math.abs(v) * 10)})`;
      const inside = w > 120;
      const tx = inside ? (v < 0 ? x + 8 : x + w - 8) : v < 0 ? x - 8 : x + w + 8;
      const anchor = inside ? (v < 0 ? 'start' : 'end') : v < 0 ? 'end' : 'start';
      b += T(tx, y + dy + 16, t, { anchor, size: 12.5, weight: 700, fill: inside ? ink : v < 0 ? C.down : C.up });
    }
  });
  b += L(axis, 92, axis, 310, { stroke: C.text, w: 1.5 });
  b += T(W - 40, H - 14, 'At 5:1, a 20% fall wipes out the whole stake.', { anchor: 'end', size: 12.5, weight: 700, fill: C.down });
  write('N', 'leverage-5-to-1.svg', doc(W, H, b, 'With €1,000 of your own money: a 20% price fall costs 20% without leverage but 100% with 5:1 leverage; a 10% fall costs 10% or 50%; a 10% rise gains 10% or 50%'));
}

// ---- O: loss aversion, the shape (lesson: loss-aversion) -----------------------------------------
{
  const W = 640;
  const H = 400;
  const cx = 320;
  const cy = 200;
  const pts = (side) => {
    const out = [];
    for (let i = 0; i <= 40; i++) {
      const x = (i / 40) * 250;
      const y = side > 0 ? 95 * Math.pow(x / 250, 0.6) : -170 * Math.pow(x / 250, 0.6);
      out.push(`${r1(cx + side * x)},${r1(cy - y)}`);
    }
    return out.join(' ');
  };
  const defs = arrowDef('oa', C.muted);
  let b = T(32, 36, 'Losses feel bigger than gains of the same size', { size: 16, weight: 700 });
  b += L(50, cy, 600, cy, { arrow: 'oa' }) + L(cx, 370, cx, 60, { arrow: 'oa' });
  b += T(596, cy + 22, 'Gain', { anchor: 'end', size: 12.5, fill: C.muted }) + T(56, cy + 22, 'Loss', { size: 12.5, fill: C.muted });
  b += T(cx + 8, 70, 'Feels good', { size: 12.5, fill: C.muted }) + T(cx + 8, 366, 'Feels bad', { size: 12.5, fill: C.muted });
  b += `<polyline points="${pts(1)}" fill="none" stroke="${C.up}" stroke-width="3" stroke-linecap="round"/>`;
  b += `<polyline points="${pts(-1)}" fill="none" stroke="${C.down}" stroke-width="3" stroke-linecap="round"/>`;
  const g = 95 * Math.pow(150 / 250, 0.6);
  const lo = 170 * Math.pow(150 / 250, 0.6);
  b += L(cx + 150, cy, cx + 150, cy - g, { stroke: C.up, w: 1.5, dash: '4 3' }) + L(cx - 150, cy, cx - 150, cy + lo, { stroke: C.down, w: 1.5, dash: '4 3' });
  b += T(cx + 158, cy - g / 2, 'win €100', { size: 12.5, weight: 700, fill: C.up }) + T(cx - 158, cy + lo / 2, 'lose €100', { anchor: 'end', size: 12.5, weight: 700, fill: C.down });
  b += T(W - 24, H - 14, 'Illustration of the shape only (prospect theory), not measured values', { anchor: 'end', size: 11.5, fill: C.muted, italic: true });
  write('O', 'loss-aversion-curve.svg', doc(W, H, b, 'Illustration of loss aversion: the curve for losses falls about twice as steeply as the curve for gains rises, so losing €100 feels worse than winning €100 feels good', defs));
}

// ---- P: volatility drag (lesson: drawdowns-and-volatility-drag) --------------------------------
{
  const W = 700;
  const H = 330;
  const base = 270;
  const k = 0.13; // px per €
  const steps = [
    ['Start', 1000, C.slate],
    ['After +50%', 1500, C.up],
    ['Then −50%', 750, C.down],
  ];
  let b = T(40, 36, '+50% then −50% does not get you back to the start', { size: 16, weight: 700 });
  b += L(70, base - 1000 * k, 520, base - 1000 * k, { stroke: C.navy, w: 1.5, dash: '5 4' });
  b += T(526, base - 1000 * k + 4, 'Start: €1,000', { size: 12.5, weight: 600, fill: C.navy });
  steps.forEach(([label, v, fill], i) => {
    const x = 100 + i * 140;
    b += R(x, base - v * k, 90, v * k, fill, { rx: 5 }) + T(x + 45, base - v * k - 10, eur(v), { anchor: 'middle', weight: 700, size: 14 });
    b += T(x + 45, base + 24, label, { anchor: 'middle', weight: 600, fill: C.muted });
  });
  b += L(70, base, 520, base, { stroke: C.text, w: 1.5 });
  b += R(530, 160, 150, 92, C.pale, { rx: 10, stroke: C.light });
  b += T(545, 186, 'Average of the', { size: 12.5, fill: C.muted }) + T(545, 204, 'two returns: 0%', { size: 12.5, weight: 700 });
  b += T(545, 230, 'Actual result:', { size: 12.5, fill: C.muted }) + T(545, 246, '−25%', { size: 14, weight: 700, fill: C.down });
  write('P', 'volatility-drag.svg', doc(W, H, b, 'Volatility drag: €1,000 rises 50% to €1,500 and then falls 50% to €750; the average of the two returns is 0% but the actual result is −25%'));
}

// ---- Q: KESt on a dividend (lesson: austria-kest-overview) ------------------------------------
{
  const W = 720;
  const H = 250;
  const x0 = 40;
  const bw = 640;
  let b = T(x0, 36, 'A €100 dividend from an Austrian company', { size: 16, weight: 700 });
  b += T(x0, 74, 'Gross dividend: €100', { weight: 600, fill: C.muted });
  b += R(x0, 86, bw * 0.725, 52, C.teal, { rx: 6 }) + R(x0 + bw * 0.725, 86, bw * 0.275, 52, C.slate, { rx: 6 });
  b += T(x0 + 16, 118, 'Paid to you: €72.50', { size: 15, weight: 700, fill: C.white });
  b += T(x0 + bw * 0.725 + 14, 110, 'KESt 27.5%: €27.50', { size: 13, weight: 700, fill: C.white }) + T(x0 + bw * 0.725 + 14, 128, 'withheld by your bank', { size: 12, fill: C.white });
  b += T(x0, 172, 'The bank pays the KESt to the tax office for you. For this dividend, nothing more needs to be declared.', { size: 13 });
  b += T(x0, 200, 'Interest on bank deposits is taxed at 25%; most other capital income at 27.5%.', { size: 12.5, fill: C.muted });
  write('Q', 'kest-dividend.svg', doc(W, H, b, 'Of a €100 gross dividend from an Austrian company, the bank withholds €27.50 KESt (27.5%) and pays €72.50 to you'));
}

// ---- R: who regulates (lesson: who-regulates) --------------------------------------------------
{
  const W = 760;
  const H = 408;
  const defs = arrowDef('ra', C.slate);
  let b = T(40, 36, 'Who watches over the Austrian market', { size: 16, weight: 700 });
  b += box(40, 56, 680, 62, ['European Union', 'Rules such as MiFID II, MAR, the Prospectus Regulation and PRIIPs · ESMA coordinates national regulators'], { fill: C.pale });
  b += L(350, 122, 350, 150, { stroke: C.slate, w: 2, arrow: 'ra' });
  b += box(200, 154, 300, 70, ['FMA (Finanzmarktaufsicht)', 'Banking, insurance, pension fund and', 'securities supervision; independent'], { fill: C.white, stroke: C.navy, titleFill: C.navy });
  b += box(526, 154, 194, 70, ['OeNB', 'Financial stability;', 'bank inspections for the FMA'], { fill: C.white });
  b += L(504, 189, 522, 189, { stroke: C.slate, w: 2 });
  const targets = [
    ['Banks'],
    ['Insurers and', 'pension funds'],
    ['Investment firms', 'and advisers'],
    ['Issuers', 'prospectuses,', 'disclosure'],
    ['Wiener Börse', 'legal supervision', 'of the exchange'],
  ];
  targets.forEach((lines, i) => {
    const x = 40 + i * 138;
    b += P(`M350 228 C350 262 ${x + 64} 262 ${x + 64} 290`, { stroke: C.slate, w: 1.6, arrow: 'ra' });
    b += box(x, 294, 128, 72, lines, { fill: C.white });
  });
  b += T(40, 390, 'The FMA also monitors market abuse (insider dealing, manipulation) and publishes investor warnings.', { size: 12, fill: C.muted });
  write('R', 'who-regulates-austria.svg', doc(W, H, b, 'EU rules and ESMA sit above the FMA, Austria\'s independent supervisor for banking, insurance, pension fund and securities supervision; the OeNB contributes financial stability and inspects banks for the FMA; the FMA supervises banks, insurers and pension funds, investment firms, issuers and, by legal supervision, the Wiener Börse', defs));
}

// ---- S: our countries by FTSE Russell classification (lesson: market-classifications) ---------
{
  const countries = ['at', 'au', 'ca', 'ch', 'cn', 'de', 'es', 'fr', 'gb', 'hk', 'in', 'it', 'jp', 'kr', 'nl', 'pl', 'se', 'sg', 'tw', 'us'].map((c) =>
    JSON.parse(readFileSync(`content/countries/${c}.json`, 'utf8')),
  );
  const tiers = ['Developed', 'Advanced Emerging', 'Secondary Emerging', 'Frontier'];
  const asOf = countries[0].classification.asOf;
  const W = 760;
  const colW = 172;
  const byTier = tiers.map((t) => countries.filter((c) => c.classification.ftse === t).map((c) => c.name.replace(' (mainland)', '')).sort());
  const H = 120 + Math.max(...byTier.map((x) => x.length)) * 21 + 30;
  const fills = [C.navy, C.slate, C.teal, C.light];
  let b = T(40, 36, 'The 20 countries on this site, by FTSE Russell classification', { size: 16, weight: 700 });
  tiers.forEach((t, i) => {
    const x = 32 + i * (colW + 10);
    b += R(x, 54, colW, 40, fills[i], { rx: 8 });
    b += T(x + colW / 2, 79, `${t} (${byTier[i].length})`, { anchor: 'middle', weight: 700, fill: i === 3 ? C.text : C.white, size: 13 });
    byTier[i].forEach((n, j) => (b += T(x + 12, 118 + j * 21, n, { size: 13 })));
    if (!byTier[i].length) b += T(x + 12, 118, 'none of our 20', { size: 12.5, fill: C.muted, italic: true });
  });
  const d = new Date(asOf + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  b += T(40, H - 16, `Source: FTSE Russell country classification, as of ${d}.`, { size: 12, fill: C.muted });
  write('S', 'ftse-classification-our-countries.svg', doc(W, H, b, `The 20 countries on this site by FTSE Russell classification as of ${d}: ${tiers.map((t, i) => `${t}: ${byTier[i].join(', ') || 'none'}`).join('; ')}`));
}

// ---- T: the arithmetic of a Ponzi scheme (lesson: ponzi-and-pyramid-schemes) ---------------------
{
  const W = 740;
  const H = 340;
  const base = 270;
  const k = 0.0019; // px per €
  let b = T(40, 36, 'Paying 10% a month out of the investors\' own money', { size: 16, weight: 700 });
  b += T(40, 60, '100 people invest €1,000 each. The scheme pays out €10,000 a month and earns nothing.', { size: 12.5, fill: C.muted });
  for (let m = 0; m <= 10; m++) {
    const v = 100000 - m * 10000;
    const x = 70 + m * 60;
    b += R(x, base - v * k, 40, v * k, m === 0 ? C.navy : C.slate, { rx: 3 });
    if (m % 2 === 0 && v) b += T(x + 20, base - v * k - 8, eur(v / 1000) + 'k', { anchor: 'middle', size: 12, weight: 700 });
    b += T(x + 20, base + 20, String(m), { anchor: 'middle', size: 12, fill: C.muted });
  }
  b += L(60, base, 700, base, { stroke: C.text, w: 1.5 });
  b += T(380, base + 42, 'Months', { anchor: 'middle', size: 12.5, fill: C.muted });
  b += T(676, base - 18, 'Gone', { anchor: 'middle', size: 13, weight: 700, fill: C.down });
  b += T(W - 24, 96, 'Unless new investors keep paying in.', { anchor: 'end', size: 12.5, weight: 700, fill: C.down });
  write('T', 'ponzi-arithmetic.svg', doc(W, H, b, 'A scheme holding €100,000 from 100 investors that pays out €10,000 a month without real profits has nothing left after 10 months unless new investors pay in'));
}

// ---- U: return and volatility of asset classes (lesson: asset-classes-compared) ----------------
{
  const pts = [
    ['US large company shares', 19.4, 10.0, C.navy, 'end'],
    ['US small company shares', 37.9, 12.0, C.navy, 'end'],
    ['Baa corporate bonds', 7.7, 6.6, C.slate, 'start'],
    ['10-year Treasury bonds', 7.9, 4.5, C.slate, 'start'],
    ['US real estate', 6.2, 4.2, C.teal, 'start'],
    ['Gold', 21.5, 5.6, C.amber, 'start'],
    ['3-month Treasury bills', 3.0, 3.4, C.light, 'start'],
  ];
  const W = 740;
  const H = 420;
  const x0 = 80;
  const y0 = 350;
  const kx = 15.5; // px per volatility point
  const ky = 24; // px per return point
  let b = T(40, 36, 'Return and volatility, US data 1928–2025', { size: 16, weight: 700 });
  for (let v = 0; v <= 40; v += 10) b += L(x0 + v * kx, 60, x0 + v * kx, y0, { stroke: C.grid, w: 1 }) + T(x0 + v * kx, y0 + 20, `${v}%`, { anchor: 'middle', size: 12, fill: C.muted });
  for (let r = 0; r <= 12; r += 3) b += L(x0, y0 - r * ky, x0 + 40 * kx, y0 - r * ky, { stroke: C.grid, w: 1 }) + T(x0 - 8, y0 - r * ky + 4, `${r}%`, { anchor: 'end', size: 12, fill: C.muted });
  b += T(x0 + 20 * kx, y0 + 46, 'Volatility (how much yearly returns swing)', { anchor: 'middle', size: 12.5, weight: 600, fill: C.muted });
  b += `<text transform="translate(28 ${y0 - 6 * ky}) rotate(-90)" font-size="12.5" font-weight="600" fill="${C.muted}" text-anchor="middle">Average yearly return (compound)</text>`;
  for (const [name, vol, ret, fill, anchor] of pts) {
    const x = x0 + vol * kx;
    const y = y0 - ret * ky;
    b += `<circle cx="${r1(x)}" cy="${r1(y)}" r="7" fill="${fill}" stroke="${C.white}" stroke-width="2"/>`;
    const dy = name.startsWith('10-year') ? -6 : name.startsWith('US real') ? 16 : name.startsWith('3-month') ? 18 : name.startsWith('Baa') ? -4 : 4;
    b += T(anchor === 'end' ? x - 12 : x + 12, y + dy, `${name} (${ret.toFixed(1)}%)`, { anchor, size: 12.5, weight: 600 });
  }
  write('U', 'asset-classes-risk-return.svg', doc(W, H, b, 'Scatter chart of US data 1928–2025, compound return against volatility: small company shares 12.0% at 37.9%, large company shares 10.0% at 19.4%, Baa corporate bonds 6.6% at 7.7%, gold 5.6% at 21.5%, 10-year Treasury bonds 4.5% at 7.9%, US real estate 4.2% at 6.2%, 3-month Treasury bills 3.4% at 3.0%'));
}

// ---- U: cash after tax and inflation (lesson: cash-and-deposits) --------------------------------
{
  const W = 760;
  const H = 330;
  const x0 = 240;
  const u = 140; // px per percentage point
  let b = T(40, 36, '€10,000 in a fixed-term deposit at 2.5% for one year', { size: 16, weight: 700 });
  const rows = [
    ['Interest', '€250', 2.5, C.light, '2.5%'],
    ['After 25% tax', '€187.50', 1.875, C.teal, '1.875%'],
    ['Inflation', 'prices rise', 3, C.navy, '3%'],
  ];
  rows.forEach(([l, s, v, fill, lab], i) => {
    const y = 64 + i * 58;
    b += T(x0 - 16, y + 17, l, { anchor: 'end', size: 13.5, weight: 700 }) + T(x0 - 16, y + 34, s, { anchor: 'end', size: 12.5, fill: C.muted });
    b += R(x0, y, v * u, 40, fill, { rx: 6 });
    b += T(x0 + v * u + 10, y + 26, lab, { size: 13.5, weight: 700 });
  });
  const xa = x0 + 1.875 * u;
  const xb = x0 + 3 * u;
  b += L(xa, 160, xa, 248, { stroke: C.slate, w: 1.2, dash: '4 4' });
  b += P(`M${xa} 250 v8 H${xb} v-8`, { stroke: C.slate, w: 1.5 });
  b += T((xa + xb) / 2, 276, 'about 1.1% less buying power', { anchor: 'middle', size: 12.5, weight: 700, fill: C.slate });
  b += R(130, 288, 500, 32, C.red, { rx: 16 }) + T(380, 309, 'After tax, the interest is lower than inflation', { anchor: 'middle', size: 13.5, weight: 700, fill: C.white });
  write('U', 'cash-after-tax-and-inflation.svg', doc(W, H, b, '€10,000 at 2.5% for one year earns €250 of interest; after 25% tax, €187.50 or 1.875% is left. With inflation at 3%, the money buys about 1.1% less after a year'));
}

// ---- W: reading one line of a quote page (lesson: reading-a-quote-page) --------------------------
{
  const W = 760;
  const H = 300;
  const cells = [
    ['Alpenrad AG', 'Name', 126],
    ['Prime Market', 'Market segment', 108],
    ['31.40 / 30.10 / 30.20 eD', 'High / low / close', 190],
    ['−3.8%', 'Change on the day', 70],
    ['182,000', 'Volume (shares)', 84],
    ['€5.5 m', 'Turnover (value)', 76],
  ];
  let b = T(40, 36, 'Reading one line of a quote page (fictional example)', { size: 16, weight: 700 });
  let x = 40;
  const y = 70;
  b += R(36, y - 6, 688, 52, C.pale, { rx: 8, stroke: C.light });
  cells.forEach(([value, label, w], i) => {
    b += T(x + 8, y + 26, value, { size: 14, weight: 700, fill: value.startsWith('−') ? C.down : C.text });
    const mid = x + w / 2;
    const ly = 150 + (i % 2) * 44;
    b += L(mid, y + 40, mid, ly - 14, { stroke: C.light, w: 1.2 });
    b += T(mid, ly, label, { anchor: 'middle', size: 12.5, weight: 600, fill: C.muted });
    x += w + 8;
  });
  b += R(40, 226, 680, 54, C.white, { rx: 10, stroke: C.amber });
  b += T(56, 248, '"eD" = ex-dividend: a €1.10 dividend was deducted from the price that day.', { size: 13, weight: 700 });
  b += T(56, 268, 'Most of the −3.8% is the dividend, not a loss for shareholders.', { size: 12.5, fill: C.muted });
  write('W', 'quote-line-annotated.svg', doc(W, H, b, 'A fictional quote line: Alpenrad AG, Prime Market, high 31.40, low 30.10, close 30.20 eD, −3.8%, volume 182,000, turnover €5.5 million; eD means ex-dividend, so most of the fall is the €1.10 dividend deduction'));
}

// ---- A: how a share is identified (lesson: ticker-isin-wkn) -------------------------------------
{
  const W = 760;
  const H = 380;
  const bx = 40;
  const by = 84;
  const s = 40;
  const cx = (i) => bx + i * (s + 6);
  let b = T(40, 36, 'How a share is identified', { size: 16, weight: 700 });
  b += T(40, 70, 'The ISIN always has 12 characters', { size: 14, weight: 700 });
  for (let i = 0; i < 12; i++) {
    const country = i < 2;
    const check = i === 11;
    b += R(cx(i), by, s, 46, country ? C.teal : check ? C.white : C.pale, { rx: 6, stroke: country ? C.teal : check ? C.navy : C.light, sw: check ? 2 : 1.5 });
    if (country) b += T(cx(i) + s / 2, by + 30, 'AT'[i], { anchor: 'middle', size: 18, weight: 700, fill: C.white });
  }
  b += T(cx(11) + s / 2, by + 29, '0–9', { anchor: 'middle', size: 12, weight: 700, fill: C.navy });
  const part = (i1, i2, lines) => {
    const x1 = cx(i1);
    const x2 = cx(i2) + s;
    const m = (x1 + x2) / 2;
    return P(`M${x1} ${by + 56} v6 H${x2} v-6`, { stroke: C.slate }) + lines.map((l, j) => T(m, by + 84 + j * 17, l, { anchor: 'middle', size: j ? 12 : 13, weight: j ? 500 : 700, fill: j ? C.muted : C.text })).join('');
  };
  b += part(0, 1, ['Country code', 'AT = Austria', 'DE = Germany']);
  b += part(2, 10, ['Basic number', '9 letters or digits, assigned', 'in Austria by the OeKB']);
  b += part(11, 11, ['Check digit', 'catches typing', 'mistakes']);
  b += T(40, 240, 'Three codes you will meet', { size: 14, weight: 700 });
  const cards = [
    ['Ticker', 'Short code from each', 'exchange; not unique'],
    ['WKN', '6 characters; German', 'code, common in Austria'],
    ['ISIN', '12 characters; one security,', 'unique worldwide'],
  ];
  cards.forEach(([t1, t2, t3], i) => {
    const x = 40 + i * 232;
    const isin = i === 2;
    b += R(x, 254, 216, 82, C.white, { rx: 10, stroke: isin ? C.red : C.light, sw: isin ? 2 : 1.5 });
    b += T(x + 16, 280, t1, { size: 14, weight: 700, fill: isin ? C.redText : C.text });
    b += T(x + 16, 301, t2, { size: 12.5, fill: C.muted }) + T(x + 16, 319, t3, { size: 12.5, weight: isin ? 700 : 500, fill: isin ? C.text : C.muted });
  });
  b += T(40, 364, "Before you buy, compare the ISIN with the one on the company's investor-relations page.", { size: 12.5, fill: C.muted });
  write('A', 'isin-anatomy.svg', doc(W, H, b, 'The ISIN has 12 characters: a two-letter country code such as AT for Austria, a nine-character basic number assigned in Austria by the OeKB, and a check digit that catches typing mistakes. A ticker is a short code set by each exchange and is not unique; the WKN is a six-character German code; the ISIN is unique worldwide'));
}

// ---- A: same average, different path (lesson: risk-and-return) ---------------------------------
{
  const W = 760;
  const H = 320;
  const A = [100, 105, 110.25, 115.7625, 121.550625];
  const B = [100, 125, 106.25, 127.5, 114.75];
  const xs = [76, 162, 248, 334, 420];
  const y = (v) => 270 - (v - 95) * (190 / 35);
  let b = T(40, 36, '€100 in two investments that both average +5% a year', { size: 16, weight: 700 });
  b += legend(80, 64, [[C.teal, 'A: +5% every year']]) + legend(290, 64, [[C.navy, 'B: +25%, −15%, +20%, −10%']]);
  for (const v of [100, 110, 120, 130]) b += L(66, y(v), 430, y(v), { stroke: C.grid, w: 1 }) + T(62, y(v) + 4, eur(v), { anchor: 'end', size: 11.5, fill: C.muted });
  const line = (vals, color) =>
    P(`M${vals.map((v, i) => `${xs[i]} ${r1(y(v))}`).join(' L')}`, { stroke: color, w: 2.5 }) +
    vals.map((v, i) => `<circle cx="${xs[i]}" cy="${r1(y(v))}" r="4.5" fill="${C.white}" stroke="${color}" stroke-width="2.5"/>`).join('');
  b += line(A, C.teal) + line(B, C.navy);
  b += T(432, y(A[4]) + 5, `A: ${eur(A[4], 2)}`, { size: 13, weight: 700 });
  b += T(432, y(B[4]) + 5, `B: ${eur(B[4], 2)}`, { size: 13, weight: 700 });
  ['Start', 'Year 1', 'Year 2', 'Year 3', 'Year 4'].forEach((l, i) => (b += T(xs[i], 294, l, { anchor: 'middle', size: 12, fill: C.muted })));
  const rx = 536;
  b += R(rx - 16, 84, 216, 198, C.pale, { rx: 12 });
  b += T(rx, 110, 'Same average:', { size: 13, weight: 700 }) + T(rx, 128, '+5% a year', { size: 13, weight: 700 });
  b += T(rx, 148, 'B swings far more.', { size: 12.5, fill: C.muted });
  b += T(rx, 182, 'After four years', { size: 12.5, fill: C.muted });
  b += T(rx, 201, 'B ends lower:', { size: 14, weight: 700, fill: C.redText });
  b += T(rx, 220, '€114.75 vs €121.55', { size: 13.5, weight: 700, fill: C.redText });
  b += T(rx, 252, 'After −15%, +15% is not', { size: 12.5, fill: C.muted }) + T(rx, 270, 'enough to get back.', { size: 12.5, fill: C.muted });
  write('A', 'same-average-two-paths.svg', doc(W, H, b, '€100 in two made-up investments that both average +5% a year: A gains 5% every year and ends at €121.55; B gains 25%, loses 15%, gains 20% and loses 10%, and ends lower at €114.75'));
}

// ---- C: preferred shares are paid first (lesson: common-vs-preferred) -----------------------------
{
  const W = 760;
  const H = 320;
  const x0 = 230;
  const bw = 480; // €1,000,000
  let b = T(40, 36, 'Who is paid first when profit is distributed?', { size: 16, weight: 700 });
  b += legend(x0, 64, [[C.teal, 'Preferred shares']]) + legend(x0 + 180, 64, [[C.light, 'Common shares']]);
  b += T(24, 100, 'Good year', { size: 13.5, weight: 700 }) + T(24, 118, '€1,000,000 to distribute', { size: 12, fill: C.muted });
  b += R(x0, 82, bw * 0.2 - 1.5, 44, C.teal, { rx: 6 }) + R(x0 + bw * 0.2 + 1.5, 82, bw * 0.8 - 1.5, 44, C.light, { rx: 6 });
  b += T(x0 + bw * 0.1, 109, '€200,000', { anchor: 'middle', size: 12.5, weight: 700, fill: C.white });
  b += T(x0 + bw * 0.6, 109, '€800,000', { anchor: 'middle', size: 12.5, weight: 700 });
  b += T(x0, 146, '100,000 preferred × €2', { size: 12, fill: C.muted }) + T(x0 + bw, 146, '400,000 common shares: €2 each', { anchor: 'end', size: 12, fill: C.muted });
  b += T(24, 192, 'Bad year', { size: 13.5, weight: 700 }) + T(24, 210, '€150,000 to distribute', { size: 12, fill: C.muted });
  b += R(x0, 174, bw * 0.15 - 1.5, 44, C.teal, { rx: 6 }) + R(x0 + bw * 0.15 + 1.5, 174, bw * 0.85 - 1.5, 44, C.white, { rx: 6, stroke: C.light, dash: '5 4' });
  b += T(x0 + bw * 0.075, 201, '€150,000', { anchor: 'middle', size: 11.5, weight: 700, fill: C.white });
  b += T(x0 + bw * 0.575, 201, 'nothing left for common shares', { anchor: 'middle', size: 12.5, weight: 600, fill: C.muted });
  b += T(x0, 238, 'all of it goes to the preferred shares', { size: 12, fill: C.muted });
  b += R(24, 256, 712, 50, C.pale, { rx: 10 });
  b += T(40, 277, 'Preferred shares are paid first.', { size: 13.5, weight: 700, fill: C.redText });
  b += T(40, 296, 'Common shares get what is left, but usually carry the vote and the full upside.', { size: 12.5, fill: C.muted });
  write('C', 'preferred-paid-first.svg', doc(W, H, b, 'A company distributes €1,000,000: 100,000 preferred shares get €2 each first (€200,000), and the €800,000 left is €2 for each of 400,000 common shares. In a bad year with €150,000, all of it goes to the preferred shares and the common shares get nothing'));
}

// ---- C: a slice of a share (lesson: fractional-shares) ---------------------------------------------
{
  const W = 760;
  const H = 300;
  const x0 = 220;
  const slices = (y, w, label, fill) => {
    let s = '';
    for (let i = 0; i < 10; i++) s += R(x0 + i * w, y, w - 2, 44, i === 0 ? fill : C.pale, { rx: 4, stroke: i === 0 ? fill : C.light, sw: 1 });
    return s + T(x0 + (w - 2) / 2, y + 27, label, { anchor: 'middle', size: 12, weight: 700, fill: C.white });
  };
  let b = T(40, 36, '€100 in a €1,000 share', { size: 16, weight: 700 });
  b += T(24, 92, 'One share: €1,000', { size: 13.5, weight: 700 }) + T(24, 110, 'you invest €100', { size: 12, fill: C.muted });
  b += slices(74, 44, '€100', C.teal);
  b += T(x0, 142, '€100 ÷ €1,000 = 0.1 shares', { size: 13, weight: 700 });
  b += T(24, 192, 'The share rises 5%', { size: 13.5, weight: 700 }) + T(24, 210, 'to €1,050', { size: 12, fill: C.muted });
  b += slices(174, 44 * 1.05, '€105', C.red);
  b += T(x0, 242, 'Your 0.1 shares are now worth €105: also +5%', { size: 13, weight: 700, fill: C.redText });
  b += T(24, 282, 'A fraction is not cheaper than a whole share: what matters is how much money you invest.', { size: 12.5, fill: C.muted });
  write('C', 'fractional-share.svg', doc(W, H, b, 'A share costs €1,000 and you invest €100, so you buy 0.1 shares. If the share rises 5% to €1,050, your 0.1 shares are worth €105'));
}

// ---- C: price per share is not value (lesson: company-size-penny-meme) ---------------------------
{
  const W = 760;
  const H = 320;
  const tile = (x, y, w, top, val, o = {}) =>
    R(x, y, w, 64, C.white, { rx: 10, stroke: o.stroke ?? C.light, sw: o.sw ?? 1.5 }) +
    T(x + w / 2, y + 24, top, { anchor: 'middle', size: 12, fill: C.muted }) +
    T(x + w / 2, y + 50, val, { anchor: 'middle', size: 18, weight: 700, fill: o.valFill ?? C.text });
  const op = (x, y, s) => T(x, y + 40, s, { anchor: 'middle', size: 20, weight: 700, fill: C.slate });
  const row = (y, price, value, o) =>
    tile(40, y, 160, 'Share price', price) + op(220, y, '×') + tile(240, y, 220, 'Number of shares', '2,000,000,000') + op(480, y, '=') + tile(500, y, 236, 'Market value', value, o);
  let b = T(40, 36, 'A low share price says nothing about value', { size: 16, weight: 700 });
  b += T(40, 68, 'Market value = share price × number of shares', { size: 13, weight: 600, fill: C.muted });
  b += row(82, '€0.05', '€100,000,000', { stroke: C.red, sw: 2, valFill: C.redText });
  b += T(40, 190, 'To double to €0.10, the company must be worth twice as much:', { size: 13, weight: 600 });
  b += row(204, '€0.10', '€200,000,000');
  b += T(40, 300, 'Cheap per share is not the same as cheap, and the company may earn nothing at all.', { size: 12.5, fill: C.muted });
  write('C', 'penny-price-vs-value.svg', doc(W, H, b, 'A share at €0.05 with 2,000,000,000 shares means a market value of €100,000,000. For the price to double to €0.10, the whole company must be worth €200,000,000'));
}

// ---- G: the key dates of a dividend (lesson: dividends-and-key-dates) -----------------------------
{
  const W = 760;
  const H = 344;
  const defs = arrowDef('dd', C.slate);
  const marks = [
    [100, 'Cum date', 'last day to buy', 'with the dividend'],
    [268, 'Ex-date', 'first day trading', 'without it'],
    [436, 'Record date', 'holdings on this day', 'decide who is paid'],
    [640, 'Payment date', 'the dividend', 'is paid out'],
  ];
  let b = T(40, 36, 'Four dates decide who gets the dividend', { size: 16, weight: 700 });
  b += L(60, 100, 486, 100, { stroke: C.navy, w: 2 }) + L(486, 100, 600, 100, { stroke: C.navy, w: 2, dash: '4 6' }) + L(600, 100, 700, 100, { stroke: C.navy, w: 2 });
  marks.forEach(([x, t1, t2, t3]) => {
    b += `<circle cx="${x}" cy="100" r="7" fill="${C.white}" stroke="${C.teal}" stroke-width="3"/>`;
    b += T(x, 80, t1, { anchor: 'middle', size: 13.5, weight: 700 });
    b += T(x, 126, t2, { anchor: 'middle', size: 12, fill: C.muted }) + T(x, 142, t3, { anchor: 'middle', size: 12, fill: C.muted });
  });
  b += R(40, 170, 250, 92, C.pale, { rx: 10 });
  b += T(60, 198, 'Cum date: the share closes at', { size: 12.5, fill: C.muted });
  b += T(60, 236, '€40.00', { size: 22, weight: 700 });
  b += L(298, 216, 366, 216, { stroke: C.slate, w: 2, arrow: 'dd' });
  b += R(376, 170, 344, 92, C.pale, { rx: 10 });
  b += T(396, 198, 'Ex-date: it opens around', { size: 12.5, fill: C.muted });
  b += T(396, 236, '€38.80', { size: 22, weight: 700 });
  b += T(486, 235, '+ €1.20 dividend to come', { size: 14, weight: 700, fill: C.redText });
  b += R(24, 280, 712, 44, C.white, { rx: 10, stroke: C.light });
  b += T(40, 307, 'Still about €40 in total: the dividend does not create money out of nothing.', { size: 13, weight: 600 });
  write('G', 'dividend-key-dates.svg', doc(W, H, b, 'Four dates: the cum date is the last day to buy with the dividend, the ex-date the first day the share trades without it, holdings on the record date decide who is paid, and the dividend is paid on the payment date. A share closing at €40.00 on the cum date opens around €38.80 on the ex-date, plus a €1.20 dividend to come: still about €40 in total', defs));
}

// ---- H: net asset value per unit (lesson: funds-basics) ----------------------------------------------
{
  const W = 760;
  const H = 312;
  const tile = (x, w, top, val, o = {}) =>
    R(x, 80, w, 70, C.white, { rx: 10, stroke: o.stroke ?? C.light, sw: o.sw ?? 1.5 }) +
    T(x + w / 2, 104, top, { anchor: 'middle', size: 12, fill: C.muted }) +
    T(x + w / 2, 134, val, { anchor: 'middle', size: 18, weight: 700, fill: o.valFill ?? C.text });
  const op = (x, s) => T(x, 123, s, { anchor: 'middle', size: 20, weight: 700, fill: C.slate });
  let b = T(40, 36, 'What one fund unit is worth: the NAV', { size: 16, weight: 700 });
  b += T(40, 64, 'NAV per unit = (assets − liabilities) ÷ number of units', { size: 13, weight: 600, fill: C.muted });
  b += tile(24, 150, 'Assets', '€10,000,000') + op(190, '−') + tile(206, 120, 'Liabilities', '€50,000') + op(346, '÷') + tile(366, 150, 'Units', '1,000,000');
  b += op(536, '=') + tile(556, 180, 'NAV per unit', '€9.95', { stroke: C.red, sw: 2, valFill: C.redText });
  b += P('M24 160 v6 H326 v-6', { stroke: C.slate });
  b += T(175, 186, 'net assets: €9,950,000', { anchor: 'middle', size: 12.5, weight: 600, fill: C.muted });
  b += R(24, 208, 712, 84, C.pale, { rx: 10 });
  b += T(40, 234, 'Each unit is an equal slice of the whole portfolio.', { size: 13, weight: 700 });
  b += T(40, 256, 'The NAV is usually calculated every business day.', { size: 12.5, fill: C.muted });
  b += T(40, 276, 'Traditional funds are bought and sold at a price based on it.', { size: 12.5, fill: C.muted });
  write('H', 'nav-per-unit.svg', doc(W, H, b, 'A fund holds assets of €10,000,000 and has €50,000 of liabilities, so its net assets are €9,950,000; divided by 1,000,000 units, the NAV is €9.95 per unit'));
}

// ---- M: a stress test with real history (lesson: risk-tolerance) ---------------------------------
{
  const W = 760;
  const H = 344;
  const base = 280;
  const full = 190;
  const bars = [
    ['Start', 50000, null],
    ['A year like 2008', 31700, '−36.6%'],
    ['A year like 1931', 28100, '−43.8%'],
  ];
  let b = T(40, 36, '€50,000 in shares, in the worst years of the past', { size: 16, weight: 700 });
  bars.forEach(([label, v, loss], i) => {
    const x = 44 + i * 150;
    const h = (v / 50000) * full;
    if (loss) {
      b += R(x, base - full, 90, full - h - 3, C.white, { rx: 6, stroke: C.slate, dash: '5 4', sw: 1.2 });
      b += T(x + 45, base - full + (full - h) / 2 + 4, loss, { anchor: 'middle', size: 13, weight: 700, fill: C.slate });
    }
    b += R(x, base - h, 90, h, C.teal, { rx: 6 });
    if (loss) b += T(x + 45, base - h + 22, 'about', { anchor: 'middle', size: 11.5, fill: C.white });
    b += T(x + 45, base - h + (loss ? 40 : 26), eur(v), { anchor: 'middle', size: 13.5, weight: 700, fill: C.white });
    b += T(x + 45, base + 20, label, { anchor: 'middle', size: 12.5, weight: 600 });
  });
  b += T(44, 330, 'Calendar-year returns of US shares (Damodaran)', { size: 11.5, fill: C.muted });
  const rx = 470;
  b += T(rx, 84, 'Ability: can you afford it?', { size: 13.5, weight: 700 });
  b += T(rx, 104, 'Time until you need the money,', { size: 12.5, fill: C.muted }) + T(rx, 122, 'income, emergency fund', { size: 12.5, fill: C.muted });
  b += T(rx, 158, 'Willingness: can you stand it?', { size: 13.5, weight: 700 });
  b += T(rx, 178, 'The real test comes in a crash,', { size: 12.5, fill: C.muted }) + T(rx, 196, 'when the news is frightening.', { size: 12.5, fill: C.muted });
  b += T(rx, 236, 'Would you hold on,', { size: 14, weight: 700, fill: C.redText }) + T(rx, 256, 'sell, or buy more?', { size: 14, weight: 700, fill: C.redText });
  b += T(rx, 292, 'Selling at the bottom turns a temporary', { size: 12.5, fill: C.muted }) + T(rx, 310, 'fall into a permanent loss.', { size: 12.5, fill: C.muted });
  write('M', 'stress-test-50000.svg', doc(W, H, b, '€50,000 invested entirely in shares: a year like 2008 (−36.6%) leaves about €31,700, a year like 1931 (−43.8%) about €28,100. Would you hold on, sell, or buy more?'));
}

// ---- Q: unrealised and realised gains (lesson: tax-concepts) ---------------------------------------
{
  const W = 760;
  const H = 300;
  const y = (v) => 240 - (v - 1000) * (140 / 300);
  const pts = [[90, 1000], [280, 1300], [470, 1100]];
  let b = T(40, 36, 'A gain is taxed when it is realised', { size: 16, weight: 700 });
  b += L(50, y(1000), 500, y(1000), { stroke: C.grid, w: 1.2, dash: '3 4' });
  b += L(280, y(1000), 280, y(1300) + 9, { stroke: C.teal, w: 2.5, dash: '5 4' });
  b += T(270, 176, '€300', { anchor: 'end', size: 13, weight: 700, fill: C.teal });
  b += R(466, y(1100) + 1, 8, y(1000) - y(1100) - 1, C.red, { rx: 2 });
  b += T(482, 224, '€100', { size: 13, weight: 700, fill: C.redText });
  b += P(`M${pts.map(([x, v]) => `${x} ${r1(y(v))}`).join(' L')}`, { stroke: C.navy, w: 2.5 });
  pts.forEach(([x, v]) => (b += `<circle cx="${x}" cy="${r1(y(v))}" r="6" fill="${C.white}" stroke="${C.navy}" stroke-width="2.5"/>`));
  b += T(90, 266, 'You buy: €1,000', { anchor: 'middle', size: 13, weight: 700 });
  b += T(280, 86, 'A year later: €1,300', { anchor: 'middle', size: 13, weight: 700 });
  b += T(470, 266, 'You sell: €1,100', { anchor: 'middle', size: 13, weight: 700 });
  const rx = 552;
  b += R(rx, 92, 14, 4, C.teal, { rx: 2 }) + T(rx + 22, 98, '€300 unrealised', { size: 13, weight: 700 });
  b += T(rx, 118, 'only on paper; not taxed', { size: 12.5, fill: C.muted }) + T(rx, 136, 'while you hold', { size: 12.5, fill: C.muted });
  b += R(rx, 168, 14, 14, C.red, { rx: 3 }) + T(rx + 22, 180, '€100 realised', { size: 13, weight: 700, fill: C.redText });
  b += T(rx, 200, 'when you sell: this is', { size: 12.5, fill: C.muted }) + T(rx, 218, 'what is taxed', { size: 12.5, fill: C.muted });
  b += T(rx, 254, 'Selling at €1,300 would', { size: 12.5, fill: C.muted }) + T(rx, 272, 'have realised all €300.', { size: 12.5, fill: C.muted });
  write('Q', 'paper-vs-real-gain.svg', doc(W, H, b, 'You buy a share for €1,000; a year later it is worth €1,300, an unrealised gain of €300 that is only on paper. It falls back to €1,100 and you sell: €100 is realised, and that is what is taxed'));
}

// ---- U: what a bond pays (lesson: bonds) -------------------------------------------------------------
{
  const W = 760;
  const H = 348;
  const axis = 236;
  const k = 0.15; // px per euro
  const xs = [250, 340, 430, 520, 610];
  const bw = 64;
  const c = 30 * k;
  let b = T(40, 36, 'A 5-year bond: €1,000 at a 3% coupon', { size: 16, weight: 700 });
  b += box(24, 128, 170, 70, ['Today', 'you lend €1,000'], { fill: C.white, stroke: C.slate });
  b += T(24, 226, 'Paid only if the', { size: 12, fill: C.muted }) + T(24, 243, 'issuer can pay.', { size: 12, fill: C.muted });
  b += L(214, axis, 660, axis, { stroke: C.navy, w: 1.5 });
  xs.forEach((x, i) => {
    b += R(x - bw / 2, axis - c, bw, c, C.teal, { rx: 1.5 });
    b += T(x, axis + 20, `Year ${i + 1}`, { anchor: 'middle', size: 12.5, fill: C.muted });
    if (i < 4) b += T(x, axis - c - 8, '€30', { anchor: 'middle', size: 13, weight: 700 });
  });
  const ph = 1000 * k;
  const top = axis - c - 2 - ph;
  b += R(xs[4] - bw / 2, top, bw, ph, C.red, { rx: 6 });
  b += T(xs[4], top + 30, '€1,000', { anchor: 'middle', size: 13, weight: 700, fill: C.white }) + T(xs[4], top + 47, 'back', { anchor: 'middle', size: 12, weight: 600, fill: C.white });
  b += T(xs[4], top - 10, '€1,030', { anchor: 'middle', size: 14, weight: 700 });
  b += legend(250, 280, [[C.teal, 'Interest: 3% of €1,000 = €30 a year'], [C.red, 'At the end: your €1,000 back']]);
  b += T(250, 334, 'In total: €150 interest + €1,000 back = €1,150', { size: 13.5, weight: 700 });
  write('U', 'bond-cash-flows.svg', doc(W, H, b, 'A 5-year bond with a face value of €1,000 and a 3% coupon: you lend €1,000 today, receive €30 interest each year and €1,000 back after five years, €1,150 in total, if the issuer can pay'));
}

// ---- V: the dates of a general meeting (lesson: general-meeting-and-voting) -----------------------
{
  const W = 760;
  const H = 300;
  const x = (d) => 60 + d * (600 / 35);
  const ty = 112;
  const mark = (d, stroke) => `<circle cx="${r1(x(d))}" cy="${ty}" r="7" fill="${C.white}" stroke="${stroke}" stroke-width="3"/>`;
  let b = T(40, 36, "Alpenrad AG's general meeting (fictional): the key dates", { size: 16, weight: 700 });
  b += L(x(0), ty, x(35), ty, { stroke: C.navy, w: 2 });
  b += L(x(7), ty - 10, x(7), ty + 10, { stroke: C.slate, w: 2 });
  b += mark(0, C.teal) + mark(25, C.teal) + mark(35, C.red);
  b += T(x(0), 90, '20 March', { anchor: 'middle', size: 13.5, weight: 700 });
  b += T(x(0), 138, 'notice', { anchor: 'middle', size: 12, fill: C.muted }) + T(x(0), 154, 'published', { anchor: 'middle', size: 12, fill: C.muted });
  b += T(x(7), 90, '27 March', { anchor: 'middle', size: 12.5, weight: 600, fill: C.slate });
  b += L(x(7), ty + 12, x(7), 162, { stroke: C.slate, w: 1, dash: '2 3' });
  b += T(x(7), 180, 'latest day for the notice', { anchor: 'middle', size: 12, fill: C.muted }) + T(x(7), 196, '(at least 28 days before)', { anchor: 'middle', size: 12, fill: C.muted });
  b += T(x(25), 90, '14 April', { anchor: 'middle', size: 13.5, weight: 700 });
  b += T(x(25), 138, 'record date, end of day:', { anchor: 'middle', size: 12, fill: C.muted }) + T(x(25), 154, 'your holding counts', { anchor: 'middle', size: 12, fill: C.muted });
  b += T(x(35), 90, '24 April', { anchor: 'middle', size: 13.5, weight: 700, fill: C.redText }) + T(x(35), 138, 'general meeting', { anchor: 'middle', size: 13, weight: 700, fill: C.redText });
  b += P(`M${r1(x(25))} 182 v6 H${r1(x(35))} v-6`, { stroke: C.slate });
  b += T(x(35), 210, 'Ask your bank for a deposit confirmation;', { anchor: 'end', size: 12.5, fill: C.muted });
  b += T(x(35), 228, 'it must reach the company by the 3rd working day before.', { anchor: 'end', size: 12.5, fill: C.muted });
  b += T(40, 266, 'Shares bought after the record date give no right to attend;', { size: 12.5, fill: C.muted });
  b += T(40, 284, "shares sold after it don't take the right away.", { size: 12.5, fill: C.muted });
  write('V', 'agm-timeline.svg', doc(W, H, b, 'Fictional general meeting of Alpenrad AG on 24 April: the notice is published on 20 March (at least 28 days before, so 27 March at the latest); the record date is the end of 14 April, the tenth day before; a deposit confirmation from your bank must reach the company by the third working day before the meeting'));
}

// ---- K: 2020 in two numbers and a timeline (lesson: covid-crash-2020) -----------------------------
{
  const W = 760;
  const H = 344;
  const zero = 190;
  const k = 3; // px per percentage point
  let b = T(40, 36, '2020: a record-fast fall, then a fast rebound', { size: 16, weight: 700 });
  b += T(40, 66, 'US shares (S&P 500)', { size: 12.5, weight: 600, fill: C.muted });
  b += R(60, zero, 110, 34 * k, C.slate, { rx: 6 });
  b += T(115, zero + 34 * k - 14, '−34%', { anchor: 'middle', size: 16, weight: 700, fill: C.white });
  b += T(115, 160, 'From the February', { anchor: 'middle', size: 12, fill: C.muted }) + T(115, 176, 'high to 23 March', { anchor: 'middle', size: 12, fill: C.muted });
  b += R(200, zero - 18 * k, 110, 18 * k, C.red, { rx: 6 });
  b += T(255, zero - 18 * k - 10, '+18.0%', { anchor: 'middle', size: 16, weight: 700, fill: C.redText });
  b += T(255, 210, 'All of 2020,', { anchor: 'middle', size: 12, fill: C.muted }) + T(255, 226, 'incl. dividends', { anchor: 'middle', size: 12, fill: C.muted });
  b += L(40, zero, 330, zero, { stroke: C.navy, w: 1.5 });
  b += T(40, 330, 'Sources: New York Fed, NBER, Damodaran', { size: 11.5, fill: C.muted });
  const ev = [
    ['Feb', 'Market high; US recession begins'],
    ['3 Mar', 'Fed cuts its rate by 0.5 points'],
    ['15 Mar', 'Another 1 point, to near zero'],
    ['Mar', 'Trading halted 3 times by circuit breakers'],
    ['23 Mar', 'Market low: 34% below the high'],
    ['23 Mar', 'Fed to buy bonds "in the amounts needed"'],
    ['Apr', 'US recession ends (NBER)'],
    ['Dec', 'Year ends +18.0% incl. dividends'],
  ];
  b += L(376, 84, 376, 84 + 7 * 30, { stroke: C.grid, w: 2 });
  ev.forEach(([d, t], i) => {
    const yy = 84 + i * 30;
    const last = i === ev.length - 1;
    b += `<circle cx="376" cy="${yy}" r="5" fill="${last ? C.red : C.teal}"/>`;
    b += T(392, yy + 4.5, d, { size: 12.5, weight: 700, fill: last ? C.redText : C.text }) + T(462, yy + 4.5, t, { size: 12, fill: last ? C.text : C.muted, weight: last ? 700 : 500 });
  });
  write('K', 'covid-2020-timeline.svg', doc(W, H, b, 'US shares (S&P 500) fell 34% from their February 2020 high to 23 March 2020, but 2020 as a whole ended +18.0% including dividends. Timeline: market high and recession begins in February; the Fed cuts rates on 3 and 15 March to near zero; circuit breakers halt trading three times in March; market low on 23 March, when the Fed says it will buy bonds in the amounts needed; the recession ends in April'));
}

// ---- A: borrow or sell shares (lesson: why-companies-need-money) ---------------------------------
{
  const W = 760;
  const H = 330;
  const pie = (cx, cy, r, quarter) =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.teal}"/>` +
    (quarter ? `<path d="M${cx} ${cy} L${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx + r} ${cy} Z" fill="${C.light}" stroke="${C.white}" stroke-width="2"/>` : '');
  const card = (x, head, lines, pieLabel, quarter) => {
    let s = R(x, 56, 344, 180, C.white, { rx: 12, stroke: C.light });
    s += T(x + 16, 84, head, { size: 14, weight: 700 });
    s += pie(x + 62, 150, 42, quarter) + T(x + 20, 216, pieLabel, { size: 12, fill: C.muted });
    lines.forEach(([t, bold], i) => (s += T(x + 124, 118 + i * 20, t, { size: bold ? 13 : 12.5, weight: bold ? 700 : 500, fill: bold ? C.text : C.muted })));
    return s;
  };
  let b = T(40, 36, 'A bakery needs €300,000 for two new shops', { size: 16, weight: 700 });
  b += card(24, 'Option 1: a loan at 6% a year', [['€18,000 interest', true], ['every year, whether the', false], ['shops do well or not', false], ['€300,000 repaid later', true]], 'owners keep 100%', false);
  b += card(392, 'Option 2: sell a 25% stake', [['No interest,', true], ['nothing to repay', true], ['but a quarter of all future', false], ['profits goes to the investor', false]], 'investor gets 25%', true);
  b += R(24, 252, 712, 58, C.pale, { rx: 10 });
  b += T(40, 276, 'Which is cheaper depends on how the shops do:', { size: 13.5, weight: 700, fill: C.redText });
  b += T(40, 296, 'if they do very well, the loan was cheaper; if they struggle, selling shares was safer.', { size: 12.5, fill: C.muted });
  write('A', 'loan-or-shares-bakery.svg', doc(W, H, b, 'A bakery needs €300,000. A loan at 6% costs €18,000 interest every year and must be repaid; selling a 25% stake costs no interest and nothing is repaid, but a quarter of all future profits goes to the investor. If the shops do very well the loan was cheaper; if they struggle, selling shares was safer'));
}

// ---- E: Tokyo's trading day in Vienna time (lesson: lunch-breaks-asia) ---------------------------
{
  const W = 760;
  const H = 286;
  const x = (h) => 150 + h * 56;
  let b = T(40, 36, "Tokyo's trading day, seen from Vienna", { size: 16, weight: 700 });
  for (let h = 0; h <= 10; h++) b += L(x(h), 78, x(h), 190, { stroke: C.grid, w: 1 }) + T(x(h), 210, `${String(h).padStart(2, '0')}:00`, { anchor: 'middle', size: 11.5, fill: C.muted });
  b += T(24, 210, 'Vienna time', { size: 12, weight: 600, fill: C.muted });
  const row = (y, label, sub, start) => {
    let s = T(24, y + 17, label, { size: 13.5, weight: 700 }) + T(24, y + 34, sub, { size: 12, fill: C.muted });
    s += R(x(start), y, x(start + 2.5) - x(start) - 2, 40, C.teal, { rx: 6 });
    s += R(x(start + 2.5) + 1, y, x(start + 3.5) - x(start + 2.5) - 3, 40, C.white, { rx: 6, stroke: C.light, dash: '4 3' });
    s += R(x(start + 3.5), y, x(start + 6.5) - x(start + 3.5), 40, C.teal, { rx: 6 });
    s += T((x(start) + x(start + 2.5)) / 2, y + 25, '09:00–11:30', { anchor: 'middle', size: 12, weight: 700, fill: C.white });
    s += T((x(start + 2.5) + x(start + 3.5)) / 2, y + 25, 'break', { anchor: 'middle', size: 11.5, fill: C.muted });
    s += T((x(start + 3.5) + x(start + 6.5)) / 2, y + 25, '12:30–15:30', { anchor: 'middle', size: 12, weight: 700, fill: C.white });
    return s;
  };
  b += row(84, 'Winter', 'Tokyo is 8 hours ahead', 1) + row(138, 'Summer', 'Tokyo is 7 hours ahead', 2);
  b += L(x(9), 70, x(9), 190, { stroke: C.red, w: 2.5 });
  b += T(x(9), 62, 'Vienna opens 09:00', { anchor: 'middle', size: 12.5, weight: 700, fill: C.redText });
  b += T(24, 246, 'Times inside the bars are Tokyo time. Japan has no daylight saving time,', { size: 12.5, fill: C.muted });
  b += T(24, 264, 'so the gap changes when Vienna moves its clocks. By 09:00 in Vienna, Tokyo has closed.', { size: 12.5, fill: C.muted });
  write('E', 'tokyo-from-vienna.svg', doc(W, H, b, "Tokyo trades 09:00–11:30 and 12:30–15:30 local time. In Vienna time that is 01:00–07:30 in winter and 02:00–08:30 in summer, with the lunch break in between, so Tokyo has closed by the time Vienna opens at 09:00"));
}

// ---- F: same trade, two price lists (lesson: choosing-a-broker) -------------------------------------
{
  const W = 760;
  const H = 300;
  const x0 = 250;
  const k = 20; // px per euro
  const bar = (y, comm, fx, total) => {
    let s = R(x0, y, comm * k - 1.5, 40, C.slate, { rx: 5 }) + R(x0 + comm * k + 1.5, y, fx * k - 1.5, 40, C.light, { rx: 5 });
    s += T(x0 + (comm * k) / 2, y + 25, eur(comm), { anchor: 'middle', size: comm * k < 30 ? 10.5 : 12.5, weight: 700, fill: C.white });
    s += T(x0 + comm * k + (fx * k) / 2, y + 25, eur(fx), { anchor: 'middle', size: 12.5, weight: 700 });
    s += T(x0 + (comm + fx) * k + 12, y + 26, `= ${eur(total)}`, { size: 15, weight: 700 });
    return s;
  };
  let b = T(40, 36, 'Buying €3,000 of a US share at two brokers', { size: 16, weight: 700 });
  b += legend(x0, 64, [[C.slate, 'Commission']]) + legend(x0 + 150, 64, [[C.light, 'Currency conversion']]);
  b += T(24, 102, 'Broker A', { size: 13.5, weight: 700 }) + T(24, 120, '€1 a trade + 0.5% currency', { size: 12, fill: C.muted });
  b += bar(84, 1, 15, 16);
  b += T(24, 166, 'Broker B', { size: 13.5, weight: 700 }) + T(24, 184, '€9 a trade + 0.1% currency', { size: 12, fill: C.muted });
  b += bar(148, 9, 3, 12);
  b += R(24, 214, 712, 66, C.pale, { rx: 10 });
  b += T(40, 240, 'Here the broker with the cheaper commission is the more expensive one.', { size: 13.5, weight: 700, fill: C.redText });
  b += T(40, 262, 'When you sell, the dollars are converted back, so the currency fee is charged again.', { size: 12.5, fill: C.muted });
  write('F', 'broker-costs-two-lists.svg', doc(W, H, b, 'Buying €3,000 of a US share: broker A charges €1 commission plus 0.5% currency conversion, €16 in total; broker B charges €9 plus 0.1%, €12 in total. The currency fee is charged again when you sell'));
}

// ---- K: Japan, 34 years below the 1989 high (lesson: vienna-1873-and-japan-1989) ------------------
{
  const W = 760;
  const H = 344;
  const base = 250;
  const k = 160 / 40000;
  const bars = [
    [110, 38915, 'End of 1989', 'record high', '38,915'],
    [235, 20000, 'March 1992', 'almost half', 'below 20,000'],
    [360, 14000, 'August 1992', '', 'about 14,000'],
    [485, 12879, 'October 1998', 'banking crisis', '12,879'],
    [650, 38915, '22 Feb 2024', 'back above the high', 'above 38,915'],
  ];
  let b = T(40, 36, 'Japan: more than 34 years to get back to the 1989 high', { size: 16, weight: 700 });
  b += T(40, 62, 'Nikkei 225 in yen, at a few dates (not a time scale)', { size: 12.5, fill: C.muted });
  b += L(60, base - 38915 * k, 700, base - 38915 * k, { stroke: C.slate, w: 1.2, dash: '5 4' });
  bars.forEach(([x, v, d, sub, label], i) => {
    const last = i === bars.length - 1;
    b += R(x - 40, base - v * k, 80, v * k, last ? C.red : i ? C.light : C.teal, { rx: 6 });
    b += T(x, base - v * k - 8, label, { anchor: 'middle', size: 12.5, weight: 700, fill: last ? C.redText : C.text });
    b += T(x, base + 20, d, { anchor: 'middle', size: 12.5, weight: 700, fill: last ? C.redText : C.text });
    if (sub) b += T(x, base + 37, sub, { anchor: 'middle', size: 12, fill: C.muted });
  });
  b += T(567, base - 60, '…', { anchor: 'middle', size: 22, weight: 700, fill: C.slate });
  b += L(40, base, 720, base, { stroke: C.navy, w: 1.5 });
  b += P(`M110 ${base + 52} v6 H650 v-6`, { stroke: C.slate });
  b += T(380, base + 76, 'more than 34 years below the 1989 high', { anchor: 'middle', size: 13, weight: 700 });
  write('K', 'nikkei-1989-2024.svg', doc(W, H, b, 'Nikkei 225: a record 38,915 yen at the end of 1989, below 20,000 in March 1992, about 14,000 in August 1992 and 12,879 in October 1998; it first closed above its 1989 high on 22 February 2024, more than 34 years later'));
}

// ---- O: the cost of trading too much (lesson: behavioural-finance-basics) -------------------------
{
  const W = 760;
  const H = 316;
  const xs = [76, 152, 228, 304, 380, 456];
  const y = (v) => 262 - (v - 10000) * (180 / 14000);
  const path = (r) => xs.map((_, i) => 10000 * (1 + r) ** i);
  const M = path(0.179);
  const A = path(0.114);
  let b = T(40, 36, '€10,000 over five years: the market and the most active traders', { size: 16, weight: 700 });
  b += legend(76, 64, [[C.teal, 'Market: 17.9% a year']]) + legend(286, 64, [[C.navy, 'Traded the most: 11.4% a year']]);
  for (const v of [10000, 15000, 20000]) b += L(66, y(v), 466, y(v), { stroke: C.grid, w: 1 }) + T(60, y(v) + 4, eur(v), { anchor: 'end', size: 11.5, fill: C.muted });
  const line = (vals, color) =>
    P(`M${vals.map((v, i) => `${xs[i]} ${r1(y(v))}`).join(' L')}`, { stroke: color, w: 2.5 }) +
    vals.map((v, i) => `<circle cx="${xs[i]}" cy="${r1(y(v))}" r="4.5" fill="${C.white}" stroke="${color}" stroke-width="2.5"/>`).join('');
  b += line(M, C.teal) + line(A, C.navy);
  b += T(468, y(M[5]) + 5, 'about €22,780', { size: 13, weight: 700 }) + T(468, y(A[5]) + 5, 'about €17,160', { size: 13, weight: 700 });
  ['Start', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'].forEach((l, i) => (b += T(xs[i], 284, l, { anchor: 'middle', size: 12, fill: C.muted })));
  b += P(`M588 ${r1(y(M[5]))} h8 V${r1(y(A[5]))} h-8`, { stroke: C.red, w: 2.5 });
  b += T(606, (y(M[5]) + y(A[5])) / 2 - 4, 'more than €5,600', { size: 13.5, weight: 700, fill: C.redText });
  b += T(606, (y(M[5]) + y(A[5])) / 2 + 14, 'mainly trading costs', { size: 12, fill: C.muted });
  b += T(40, 306, 'Barber and Odean: 66,465 US households, 1991–1996. Illustration only: past returns do not repeat.', { size: 11.5, fill: C.muted });
  write('O', 'trading-costs-gap.svg', doc(W, H, b, '€10,000 over five years: at the market return of 17.9% a year it grows to about €22,780; at the 11.4% a year earned by the households that traded the most, to about €17,160. The gap of more than €5,600 came mainly from trading costs'));
}

// ---- P: specific risk and market risk (lesson: types-of-risk) ---------------------------------------
{
  const W = 760;
  const H = 352;
  const grid = (x0, y0, fill, oneOff) => {
    let s = '';
    for (let i = 0; i < 500; i++) {
      const cx = x0 + (i % 25) * 8.6;
      const cy = y0 + Math.floor(i / 25) * 8.6;
      s += R(cx, cy, 6.6, 6.6, oneOff !== undefined && i === oneOff ? C.navy : fill, { rx: 1.2 });
    }
    return s;
  };
  let b = T(40, 36, 'Two kinds of bad news for 500 companies in one portfolio', { size: 16, weight: 700 });
  b += T(24, 72, "A company's key drug fails", { size: 14, weight: 700 }) + T(24, 90, 'specific risk', { size: 12.5, fill: C.muted });
  b += grid(86, 104, C.light, 287);
  const fx = 86 + (287 % 25) * 8.6 + 3.3;
  const fy = 104 + Math.floor(287 / 25) * 8.6 + 3.3;
  b += `<circle cx="${r1(fx)}" cy="${r1(fy)}" r="11" fill="none" stroke="${C.navy}" stroke-width="2"/>`;
  b += T(24, 296, 'Its shares might fall 50%. Spread over 500 companies,', { size: 12.5, fill: C.muted });
  b += T(24, 314, 'that is about −0.1% for the portfolio: tiny.', { size: 12.5, weight: 700 });
  b += L(380, 60, 380, 320, { stroke: C.grid, w: 1.5 });
  b += T(396, 72, 'A deep recession', { size: 14, weight: 700 }) + T(396, 90, 'market risk', { size: 12.5, fill: C.muted });
  b += grid(458, 104, C.slate);
  b += T(396, 296, 'Most shares fall together.', { size: 12.5, fill: C.muted });
  b += T(396, 314, 'The portfolio of 500 falls too.', { size: 12.5, weight: 700 });
  b += T(24, 342, 'Diversifying across many shares reduces specific risk, not market risk.', { size: 13.5, weight: 700, fill: C.redText });
  write('P', 'specific-vs-market-risk.svg', doc(W, H, b, 'A portfolio of 500 companies: if one company\'s key drug fails and its shares fall 50%, the portfolio loses only about 0.1% (specific risk). In a deep recession most shares fall together and the portfolio falls too (market risk). Diversifying across shares reduces specific risk, not market risk'));
}

// ---- T: pump and dump (lesson: chat-groups-and-pump-and-dump) ----------------------------------------
{
  const W = 760;
  const H = 330;
  const y = (p) => 250 - p * (170 / 0.45);
  const pts = [[80, 0.1], [150, 0.1], [210, 0.2], [260, 0.33], [300, 0.4], [350, 0.4], [400, 0.22], [450, 0.1]];
  let b = T(40, 36, 'Pump and dump: how the latecomers lose', { size: 16, weight: 700 });
  b += T(40, 60, 'Share price (illustration)', { size: 12.5, fill: C.muted });
  for (const p of [0.1, 0.2, 0.3, 0.4]) b += L(66, y(p), 490, y(p), { stroke: C.grid, w: 1 }) + T(60, y(p) + 4, eur(p, 2), { anchor: 'end', size: 11.5, fill: C.muted });
  b += R(230, y(0.4) - 6, 120, y(0.3) - y(0.4) + 6, C.pale, { rx: 6 });
  b += T(262, y(0.4) - 14, 'members buy here', { anchor: 'middle', size: 12, weight: 600, fill: C.slate });
  b += P(`M${pts.map(([x, p]) => `${x} ${r1(y(p))}`).join(' L')}`, { stroke: C.navy, w: 2.5 });
  b += P(`M450 ${r1(y(0.1))} L490 ${r1(y(0.06))}`, { stroke: C.navy, w: 2.5, dash: '4 5' });
  const num = (n, x, p, dy = -16) => `<circle cx="${x}" cy="${r1(y(p) + dy)}" r="11" fill="${n === 3 ? C.red : C.teal}"/>` + T(x, y(p) + dy + 4.5, String(n), { anchor: 'middle', size: 12, weight: 700, fill: C.white });
  b += num(1, 115, 0.1) + num(2, 196, 0.27, 0) + num(3, 374, 0.4, -20) + num(4, 462, 0.1, 22);
  const rx = 518;
  const steps = [
    ['Promoter buys 1 million', 'shares at €0.10'],
    ['The chat group hears of a', '"secret breakthrough"'],
    ['Members buy; the promoter', 'sells at about €0.40'],
    ['Buying dries up: back', 'towards €0.10, or lower'],
  ];
  steps.forEach(([a, c], i) => {
    const yy = 84 + i * 46;
    b += `<circle cx="${rx + 10}" cy="${yy}" r="10" fill="${i === 2 ? C.red : C.teal}"/>` + T(rx + 10, yy + 4.5, String(i + 1), { anchor: 'middle', size: 11.5, weight: 700, fill: C.white });
    b += T(rx + 28, yy + 4, a, { size: 12.5, weight: 600 }) + T(rx + 28, yy + 21, c, { size: 12.5, fill: C.muted });
  });
  b += R(24, 268, 712, 50, C.pale, { rx: 10 });
  b += T(40, 289, 'The promoter earns about €300,000.', { size: 13.5, weight: 700, fill: C.redText });
  b += T(40, 307, 'Members who bought at €0.30–0.40 lose most of their money.', { size: 12.5, fill: C.muted });
  write('T', 'pump-and-dump.svg', doc(W, H, b, 'Pump and dump: a promoter buys 1 million shares at €0.10, a chat group is told about a secret breakthrough, members buy and push the price to €0.40, the promoter sells at about €0.40 and earns about €300,000, then the price falls back towards €0.10 or lower and the members who bought at €0.30–0.40 lose most of their money'));
}

// ---- T: the long con, week by week (lesson: relationship-and-crypto-scams) ----------------------------
{
  const W = 760;
  const H = 356;
  const ty = 192;
  const k = 100 / 38000;
  let b = T(40, 36, 'A typical relationship scam, week by week', { size: 16, weight: 700 });
  b += R(40, 54, 14, 14, C.pale, { rx: 3, stroke: C.slate, dash: '3 2', sw: 1 }) + T(62, 66, 'Balance shown in the app (fake)', { size: 12.5, fill: C.muted });
  b += L(40, ty, 720, ty, { stroke: C.navy, w: 2 });
  b += R(48, ty - 6, 156, 12, C.light, { rx: 6 });
  const ev = [
    [126, 'Weeks 1–6', 'friendly chats', 'with a stranger'],
    [290, 'Week 7', 'I made 30%', 'last month', null, true],
    [400, 'Week 8', 'first deposit:', '€500'],
    [520, 'Week 10', 'deposits:', '€20,000'],
    [655, 'Week 12', 'asks to withdraw:', 'First pay 20% tax:', '€7,600', true],
  ];
  ev.forEach(([x, t1, t2, t3, t4, said], i) => {
    const last = i === ev.length - 1;
    if (i) b += `<circle cx="${x}" cy="${ty}" r="7" fill="${C.white}" stroke="${last ? C.red : C.teal}" stroke-width="3"/>`;
    b += T(x, ty + 30, t1, { anchor: 'middle', size: 13, weight: 700, fill: last ? C.redText : C.text });
    b += T(x, ty + 48, t2, { anchor: 'middle', size: 12, fill: C.muted, italic: said && !t4 }) + T(x, ty + 64, t3, { anchor: 'middle', size: 12, fill: C.muted, italic: said });
    if (t4) b += T(x, ty + 80, t4, { anchor: 'middle', size: 12, fill: C.muted, italic: said });
  });
  const fake = (x, v, label) => {
    const h = Math.max(3, v * k);
    return R(x - 30, ty - 12 - h, 60, h, C.pale, { rx: 4, stroke: C.slate, dash: '4 3', sw: 1.2 }) + T(x, ty - 20 - h, label, { anchor: 'middle', size: 12.5, weight: 700 });
  };
  b += fake(400, 650, 'shows €650') + fake(520, 38000, 'shows €38,000');
  b += R(24, 294, 712, 50, C.pale, { rx: 10 });
  b += T(40, 315, 'The "tax" is one more payment to the fraudsters; then the contact disappears.', { size: 13.5, weight: 700, fill: C.redText });
  b += T(40, 333, 'The balance was never real: the money went straight to the scammers.', { size: 12.5, fill: C.muted });
  write('T', 'long-con-timeline.svg', doc(W, H, b, 'A typical relationship scam: weeks 1 to 6 of friendly chats; in week 7 the stranger claims 30% last month; in week 8 a first deposit of €500, and the app shows €650 a week later; in week 10 deposits of €20,000, and the app shows €38,000; in week 12 the victim asks to withdraw and is told to pay 20% tax, €7,600, after which the contact disappears'));
}

// ---- T: what "10% a month" means (lesson: why-fraud-works) -------------------------------------------
{
  const W = 760;
  const H = 320;
  const base = 240;
  const k = 170 / 304482;
  let b = T(40, 36, 'What "10% a month" would mean for €1,000', { size: 16, weight: 700 });
  b += T(40, 60, 'Compounded: 1.10 to the power of 12 = 3.14 a year (calculation only)', { size: 12.5, fill: C.muted });
  for (let i = 0; i <= 5; i++) {
    const v = 1000 * 1.1 ** (12 * i);
    const x = 110 + i * 110;
    const last = i === 5;
    const h = Math.max(2, v * k);
    b += R(x - 32, base - h, 64, h, last ? C.red : C.teal, { rx: h > 8 ? 6 : 1 });
    b += T(x, base - h - 8, eur(Math.round(v)), { anchor: 'middle', size: 12.5, weight: 700, fill: last ? C.redText : C.text });
    b += T(x, base + 20, i ? `Year ${i}` : 'Start', { anchor: 'middle', size: 12, fill: C.muted });
  }
  b += L(60, base, 700, base, { stroke: C.navy, w: 1.5 });
  b += R(24, 266, 712, 46, C.pale, { rx: 10 });
  b += T(40, 285, 'No real investment does that for long. Such promises can only be paid,', { size: 12.5, fill: C.muted });
  b += T(40, 302, "for a while, out of newer investors' money.", { size: 12.5, fill: C.muted });
  write('T', 'ten-percent-a-month.svg', doc(W, H, b, 'A promised 10% a month, compounded, is 3.14 times a year: €1,000 would grow to about €3,138 in one year and about €304,000 in five. No real investment does that for long; such promises are paid, for a while, out of newer investors\' money'));
}

// ---- U: a rate change for a euro investor (lesson: forex) --------------------------------------------
{
  const W = 760;
  const H = 286;
  const defs = arrowDef('fx', C.slate);
  const tile = (x, y, val, o = {}) => R(x, y, 140, 52, C.white, { rx: 10, stroke: o.stroke ?? C.light, sw: o.sw ?? 1.5 }) + T(x + 70, y + 33, val, { anchor: 'middle', size: 18, weight: 700, fill: o.fill ?? C.text });
  let b = T(40, 36, 'EUR/USD moves from 1.10 to 1.12', { size: 16, weight: 700 });
  b += T(250, 66, 'before', { anchor: 'middle', size: 12, weight: 600, fill: C.muted }) + T(490, 66, 'after', { anchor: 'middle', size: 12, weight: 600, fill: C.muted });
  b += T(24, 102, 'One euro buys', { size: 13.5, weight: 700 });
  b += tile(180, 76, '$1.10') + L(328, 102, 412, 102, { stroke: C.slate, w: 2, arrow: 'fx' }) + tile(420, 76, '$1.12');
  b += T(576, 98, 'the euro is', { size: 12.5, fill: C.muted }) + T(576, 116, 'stronger ↑', { size: 13, weight: 700 });
  b += T(24, 164, '$1,000 of US shares', { size: 13.5, weight: 700 }) + T(24, 182, 'is worth, in euros', { size: 12, fill: C.muted });
  b += tile(180, 144, '€909.09') + L(328, 170, 412, 170, { stroke: C.slate, w: 2, arrow: 'fx' }) + tile(420, 144, '€892.86', { stroke: C.red, sw: 2, fill: C.redText });
  b += T(576, 166, 'fewer euros', { size: 13, weight: 700, fill: C.redText }) + T(576, 184, 'for the same shares', { size: 12.5, fill: C.muted });
  b += R(24, 214, 712, 52, C.pale, { rx: 10 });
  b += T(40, 236, 'Even if the US share price does not move, its value in euros changes', { size: 12.5, fill: C.muted });
  b += T(40, 254, 'with the exchange rate: a stronger euro means fewer euros for dollar assets.', { size: 12.5, fill: C.muted });
  write('U', 'eur-usd-change.svg', doc(W, H, b, 'EUR/USD moves from 1.10 to 1.12: one euro now buys $1.12 instead of $1.10, so the euro is stronger, and $1,000 of US shares is worth €892.86 instead of €909.09', defs));
}

// ---- U: 2008 with and without gold (lesson: gold-and-commodities) ------------------------------------
{
  const W = 760;
  const H = 316;
  const base = 250;
  const k = 180 / 10000;
  let b = T(40, 36, '$10,000 through 2008, with and without gold', { size: 16, weight: 700 });
  b += legend(70, 62, [[C.teal, 'S&P 500']]) + legend(190, 62, [[C.light, 'Gold']]);
  const col = (x, label, sub, parts, total) => {
    let s = '';
    let top = base;
    if (total < 10000) s += R(x, base - 10000 * k, 100, (10000 - total) * k - 3, C.white, { rx: 6, stroke: C.slate, dash: '5 4', sw: 1.2 });
    for (const [v, fill, tf] of parts) {
      s += R(x, top - v * k, 100, v * k - (parts.length > 1 ? 1.5 : 0), fill, { rx: 6 });
      s += T(x + 50, top - (v * k) / 2 + 5, `$${v.toLocaleString('en-GB')}`, { anchor: 'middle', size: 12.5, weight: 700, fill: tf });
      top -= v * k;
    }
    s += T(x + 50, base + 20, label, { anchor: 'middle', size: 12.5, weight: 700 }) + T(x + 50, base + 37, sub, { anchor: 'middle', size: 12, fill: C.muted });
    return s;
  };
  b += col(40, 'Start', '', [[10000, C.teal, C.white]], 10000);
  b += col(190, 'All in the S&P 500', 'end of 2008', [[6340, C.teal, C.white]], 6340);
  b += col(340, '80% S&P 500, 20% gold', 'end of 2008', [[5072, C.teal, C.white], [2086, C.light, C.text]], 7158);
  b += T(390, base - 7158 * k - 10, '$7,158', { anchor: 'middle', size: 14, weight: 700, fill: C.redText });
  b += L(30, base, 460, base, { stroke: C.navy, w: 1.5 });
  const rx = 490;
  b += T(rx, 104, 'In 2008:', { size: 13.5, weight: 700 });
  b += T(rx, 126, 'S&P 500 −36.6%', { size: 12.5, fill: C.muted }) + T(rx, 144, 'gold +4.3%', { size: 12.5, fill: C.muted });
  b += T(rx, 182, 'Gold softened the fall:', { size: 13.5, weight: 700, fill: C.redText }) + T(rx, 200, '$818 more that year', { size: 13.5, weight: 700, fill: C.redText });
  b += T(rx, 236, 'In other years, such as', { size: 12.5, fill: C.muted }) + T(rx, 254, '1988–1992, gold lost money.', { size: 12.5, fill: C.muted });
  write('U', 'gold-2008-mix.svg', doc(W, H, b, '$10,000 through 2008: entirely in the S&P 500 (−36.6%) it fell to $6,340; with 80% in the S&P 500 and 20% in gold (+4.3%) it fell to $5,072 + $2,086 = $7,158. In other years, such as 1988–1992, gold lost money'));
}

// ---- W: points or percent? (lesson: reading-market-news) ---------------------------------------------
{
  const W = 760;
  const H = 262;
  const x0 = 220;
  const bw = 480;
  const row = (y, level, share, result) => {
    let s = T(24, y + 18, `Index at ${level}`, { size: 13.5, weight: 700 }) + T(24, y + 36, 'falls 80 points', { size: 12, fill: C.muted });
    s += R(x0, y, bw * (1 - share) - 1.5, 40, C.light, { rx: 5 }) + R(x0 + bw * (1 - share) + 0.5, y, Math.max(1.5, bw * share - 0.5), 40, C.navy, { rx: 1 });
    s += T(x0 + bw, y + 58, result, { anchor: 'end', size: 13.5, weight: 700 });
    return s;
  };
  let b = T(40, 36, 'The same 80 points, two very different moves', { size: 16, weight: 700 });
  b += T(x0, 66, 'Each bar is the whole index; the dark slice is the 80 points.', { size: 12, fill: C.muted });
  b += row(78, '4,000', 0.02, '80 points = −2.0%') + row(156, '40,000', 0.002, '80 points = −0.2%');
  b += T(24, 248, 'Always convert to percent before comparing markets or days.', { size: 13.5, weight: 700, fill: C.redText });
  write('W', 'points-vs-percent.svg', doc(W, H, b, 'An index at 4,000 that falls 80 points loses 2.0%; an index at 40,000 that falls 80 points loses 0.2%. Always convert to percent before comparing'));
}

// ---- B: dilution, smaller slice, same value (lesson: cap-table-and-dilution) ------------------------
{
  const W = 760;
  const H = 316;
  const x0 = 200;
  const bw = 520;
  const seg = (y, parts) => {
    let x = x0;
    let s = '';
    parts.forEach(([f, fill, label, tf], i) => {
      const w = bw * f;
      s += R(x + (i ? 1.5 : 0), y, w - (i ? 1.5 : 0) - (i < parts.length - 1 ? 1.5 : 0), 44, fill, { rx: 6 });
      s += T(x + w / 2, y + 27, label, { anchor: 'middle', size: 12.5, weight: 700, fill: tf });
      x += w;
    });
    return s;
  };
  let b = T(40, 36, 'A new investor: smaller slices, same value', { size: 16, weight: 700 });
  b += T(24, 92, 'Before', { size: 14, weight: 700 }) + T(24, 110, '1,000,000 shares', { size: 12, fill: C.muted });
  b += seg(74, [[0.6, C.teal, 'Anna: 600,000 shares · 60%', C.white], [0.4, C.light, 'Ben: 400,000 · 40%', C.text]]);
  b += T(x0, 136, 'company worth €4m', { size: 12, fill: C.muted });
  b += T(24, 182, 'After', { size: 14, weight: 700 }) + T(24, 200, '1,250,000 shares', { size: 12, fill: C.muted });
  b += seg(164, [[0.48, C.teal, 'Anna: 48%', C.white], [0.32, C.light, 'Ben: 32%', C.text], [0.2, C.navy, 'Investor: 20%', C.white]]);
  b += T(x0, 226, 'company worth €5m, including the investor’s €1m', { size: 12, fill: C.muted });
  b += R(24, 246, 712, 54, C.pale, { rx: 10 });
  b += T(40, 269, 'Anna’s stake is still worth €2.4m: 60% of €4m = 48% of €5m.', { size: 13.5, weight: 700, fill: C.redText });
  b += T(40, 289, 'If the money helps the company grow to €20m, her 48% is worth €9.6m.', { size: 12.5, fill: C.muted });
  write('B', 'cap-table-dilution.svg', doc(W, H, b, 'Before: Anna holds 600,000 of 1,000,000 shares (60%) and Ben 400,000 (40%) of a company worth €4m. After an investor buys 250,000 new shares for €1m: Anna 48%, Ben 32%, investor 20% of a company worth €5m. Anna’s stake is still worth €2.4m'));
}

// ---- D: when a trade settles (lesson: clearing-and-settlement) --------------------------------------
{
  const W = 760;
  const H = 300;
  const defs = arrowDef('st', C.teal) + arrowDef('sr', C.red);
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const dx = (i) => 40 + i * 140;
  let b = T(40, 36, 'A trade made on Monday: when does it settle?', { size: 16, weight: 700 });
  days.forEach((d, i) => {
    b += R(dx(i), 60, 124, 50, i === 0 ? C.teal : C.pale, { rx: 10, stroke: i === 0 ? C.teal : C.light });
    b += T(dx(i) + 62, 82, d, { anchor: 'middle', size: 13, weight: 700, fill: i === 0 ? C.white : C.text });
    b += T(dx(i) + 62, 100, i === 0 ? 'T: you trade' : `T+${i}`, { anchor: 'middle', size: 12, fill: i === 0 ? C.white : C.muted });
  });
  const row = (y, to, label, sub, red) => {
    let s = P(`M${dx(0) + 62} ${y} H${dx(to) + 50}`, { stroke: red ? C.red : C.teal, w: 2.5, arrow: red ? 'sr' : 'st' });
    s += `<circle cx="${dx(0) + 62}" cy="${y}" r="5" fill="${red ? C.red : C.teal}"/>`;
    s += T(dx(to) + 70, y + 5, label, { size: 13, weight: 700, fill: red ? C.redText : C.text });
    s += T(dx(0) + 62, y + 24, sub, { size: 12, fill: C.muted });
    return s;
  };
  b += row(144, 1, 'T+1: settles Tuesday', 'United States since 28 May 2024');
  b += row(200, 2, 'T+2: settles Wednesday', 'EU incl. Vienna, until T+1 starts on 11 October 2027', true);
  b += R(24, 238, 712, 46, C.pale, { rx: 10 });
  b += T(40, 258, 'Settlement is when the shares become yours and the seller gets the money.', { size: 12.5, weight: 600 });
  b += T(40, 276, 'If a day in between is a public holiday, settlement moves to the next business day.', { size: 12.5, fill: C.muted });
  write('D', 'settlement-t1-t2.svg', doc(W, H, b, 'A trade made on Monday settles on Tuesday under T+1, the cycle in the United States since 28 May 2024, and on Wednesday under T+2, the cycle in the EU including Vienna until T+1 starts on 11 October 2027', defs));
}

// ---- F: three kinds of stop when prices fall (lesson: stop-orders) ----------------------------------
{
  const W = 760;
  const H = 340;
  const panel = (px, title, sub, lo, hi, draw) => {
    const y = (p) => 230 - ((p - lo) / (hi - lo)) * 140;
    let s = R(px, 52, 230, 266, C.white, { rx: 12, stroke: C.light });
    s += T(px + 14, 76, title, { size: 13.5, weight: 700 }) + T(px + 14, 93, sub, { size: 12, fill: C.muted });
    return s + draw(y, px);
  };
  const dot = (x, y, fill) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="5.5" fill="${fill}" stroke="${C.white}" stroke-width="2"/>`;
  const level = (px, y, p, label, color, below) => L(px + 14, y(p), px + 216, y(p), { stroke: color, w: 1.5, dash: '5 4' }) + T(px + 216, y(p) + (below ? 14 : -5), label, { anchor: 'end', size: 11.5, weight: 700, fill: color });
  let b = T(40, 36, 'Three kinds of stop when the price falls', { size: 16, weight: 700 });
  b += panel(24, 'Stop at €36', 'you hold at €40', 28, 42, (y, px) =>
    level(px, y, 36, 'stop €36', C.slate) +
    P(`M${px + 20} ${r1(y(40))} L${px + 60} ${r1(y(39))} L${px + 100} ${r1(y(38))}`, { stroke: C.navy, w: 2.5 }) +
    P(`M${px + 100} ${r1(y(38))} L${px + 140} ${r1(y(30))}`, { stroke: C.muted, w: 1.2, dash: '2 4' }) +
    P(`M${px + 140} ${r1(y(30))} L${px + 200} ${r1(y(29.5))}`, { stroke: C.navy, w: 2.5 }) +
    dot(px + 140, y(30), C.red) + T(px + 118, y(30) + 26, 'sold at about €30', { size: 12, weight: 700, fill: C.redText }) +
    T(px + 14, 268, 'Overnight news: the share', { size: 12, fill: C.muted }) + T(px + 14, 285, 'opens at €30. The market order', { size: 12, fill: C.muted }) + T(px + 14, 302, 'fills there, not at €36.', { size: 12, fill: C.muted }));
  b += panel(266, 'Stop €36, limit €35', 'a stop-limit order', 28, 42, (y, px) =>
    level(px, y, 36, 'stop €36', C.slate) + level(px, y, 35, 'limit €35', C.teal, true) +
    P(`M${px + 20} ${r1(y(40))} L${px + 60} ${r1(y(39))} L${px + 100} ${r1(y(38))}`, { stroke: C.navy, w: 2.5 }) +
    P(`M${px + 100} ${r1(y(38))} L${px + 140} ${r1(y(30))}`, { stroke: C.muted, w: 1.2, dash: '2 4' }) +
    P(`M${px + 140} ${r1(y(30))} L${px + 200} ${r1(y(29))}`, { stroke: C.navy, w: 2.5 }) +
    dot(px + 140, y(30), C.slate) + T(px + 118, y(30) + 26, 'not executed', { size: 12, weight: 700 }) +
    T(px + 14, 268, 'The price gaps below the limit,', { size: 12, fill: C.muted }) + T(px + 14, 285, 'so the order does not fill: you', { size: 12, fill: C.muted }) + T(px + 14, 302, 'still hold as it keeps falling.', { size: 12, fill: C.muted }));
  b += panel(508, 'Trailing stop €1', 'you buy at €20', 18, 25, (y, px) =>
    P(`M${px + 20} ${r1(y(19))} H${px + 70} V${r1(y(20))} H${px + 110} V${r1(y(22))} H${px + 150} V${r1(y(23))} H${px + 212}`, { stroke: C.slate, w: 1.5, dash: '5 4' }) +
    T(px + 20, y(18.3), 'stop moves up', { size: 11.5, weight: 700, fill: C.slate }) +
    P(`M${px + 20} ${r1(y(20))} L${px + 70} ${r1(y(21))} L${px + 110} ${r1(y(23))} L${px + 150} ${r1(y(24))} L${px + 190} ${r1(y(23))}`, { stroke: C.navy, w: 2.5 }) +
    T(px + 150, y(24) - 10, '€24', { anchor: 'middle', size: 12, weight: 700 }) +
    dot(px + 190, y(23), C.slate) + T(px + 190, y(23) + 20, '€23', { anchor: 'middle', size: 12, weight: 700 }) +
    T(px + 14, 268, 'At €24 the stop has followed', { size: 12, fill: C.muted }) + T(px + 14, 285, 'to €23. When the price falls', { size: 12, fill: C.muted }) + T(px + 14, 302, 'back to €23, a sell order goes out.', { size: 12, fill: C.muted }));
  write('F', 'stop-orders-three.svg', doc(W, H, b, 'Three stops: a sell stop at €36 is jumped by an overnight gap and fills at about €30; a stop-limit with stop €36 and limit €35 is not executed when the price gaps to €30; a €1 trailing stop bought at €20 follows the price up to €23 when it reaches €24 and triggers when the price falls back to €23'));
}

// ---- G: fund costs over 30 years (lesson: investment-costs) -------------------------------------------
{
  const W = 760;
  const H = 300;
  const x = (yr) => 76 + yr * 13;
  const y = (v) => 250 - (v - 10000) * (170 / 46000);
  const path = (r) => [0, 5, 10, 15, 20, 25, 30].map((yr) => [yr, 10000 * (1 + r) ** yr]);
  const line = (pts, color) => P(`M${pts.map(([yr, v]) => `${x(yr)} ${r1(y(v))}`).join(' L')}`, { stroke: color, w: 2.5 });
  let b = T(40, 36, '€10,000 for 30 years, 6% a year before costs', { size: 16, weight: 700 });
  for (const v of [10000, 30000, 50000]) b += L(66, y(v), 470, y(v), { stroke: C.grid, w: 1 }) + T(60, y(v) + 4, eur(v), { anchor: 'end', size: 11.5, fill: C.muted });
  b += line(path(0.058), C.teal) + line(path(0.045), C.navy);
  [0, 10, 20, 30].forEach((yr) => (b += T(x(yr), 272, yr ? `Year ${yr}` : 'Start', { anchor: 'middle', size: 12, fill: C.muted })));
  b += T(476, y(54300) + 5, 'TER 0.2%: about €54,300', { size: 13, weight: 700 });
  b += T(476, y(37500) + 5, 'TER 1.5%: about €37,500', { size: 13, weight: 700 });
  b += P(`M690 ${r1(y(54300))} h8 V${r1(y(37500))} h-8`, { stroke: C.red, w: 2.5 });
  b += T(686, (y(54300) + y(37500)) / 2 + 2, 'about €16,800', { anchor: 'end', size: 13.5, weight: 700, fill: C.redText });
  b += T(686, (y(54300) + y(37500)) / 2 + 20, 'almost a third', { anchor: 'end', size: 12, fill: C.muted });
  write('G', 'ter-30-years.svg', doc(W, H, b, '€10,000 invested for 30 years at 6% a year before costs grows to about €54,300 with a TER of 0.2% and to about €37,500 with a TER of 1.5%: a difference of about €16,800, almost a third'));
}

// ---- I: the income statement as a staircase (lesson: income-statement) -------------------------------
{
  const W = 760;
  const H = 340;
  const x0 = 290;
  const k = 0.84; // px per € m
  const rows = [
    ['Revenue', 0, 500, 'total'],
    ['Cost of sales', 200, 500, 'minus', '−300'],
    ['Gross profit', 0, 200, 'total'],
    ['Selling, administration and research', 80, 200, 'minus', '−120'],
    ['Depreciation and amortisation', 50, 80, 'minus', '−30'],
    ['Operating profit (EBIT)', 0, 50, 'total'],
    ['Net interest expense', 40, 50, 'minus', '−10'],
    ['Profit before tax', 0, 40, 'total'],
    ['Income tax', 30, 40, 'minus', '−10'],
    ['Net income', 0, 30, 'last'],
  ];
  let b = T(40, 36, 'Alpenrad AG, 2025: from revenue to net income (€ m)', { size: 16, weight: 700 });
  rows.forEach(([label, a, z, kind, txt], i) => {
    const yy = 62 + i * 26;
    const fill = kind === 'minus' ? C.light : kind === 'last' ? C.red : C.teal;
    b += T(x0 - 12, yy + 14, label, { anchor: 'end', size: 12.5, weight: kind === 'minus' ? 500 : 700, fill: kind === 'last' ? C.redText : kind === 'minus' ? C.muted : C.text });
    b += R(x0 + a * k, yy, Math.max(3, (z - a) * k), 19, fill, { rx: 3 });
    b += T(x0 + z * k + 8, yy + 14, txt ?? String(z), { size: 12.5, weight: 700, fill: kind === 'last' ? C.redText : kind === 'minus' ? C.muted : C.text });
  });
  b += L(x0, 56, x0, 322, { stroke: C.navy, w: 1.2 });
  write('I', 'income-staircase.svg', doc(W, H, b, 'Alpenrad AG income statement 2025 in € millions: revenue 500, minus cost of sales 300, gross profit 200; minus selling, administration and research 120 and depreciation and amortisation 30, operating profit (EBIT) 50; minus net interest 10, profit before tax 40; minus income tax 10, net income 30'));
}

// ---- L: the currency can decide your return (lesson: currencies-and-your-investments) ----------------
{
  const W = 760;
  const H = 300;
  const card = (x, head, lines, result, sub, red) => {
    let s = R(x, 56, 344, 222, C.white, { rx: 12, stroke: C.light });
    s += T(x + 18, 84, head, { size: 14, weight: 700 });
    lines.forEach(([a, c], i) => (s += T(x + 18, 116 + i * 30, a, { size: 12.5, fill: C.muted }) + T(x + 326, 116 + i * 30, c, { anchor: 'end', size: 13.5, weight: 700 })));
    s += R(x + 14, 196, 316, 66, red ? C.white : C.pale, { rx: 10, stroke: red ? C.red : C.pale, sw: red ? 2 : 1 });
    s += T(x + 30, 222, result, { size: 15, weight: 700, fill: red ? C.redText : C.text }) + T(x + 30, 244, sub, { size: 12.5, fill: C.muted });
    return s;
  };
  let b = T(40, 36, '€10,000 in a US share, bought at EUR/USD 1.10 ($11,000)', { size: 16, weight: 700 });
  b += card(24, 'The share rises, the euro strengthens', [['Share price in dollars', '+10%: $12,100'], ['EUR/USD a year later', '1.21']], '$12,100 ÷ 1.21 = €10,000', '0% in euros, although the share rose 10%', true);
  b += card(392, 'The share is flat, the euro weakens', [['Share price in dollars', '0%: $11,000'], ['EUR/USD a year later', '1.00']], '$11,000 ÷ 1.00 = €11,000', '+10% in euros, purely from the currency');
  write('L', 'currency-effect-two-cases.svg', doc(W, H, b, '€10,000 in a US share bought at EUR/USD 1.10 is $11,000. If the share rises 10% to $12,100 and the euro strengthens to 1.21, it is worth €10,000: 0% in euros. If the share is flat and the euro weakens to 1.00, it is worth €11,000: +10% purely from the currency'));
}

// ---- M: two savers in a year like 2008 (lesson: lifecycle-investing) ----------------------------------
{
  const W = 760;
  const H = 316;
  const base = 250;
  const k = 170 / 210000;
  let b = T(40, 36, '€200,000, one year before retirement, then a year like 2008', { size: 16, weight: 700 });
  b += legend(60, 62, [[C.teal, 'Shares']]) + legend(160, 62, [[C.light, 'Bonds']]);
  const outline = (x, v) => R(x, base - 200000 * k, 100, (200000 - v) * k - 3, C.white, { rx: 6, stroke: C.slate, dash: '5 4', sw: 1.2 });
  b += R(50, base - 200000 * k, 100, 200000 * k, C.teal, { rx: 6 }) + T(100, base - 200000 * k + 26, '€200,000', { anchor: 'middle', size: 13, weight: 700, fill: C.white });
  b += outline(200, 126900) + R(200, base - 126900 * k, 100, 126900 * k, C.teal, { rx: 6 }) + T(250, base - 126900 * k + 26, '€126,900', { anchor: 'middle', size: 13, weight: 700, fill: C.white });
  const s = 60000 * 0.634 * k;
  const bo = 140000 * 1.201 * k;
  b += R(350, base - s, 100, s, C.teal, { rx: 4 }) + R(350, base - s - 1.5 - bo, 100, bo, C.light, { rx: 6 });
  b += T(400, base - s - bo - 10, '€206,200', { anchor: 'middle', size: 14, weight: 700, fill: C.redText });
  b += T(100, base + 20, 'Start', { anchor: 'middle', size: 12.5, weight: 700 });
  b += T(250, base + 20, 'Saver A', { anchor: 'middle', size: 12.5, weight: 700 }) + T(250, base + 37, '100% shares', { anchor: 'middle', size: 12, fill: C.muted });
  b += T(400, base + 20, 'Saver B', { anchor: 'middle', size: 12.5, weight: 700 }) + T(400, base + 37, '30% shares, 70% bonds', { anchor: 'middle', size: 12, fill: C.muted });
  b += L(36, base, 470, base, { stroke: C.navy, w: 1.5 });
  const rx = 500;
  b += T(rx, 106, 'In 2008 (Damodaran):', { size: 13.5, weight: 700 });
  b += T(rx, 128, 'shares −36.6%', { size: 12.5, fill: C.muted }) + T(rx, 146, '10-year US bonds +20.1%', { size: 12.5, fill: C.muted });
  b += T(rx, 186, 'But in 2022 shares and', { size: 12.5, fill: C.muted }) + T(rx, 204, 'bonds fell together: B would', { size: 12.5, fill: C.muted }) + T(rx, 222, 'also have lost about 18%.', { size: 12.5, fill: C.muted });
  b += T(rx, 258, 'Less in shares lowers risk;', { size: 12.5, weight: 600 }) + T(rx, 276, 'it does not remove it.', { size: 12.5, weight: 600 });
  write('M', 'savers-2008.svg', doc(W, H, b, 'Two savers with €200,000 one year before retirement in a year like 2008 (shares −36.6%, 10-year US bonds +20.1%): saver A with 100% shares has about €126,900 left, saver B with 30% shares and 70% bonds about €206,200. In 2022 both fell, and B would also have lost about 18%'));
}

// ---- Q: a €100 foreign dividend through an Austrian bank (lesson: dividends-and-withholding-tax) -----
{
  const W = 760;
  const H = 300;
  const x0 = 220;
  const bw = 500; // €100
  const bar = (y, parts) => {
    let x = x0;
    let s = '';
    parts.forEach(([v, fill, label, tf], i) => {
      const w = (v / 100) * bw;
      s += R(x + (i ? 1.5 : 0), y, w - (i ? 1.5 : 0) - (i < parts.length - 1 ? 1.5 : 0), 44, fill, { rx: 6 });
      s += T(x + w / 2, y + 27, label, { anchor: 'middle', size: 12.5, weight: 700, fill: tf });
      x += w;
    });
    return s;
  };
  let b = T(40, 36, 'A €100 dividend from abroad, paid through an Austrian bank', { size: 16, weight: 700 });
  b += legend(x0, 64, [[C.slate, 'Foreign tax']]) + legend(x0 + 165, 64, [[C.light, 'Austrian KESt']]) + legend(x0 + 335, 64, [[C.teal, 'Paid to you']]);
  b += T(24, 100, '15% withheld abroad', { size: 13.5, weight: 700 }) + T(24, 118, 'fully credited', { size: 12, fill: C.muted });
  b += bar(82, [[15, C.slate, '€15', C.white], [12.5, C.light, '€12.50', C.text], [72.5, C.teal, '€72.50', C.white]]);
  b += T(x0 + bw, 146, '€27.50 tax in total, as for an Austrian dividend', { anchor: 'end', size: 12, fill: C.muted });
  b += T(24, 186, '25% withheld abroad', { size: 13.5, weight: 700 }) + T(24, 204, 'only €15 credited', { size: 12, fill: C.muted });
  b += bar(168, [[25, C.slate, '€25', C.white], [12.5, C.light, '€12.50', C.text], [62.5, C.teal, '€62.50', C.white]]);
  b += T(x0 + bw, 232, '€37.50 tax in total', { anchor: 'end', size: 13, weight: 700, fill: C.redText });
  b += R(24, 248, 712, 40, C.pale, { rx: 10 });
  b += T(40, 273, 'The extra €10 can sometimes be reclaimed from the foreign tax office; rules and deadlines differ by country.', { size: 12.5, fill: C.muted });
  write('Q', 'dividend-withholding.svg', doc(W, H, b, 'A €100 foreign dividend through an Austrian bank: with 15% foreign withholding, €15 foreign tax plus €12.50 KESt leaves €72.50, as for an Austrian dividend; with 25% withholding, only €15 is credited, so €25 plus €12.50 is €37.50 tax and €62.50 is paid out'));
}

// ---- E: the NYSE opening time in Vienna, 2026 (lesson: time-zones-and-dst) ----------------------------
{
  const W = 760;
  const H = 270;
  const x = (doy) => 40 + (doy / 365) * 680;
  // day of year (0 = 1 January 2026)
  const segs = [[0, 66, false], [66, 87, true], [87, 297, false], [297, 304, true], [304, 365, false]];
  let b = T(40, 36, 'When the NYSE opens, in Vienna time (2026)', { size: 16, weight: 700 });
  segs.forEach(([a, z, special]) => {
    b += R(x(a) + 1, 120, x(z) - x(a) - 2, 40, special ? C.red : C.pale, { rx: 4, stroke: special ? C.red : C.light, sw: 1 });
    if (!special && z - a > 40) b += T((x(a) + x(z)) / 2, 145, '15:30', { anchor: 'middle', size: 13, weight: 700 });
  });
  b += P(`M${r1((x(66) + x(87)) / 2)} 118 V96`, { stroke: C.red, w: 1.5 });
  b += T((x(66) + x(87)) / 2, 76, '8–28 March', { anchor: 'middle', size: 12.5, weight: 700, fill: C.redText }) + T((x(66) + x(87)) / 2, 92, 'opens 14:30', { anchor: 'middle', size: 12.5, weight: 700, fill: C.redText });
  b += P(`M${r1((x(297) + x(304)) / 2)} 118 V96`, { stroke: C.red, w: 1.5 });
  b += T((x(297) + x(304)) / 2, 76, '25–31 October', { anchor: 'middle', size: 12.5, weight: 700, fill: C.redText }) + T((x(297) + x(304)) / 2, 92, 'opens 14:30', { anchor: 'middle', size: 12.5, weight: 700, fill: C.redText });
  b += T(x(0), 180, '1 January', { size: 12, fill: C.muted }) + T(x(365), 180, '31 December', { anchor: 'end', size: 12, fill: C.muted });
  b += R(24, 198, 712, 56, C.pale, { rx: 10 });
  b += T(40, 220, 'The US changes its clocks three weeks earlier in spring and one week later in autumn.', { size: 12.5, weight: 600 });
  b += T(40, 240, 'In those weeks New York is 5 hours behind Vienna, not 6: the NYSE opens at 14:30 and closes at 21:00.', { size: 12.5, fill: C.muted });
  write('E', 'nyse-in-vienna-2026.svg', doc(W, H, b, 'In 2026 the NYSE opens at 15:30 Vienna time, except from 8 to 28 March and from 25 to 31 October, when it opens at 14:30 and closes at 21:00, because the US changes its clocks on different dates than Europe'));
}

// ---- V: a rights issue, 1 for 4 at €16 (lesson: capital-increases-and-rights-issues) ------------------
{
  const W = 760;
  const H = 300;
  const tile = (x, y, label, fill, tf) => R(x, y, 66, 50, fill, { rx: 8 }) + T(x + 33, y + 31, label, { anchor: 'middle', size: 14, weight: 700, fill: tf });
  let b = T(40, 36, 'Alpenrad AG rights issue: 1 new share for 4, at €16 (fictional)', { size: 16, weight: 700 });
  b += T(40, 70, 'For every 4 shares you hold, you may buy 1 new share:', { size: 13, weight: 600, fill: C.muted });
  for (let i = 0; i < 4; i++) b += tile(40 + i * 74, 84, '€20', C.teal, C.white);
  b += T(354, 116, '+', { anchor: 'middle', size: 22, weight: 700, fill: C.slate }) + tile(370, 84, '€16', C.light, C.text);
  b += T(456, 116, '=', { anchor: 'middle', size: 22, weight: 700, fill: C.slate });
  b += T(476, 106, '€96 for 5 shares', { size: 14, weight: 700 }) + T(476, 126, '€96 ÷ 5 = €19.20 each', { size: 14, weight: 700, fill: C.redText });
  b += T(40, 168, 'The whole company: (€200m + €40m) ÷ 12.5 million shares = €19.20, the theoretical price after the issue.', { size: 12.5, fill: C.muted });
  b += R(24, 186, 712, 92, C.pale, { rx: 10 });
  b += T(40, 212, 'Value of one subscription right', { size: 13.5, weight: 700 });
  b += T(40, 234, '€20 − €19.20 = €0.80. Check: 4 rights (€3.20) + €16 = €19.20, the price of one new share.', { size: 12.5, fill: C.muted });
  b += T(40, 260, 'Theoretical values: market prices can differ.', { size: 12.5, fill: C.muted });
  write('V', 'rights-issue.svg', doc(W, H, b, 'Fictional Alpenrad AG rights issue, 1 for 4 at €16 with the share at €20: 4 old shares at €20 plus 1 new at €16 is €96 for 5 shares, €19.20 each, the theoretical price after the issue; one subscription right is worth €0.80 in theory'));
}

// ---- V: a buyback and earnings per share (lesson: share-buybacks) --------------------------------------
{
  const W = 760;
  const H = 300;
  const x0 = 200;
  const sw = 32;
  const shares = (y, n, half) => {
    let s = '';
    for (let i = 0; i < 10; i++) {
      const gone = half && i === 9;
      s += R(x0 + i * sw, y, (gone ? sw / 2 : sw) - 3, 36, gone ? C.white : i >= 9 && half ? C.teal : C.teal, { rx: 4 });
      if (gone) s += R(x0 + i * sw, y, sw / 2 - 3, 36, C.teal, { rx: 4 }) + R(x0 + i * sw + sw / 2, y, sw / 2 - 3, 36, C.white, { rx: 4, stroke: C.slate, dash: '3 3', sw: 1 });
    }
    return s;
  };
  let b = T(40, 36, 'Alpenrad AG buys back 5% of its shares (fictional)', { size: 16, weight: 700 });
  b += T(24, 82, 'Before', { size: 13.5, weight: 700 }) + T(24, 100, '10 million shares', { size: 12, fill: C.muted });
  b += shares(70, 10, false);
  b += T(x0 + 10 * sw + 14, 84, '€50m ÷ 10m shares', { size: 12.5, fill: C.muted }) + T(x0 + 10 * sw + 14, 102, '= €5.00 a share', { size: 13.5, weight: 700 });
  b += T(24, 152, 'After', { size: 13.5, weight: 700 }) + T(24, 170, '9.5 million shares', { size: 12, fill: C.muted });
  b += shares(140, 9.5, true);
  b += T(x0 + 10 * sw + 14, 154, '€50m ÷ 9.5m shares', { size: 12.5, fill: C.muted }) + T(x0 + 10 * sw + 14, 172, '= €5.26 a share', { size: 13.5, weight: 700, fill: C.redText });
  b += T(24, 200, '500,000 shares bought at €100 and cancelled: with the same profit, earnings per share are about 5.3% higher.', { size: 12, fill: C.muted });
  b += R(24, 214, 712, 66, C.pale, { rx: 10 });
  b += T(40, 240, 'But the company now has €50m less cash.', { size: 13, weight: 700 });
  b += T(40, 262, 'A higher EPS does not automatically mean a more valuable company.', { size: 12.5, fill: C.muted });
  write('V', 'buyback-eps.svg', doc(W, H, b, 'Fictional Alpenrad AG with a profit of €50m: 10 million shares give earnings per share of €5.00; after buying back and cancelling 500,000 shares at €100, 9.5 million shares give €5.26, about 5.3% higher, but the company has €50m less cash'));
}

// ---- H: where a 2% dividend goes (lesson: etf-structures) ----------------------------------------------
{
  const W = 760;
  const H = 286;
  const base = 240;
  const k = 120 / 10200;
  let b = T(40, 36, 'Two ETFs on the same index: where a 2% dividend goes', { size: 16, weight: 700 });
  const col = (x, title, sub) => T(x, 70, title, { size: 14, weight: 700 }) + T(x, 88, sub, { size: 12.5, fill: C.muted });
  b += col(40, 'Distributing', 'the dividend is paid out');
  b += R(60, base - 10000 * k, 110, 10000 * k, C.teal, { rx: 6 }) + T(115, base - 10000 * k / 2 + 5, '€10,000', { anchor: 'middle', size: 13, weight: 700, fill: C.white });
  b += R(200, base - 200 * k, 110, 200 * k, C.light, { rx: 1 }) + T(255, base - 200 * k - 10, 'about €200', { anchor: 'middle', size: 13, weight: 700 });
  b += T(115, base + 20, 'the ETF', { anchor: 'middle', size: 12, fill: C.muted }) + T(255, base + 20, 'cash to you', { anchor: 'middle', size: 12, fill: C.muted }) + T(255, base + 36, '(minus costs)', { anchor: 'middle', size: 12, fill: C.muted });
  b += L(380, 64, 380, 260, { stroke: C.grid, w: 1.5 });
  b += col(400, 'Accumulating', 'the dividend stays in the fund');
  b += R(430, base - 10000 * k, 110, 10000 * k, C.teal, { rx: 6 }) + T(485, base - 10000 * k / 2 + 5, '€10,000', { anchor: 'middle', size: 13, weight: 700, fill: C.white });
  b += R(430, base - 10000 * k - 1.5 - 200 * k, 110, 200 * k, C.red, { rx: 1 });
  b += T(552, base - 10000 * k - 4, 'about €200 more', { size: 13, weight: 700, fill: C.redText }) + T(552, base - 10000 * k + 14, 'in the fund’s value', { size: 12, fill: C.muted });
  b += T(485, base + 20, 'the ETF', { anchor: 'middle', size: 12, fill: C.muted });
  b += L(40, base, 340, base, { stroke: C.navy, w: 1.5 }) + L(410, base, 720, base, { stroke: C.navy, w: 1.5 });
  write('H', 'etf-dividends.svg', doc(W, H, b, 'Two ETFs worth €10,000 on the same index, whose shares pay 2% dividends: the distributing ETF pays about €200 in cash (minus costs); the accumulating ETF pays nothing out, and its value is about €200 higher instead'));
}

// ---- B: a round and a liquidation preference (lesson: funding-rounds) ---------------------------------
{
  const W = 760;
  const H = 300;
  const seg = (x, y, w, parts) => {
    let xx = x;
    let s = '';
    parts.forEach(([f, fill, label, tf], i) => {
      const ww = w * f;
      s += R(xx + (i ? 1.5 : 0), y, ww - (i ? 1.5 : 0) - (i < parts.length - 1 ? 1.5 : 0), 44, fill, { rx: 6 });
      s += T(xx + ww / 2, y + 27, label, { anchor: 'middle', size: 12.5, weight: 700, fill: tf });
      xx += ww;
    });
    return s;
  };
  let b = T(40, 36, 'A funding round, and what a liquidation preference does', { size: 16, weight: 700 });
  b += T(24, 72, 'The round', { size: 14, weight: 700 }) + T(24, 90, '€4m pre-money + €1m = €5m post-money', { size: 12.5, fill: C.muted });
  b += seg(24, 102, 330, [[0.8, C.teal, 'Founder 80%', C.white], [0.2, C.navy, '20%', C.white]]);
  b += T(24, 168, '€1m ÷ €5m = 20% for the investor (dark)', { size: 12.5, weight: 600 });
  b += L(380, 60, 380, 250, { stroke: C.grid, w: 1.5 });
  b += T(400, 72, 'Later: sold for only €3m', { size: 14, weight: 700 }) + T(400, 90, 'with a 1x liquidation preference', { size: 12.5, fill: C.muted });
  b += seg(400, 102, 336, [[1 / 3, C.navy, '€1m first', C.white], [2 / 3, C.teal, '€2m to the others', C.white]]);
  b += T(400, 168, 'The investor gets its €1m back first.', { size: 13, weight: 700, fill: C.redText });
  b += T(400, 188, 'Whether it also shares in the rest', { size: 12.5, fill: C.muted }) + T(400, 206, 'depends on the negotiated terms.', { size: 12.5, fill: C.muted });
  b += R(24, 226, 712, 54, C.pale, { rx: 10 });
  b += T(40, 248, 'At 20% of €3m the investor would get €600,000; the preference gives it €1m.', { size: 12.5, weight: 600 });
  b += T(40, 267, 'Preferences protect investors in weak outcomes, at the expense of the other shareholders.', { size: 12.5, fill: C.muted });
  write('B', 'funding-round-preference.svg', doc(W, H, b, 'An investor puts €1m into a company valued at €4m before the round: €5m after, so the investor owns 20% and the founder 80%. If the company is later sold for only €3m, a 1x liquidation preference gives the investor its €1m back first and the remaining €2m goes to the other shareholders'));
}

// ---- B: free float and market value at an IPO (lesson: listing-day) -----------------------------------
{
  const W = 760;
  const H = 290;
  const x0 = 40;
  const bw = 680;
  let b = T(40, 36, 'An IPO: 15 of 50 million shares sold at €20', { size: 16, weight: 700 });
  b += R(x0, 66, bw * 0.3 - 1.5, 48, C.teal, { rx: 6 }) + R(x0 + bw * 0.3 + 1.5, 66, bw * 0.7 - 1.5, 48, C.light, { rx: 6 });
  b += T(x0 + bw * 0.12, 95, '15m sold · 30%', { anchor: 'middle', size: 12.5, weight: 700, fill: C.white });
  b += T(x0 + bw * 0.65, 95, '35m kept by long-term owners', { anchor: 'middle', size: 12.5, weight: 700 });
  b += L(x0 + bw * 0.25, 58, x0 + bw * 0.25, 122, { stroke: C.red, w: 2, dash: '4 3' });
  b += T(x0 + bw * 0.25, 140, 'prime market minimum free float: 25%', { anchor: 'middle', size: 12, weight: 700, fill: C.redText });
  b += R(24, 160, 346, 70, C.white, { rx: 10, stroke: C.light });
  b += T(40, 186, 'Raised in the IPO', { size: 12.5, fill: C.muted }) + T(40, 212, '15m × €20 = €300m', { size: 16, weight: 700 });
  b += R(390, 160, 346, 70, C.white, { rx: 10, stroke: C.light });
  b += T(406, 186, 'Market capitalisation', { size: 12.5, fill: C.muted }) + T(406, 212, '50m × €20 = €1bn', { size: 16, weight: 700 });
  b += T(24, 262, 'Market value counts all shares, not just the ones sold. In Vienna’s prime market the free float', { size: 12.5, fill: C.muted });
  b += T(24, 280, 'must also be worth at least €20m.', { size: 12.5, fill: C.muted });
  write('B', 'ipo-free-float.svg', doc(W, H, b, 'A company with 50 million shares sells 15 million in its IPO at €20: it raises €300m, its market capitalisation is €1bn, and the free float is 30%, above the prime market minimum of 25%'));
}

// ---- C: one ADR, ten shares (lesson: adrs-and-gdrs) ----------------------------------------------------
{
  const W = 760;
  const H = 250;
  const defs = arrowDef('adr', C.slate);
  let b = T(40, 36, 'An ADR with a ratio of 1 ADR = 10 shares', { size: 16, weight: 700 });
  b += T(40, 66, 'Shares in the home market, about $4 each', { size: 12.5, weight: 600, fill: C.muted });
  for (let i = 0; i < 10; i++) b += R(40 + (i % 5) * 62, 80 + Math.floor(i / 5) * 54, 54, 44, C.teal, { rx: 6 }) + T(67 + (i % 5) * 62, 107 + Math.floor(i / 5) * 54, '$4', { anchor: 'middle', size: 13, weight: 700, fill: C.white });
  b += L(370, 130, 446, 130, { stroke: C.slate, w: 2.5, arrow: 'adr' });
  b += T(408, 118, 'held by the', { anchor: 'middle', size: 11.5, fill: C.muted }) + T(408, 152, 'depositary bank', { anchor: 'middle', size: 11.5, fill: C.muted });
  b += R(460, 80, 200, 98, C.white, { rx: 12, stroke: C.red, sw: 2 });
  b += T(560, 112, '1 ADR', { anchor: 'middle', size: 15, weight: 700 }) + T(560, 140, '10 × $4 = about $40', { anchor: 'middle', size: 14, weight: 700, fill: C.redText }) + T(560, 162, 'traded in the US', { anchor: 'middle', size: 12, fill: C.muted });
  b += T(40, 226, 'Small differences come from fees, exchange rates and timing.', { size: 12.5, fill: C.muted });
  write('C', 'adr-ratio.svg', doc(W, H, b, 'With a ratio of 1 ADR = 10 shares and the shares at about $4 in their home market, one ADR should trade at about $40, apart from small differences due to fees, exchange rates and timing', defs));
}

// ---- G: what it takes to break even (lesson: break-even-and-small-trades) ------------------------------
{
  const W = 760;
  const H = 288;
  const x0 = 240;
  const k = 90; // px per percent
  let b = T(40, 36, 'How far the price must rise before you break even', { size: 16, weight: 700 });
  b += T(24, 84, '100 shares, about €5,000', { size: 13.5, weight: 700 }) + T(24, 102, 'spread + €5 fee each way', { size: 12, fill: C.muted });
  b += R(x0, 70, 0.3 * k, 40, C.teal, { rx: 4 }) + T(x0 + 0.3 * k + 12, 95, '+0.3%: the bid from €50.00 to €50.15', { size: 13, weight: 700 });
  b += T(24, 154, 'A €200 trade', { size: 13.5, weight: 700 }) + T(24, 172, '€5 fee each way', { size: 12, fill: C.muted });
  b += R(x0, 140, 5 * k, 40, C.red, { rx: 6 }) + T(x0 + 5 * k + 12, 165, '+5%', { size: 15, weight: 700, fill: C.redText });
  b += T(x0, 198, 'just to cover the fees, before any spread or tax', { size: 12, fill: C.muted });
  b += R(24, 214, 712, 60, C.pale, { rx: 10 });
  b += T(40, 239, 'Fixed fees weigh much more on small amounts:', { size: 12.5, fill: C.muted });
  b += T(40, 258, 'trading them often can cost more than shares can earn.', { size: 12.5, fill: C.muted });
  write('G', 'break-even-small-trades.svg', doc(W, H, b, 'With 100 shares bought at €50.05 and €5 fees each way, the bid must rise from €50.00 to €50.15, about 0.3%, to break even; with a €200 trade and €5 fees each way, the share must rise 5% just to cover the fees'));
}

// ---- G: 20 years of 2% inflation on cash (lesson: inflation-and-real-returns) -------------------------
{
  const W = 760;
  const H = 300;
  const x = (yr) => 80 + yr * 20;
  const y = (v) => 236 - (v - 5000) * (160 / 6000);
  let b = T(40, 36, '€10,000 in cash for 20 years, with prices rising 2% a year', { size: 16, weight: 700 });
  for (const v of [6000, 8000, 10000]) b += L(70, y(v), 490, y(v), { stroke: C.grid, w: 1 }) + T(64, y(v) + 4, eur(v), { anchor: 'end', size: 11.5, fill: C.muted });
  b += L(x(0), y(10000), x(20), y(10000), { stroke: C.navy, w: 2.5 });
  const pts = Array.from({ length: 21 }, (_, t) => [t, 10000 / 1.02 ** t]);
  b += P(`M${pts.map(([t, v]) => `${x(t)} ${r1(y(v))}`).join(' L')}`, { stroke: C.teal, w: 2.5 });
  b += T(x(20) + 10, y(10000) + 5, 'on the account: €10,000', { size: 13, weight: 700 });
  b += T(x(20) + 10, y(6730) + 5, 'what it buys: about €6,730', { size: 13, weight: 700, fill: C.redText });
  [0, 5, 10, 15, 20].forEach((t) => (b += T(x(t), 258, t ? `Year ${t}` : 'Start', { anchor: 'middle', size: 12, fill: C.muted })));
  b += T(40, 288, 'In today’s money: €10,000 ÷ 1.02²⁰ (about 1.49). Inflation quietly takes about a third.', { size: 12.5, fill: C.muted });
  write('G', 'inflation-20-years.svg', doc(W, H, b, '€10,000 kept in cash for 20 years without interest, while prices rise 2% a year, still shows €10,000 on the account but buys only what about €6,730 bought at the start'));
}

// ---- I: from operating cash flow to what is left (lesson: cash-flow-statement) -------------------------
{
  const W = 760;
  const H = 260;
  const x0 = 260;
  const k = 8; // px per € m
  const rows = [
    ['Cash flow from operations', 0, 50, 'total'],
    ['Capital expenditure (capex)', 15, 50, 'minus', '−35'],
    ['Free cash flow', 0, 15, 'total'],
    ['Dividends paid', 3, 15, 'minus', '−12'],
    ['Left over', 0, 3, 'last'],
  ];
  let b = T(40, 36, 'Alpenrad AG, 2025: free cash flow and the dividend (€ m)', { size: 16, weight: 700 });
  rows.forEach(([label, a, z, kind, txt], i) => {
    const yy = 62 + i * 30;
    const fill = kind === 'minus' ? C.light : kind === 'last' ? C.red : C.teal;
    b += T(x0 - 12, yy + 16, label, { anchor: 'end', size: 13, weight: kind === 'minus' ? 500 : 700, fill: kind === 'last' ? C.redText : kind === 'minus' ? C.muted : C.text });
    b += R(x0 + a * k, yy, Math.max(3, (z - a) * k), 22, fill, { rx: 3 });
    b += T(x0 + z * k + 8, yy + 16, txt ?? String(z), { size: 13, weight: 700, fill: kind === 'last' ? C.redText : kind === 'minus' ? C.muted : C.text });
  });
  b += L(x0, 56, x0, 210, { stroke: C.navy, w: 1.2 });
  b += R(24, 220, 712, 30, C.pale, { rx: 8 });
  b += T(40, 240, 'The €12m dividend was covered by free cash flow (€0.75 per share), with €3m to spare.', { size: 12.5, fill: C.muted });
  write('I', 'free-cash-flow-alpenrad.svg', doc(W, H, b, 'Alpenrad AG 2025 in € millions: cash flow from operations 50 minus capital expenditure 35 gives free cash flow of 15; minus dividends of 12 leaves 3, so the dividend was covered by free cash flow'));
}

// ---- I: one share and three ratios (lesson: valuation-ratios) -------------------------------------------
{
  const W = 760;
  const H = 300;
  const card = (x, head, lines, result, red) => {
    let s = R(x, 74, 224, 170, C.white, { rx: 12, stroke: red ? C.red : C.light, sw: red ? 2 : 1.5 });
    s += T(x + 16, 100, head, { size: 13.5, weight: 700 });
    lines.forEach((l, i) => (s += T(x + 16, 124 + i * 19, l, { size: 12.5, fill: C.muted })));
    s += T(x + 16, 222, result, { size: 17, weight: 700, fill: red ? C.redText : C.text });
    return s;
  };
  let b = T(40, 36, 'Alpenrad AG at €24 a share: three ways to look at the price', { size: 16, weight: 700 });
  b += T(40, 60, '20 million shares, so a market value of €24 × 20m = €480m', { size: 12.5, fill: C.muted });
  b += card(24, 'Price to earnings', ['Profit per share: €1.50', 'You pay €16 for each €1', 'of last year’s profit'], 'P/E = 24 ÷ 1.50 = 16', true);
  b += card(268, 'Price to book', ['Book value per share: €10', 'The price is 2.4 times', 'the accounting equity'], 'P/B = 24 ÷ 10 = 2.4');
  b += card(512, 'Enterprise value', ['€480m + debt €160m', '− cash €40m = €600m', 'EBITDA: €80m'], 'EV/EBITDA = 7.5');
  b += T(24, 278, 'A ratio is only a starting point: compare it with the company’s own past and similar companies.', { size: 12.5, fill: C.muted });
  write('I', 'valuation-alpenrad.svg', doc(W, H, b, 'Alpenrad AG at €24 a share with 20 million shares has a market value of €480m: a P/E of 24 ÷ 1.50 = 16, a P/B of 24 ÷ 10 = 2.4, and an enterprise value of €480m + €160m debt − €40m cash = €600m, or 7.5 times EBITDA of €80m'));
}

// ---- I: can Alpenrad carry its debt? (lesson: debt-and-financial-health) --------------------------------
{
  const W = 760;
  const H = 290;
  const x0 = 220;
  const k = 2.6; // px per € m
  let b = T(40, 36, 'Alpenrad AG: two quick checks on its debt (€ m)', { size: 16, weight: 700 });
  b += T(24, 76, 'Net debt', { size: 13.5, weight: 700 }) + T(24, 94, 'financial debt − cash', { size: 12, fill: C.muted });
  b += R(x0, 62, 160 * k, 30, C.light, { rx: 4 }) + R(x0 + 120 * k + 1.5, 62, 40 * k - 1.5, 30, C.white, { rx: 4, stroke: C.slate, dash: '4 3', sw: 1 });
  b += R(x0, 62, 120 * k - 1.5, 30, C.slate, { rx: 4 });
  b += T(x0 + 60 * k, 82, '€120m net debt', { anchor: 'middle', size: 12.5, weight: 700, fill: C.white }) + T(x0 + 140 * k, 82, '−40 cash', { anchor: 'middle', size: 11.5, fill: C.muted });
  b += T(x0, 116, '€120m ÷ EBITDA €80m = 1.5 years of EBITDA', { size: 13, weight: 700 });
  b += T(24, 168, 'Interest cover', { size: 13.5, weight: 700 }) + T(24, 186, 'EBIT ÷ interest', { size: 12, fill: C.muted });
  b += R(x0, 154, 10 * k - 1.5, 30, C.slate, { rx: 4 }) + R(x0 + 10 * k + 1.5, 154, 40 * k - 1.5, 30, C.teal, { rx: 4 });
  b += T(x0 + 5 * k, 174, '10', { anchor: 'middle', size: 12, weight: 700, fill: C.white }) + T(x0 + 30 * k, 174, 'EBIT €50m', { anchor: 'middle', size: 12.5, weight: 700, fill: C.white });
  b += T(x0, 208, '€50m ÷ €10m interest = 5 times', { size: 13, weight: 700 });
  b += R(24, 226, 712, 50, C.pale, { rx: 10 });
  b += T(40, 248, 'Operating profit could fall by 80% before it no longer covered the interest.', { size: 13, weight: 700, fill: C.redText });
  b += T(40, 266, 'Check the notes too: when the debt is due, and on what terms.', { size: 12.5, fill: C.muted });
  write('I', 'debt-health-alpenrad.svg', doc(W, H, b, 'Alpenrad AG has financial debt of €160m and cash of €40m: net debt of €120m, or 1.5 times its EBITDA of €80m. Its operating profit of €50m covers interest of €10m five times, so it could fall by 80% before no longer covering the interest'));
}

// ---- P: sizing a position by the amount at risk (lesson: position-sizing-and-exits) --------------------
{
  const W = 760;
  const H = 280;
  const defs = arrowDef('ps', C.slate);
  const step = (x, head, big, sub, red) =>
    R(x, 66, 214, 120, C.white, { rx: 12, stroke: red ? C.red : C.light, sw: red ? 2 : 1.5 }) +
    T(x + 16, 92, head, { size: 13, weight: 700 }) + T(x + 16, 130, big, { size: 19, weight: 700, fill: red ? C.redText : C.text }) +
    sub.map((s, i) => T(x + 16, 156 + i * 18, s, { size: 12, fill: C.muted })).join('');
  let b = T(40, 36, 'Sizing a position by how much you could lose', { size: 16, weight: 700 });
  b += step(24, '1. Risk per idea', '€200', ['1% of a €20,000 account'], false);
  b += L(244, 126, 268, 126, { stroke: C.slate, w: 2, arrow: 'ps' });
  b += step(272, '2. Risk per share', '€5', ['buy at €50, planned exit at €45'], false);
  b += L(492, 126, 516, 126, { stroke: C.slate, w: 2, arrow: 'ps' });
  b += step(520, '3. Position size', '40 shares', ['€200 ÷ €5 = 40', 'worth €2,000'], true);
  b += R(24, 204, 712, 60, C.pale, { rx: 10 });
  b += T(40, 228, 'If the exit works, a wrong idea costs about €200. A gap can still jump over the exit,', { size: 12.5, fill: C.muted });
  b += T(40, 248, 'so a concentration limit (for example no share above 5%) adds a second layer.', { size: 12.5, fill: C.muted });
  write('P', 'position-size-by-risk.svg', doc(W, H, b, 'Risking 1% of a €20,000 account means €200 per idea; buying at €50 with a planned exit at €45 risks €5 per share, so the position is €200 ÷ €5 = 40 shares, worth €2,000', defs));
}

// ---- V: a spin-off splits the value (lesson: spin-offs) ------------------------------------------------
{
  const W = 760;
  const H = 270;
  const base = 200;
  const k = 130 / 3000;
  let b = T(40, 36, 'Alpenrad AG spins off its e-bike unit, Voltrad (fictional)', { size: 16, weight: 700 });
  b += legend(70, 62, [[C.teal, 'Alpenrad']]) + legend(190, 62, [[C.navy, 'Voltrad']]);
  b += R(80, base - 3000 * k, 120, 3000 * k, C.teal, { rx: 6 }) + T(140, base - 3000 * k / 2 + 5, '€3,000', { anchor: 'middle', size: 14, weight: 700, fill: C.white });
  b += R(300, base - 2400 * k, 120, 2400 * k, C.teal, { rx: 6 }) + R(300, base - 2400 * k - 1.5 - 600 * k, 120, 600 * k, C.navy, { rx: 6 });
  b += T(360, base - 2400 * k / 2 + 5, '€2,400', { anchor: 'middle', size: 13, weight: 700, fill: C.white }) + T(360, base - 2400 * k - 600 * k / 2 + 3, '€600', { anchor: 'middle', size: 12.5, weight: 700, fill: C.white });
  b += T(360, base - 3000 * k - 10, '€3,000', { anchor: 'middle', size: 14, weight: 700, fill: C.redText });
  b += T(140, base + 20, 'Before', { anchor: 'middle', size: 12.5, weight: 700 }) + T(140, base + 37, '100 Alpenrad × €30', { anchor: 'middle', size: 12, fill: C.muted });
  b += T(360, base + 20, 'After', { anchor: 'middle', size: 12.5, weight: 700 }) + T(360, base + 37, '100 × €24 + 25 Voltrad × €24', { anchor: 'middle', size: 12, fill: C.muted });
  b += L(60, base, 450, base, { stroke: C.navy, w: 1.5 });
  const rx = 490;
  b += T(rx, 108, '1 Voltrad share for', { size: 13, weight: 600 }) + T(rx, 126, 'every 4 Alpenrad shares', { size: 13, weight: 600 });
  b += T(rx, 164, 'The value was split,', { size: 13.5, weight: 700, fill: C.redText }) + T(rx, 182, 'not created.', { size: 13.5, weight: 700, fill: C.redText });
  b += T(rx, 214, 'From now on the two shares', { size: 12.5, fill: C.muted }) + T(rx, 232, 'move independently.', { size: 12.5, fill: C.muted });
  write('V', 'spin-off-value.svg', doc(W, H, b, 'Fictional spin-off: 100 Alpenrad shares at €30 are worth €3,000; with 1 Voltrad share for every 4 Alpenrad shares, after the spin-off 100 Alpenrad shares at €24 and 25 Voltrad shares at €24 are still worth €3,000'));
}

// ---- R: the thresholds in an Austrian takeover (lesson: takeovers) ---------------------------------------
{
  const W = 760;
  const H = 280;
  const defs = arrowDef('tk', C.red);
  const x = (p) => 50 + p * 6.6;
  let b = T(40, 36, 'Thresholds in an Austrian takeover', { size: 16, weight: 700 });
  b += R(x(0), 110, x(100) - x(0), 26, C.pale, { rx: 6, stroke: C.light });
  b += R(x(30), 110, x(90) - x(30), 26, C.light, { rx: 0 });
  b += R(x(90), 110, x(100) - x(90), 26, C.teal, { rx: 6 });
  for (const p of [0, 30, 50, 90, 100]) b += T(x(p), 154, `${p}%`, { anchor: 'middle', size: 12, fill: C.muted });
  b += L(x(30), 100, x(30), 140, { stroke: C.navy, w: 2 }) + L(x(90), 100, x(90), 140, { stroke: C.navy, w: 2 });
  b += T(x(30), 56, 'More than 30%: control', { size: 13, weight: 700 }) + T(x(30), 74, 'notify the Takeover Commission and, within', { size: 12, fill: C.muted }) + T(x(30), 90, '20 trading days, offer to buy all shares', { size: 12, fill: C.muted });
  b += T(x(90), 182, 'At least 90%', { anchor: 'end', size: 13, weight: 700 }) + T(x(90), 200, 'squeeze-out possible', { anchor: 'end', size: 12, fill: C.muted });
  b += P(`M${x(28)} 123 H${x(31) + 4}`, { stroke: C.red, w: 3, arrow: 'tk' });
  b += T(x(28) - 8, 182, '28% → 31%', { size: 13, weight: 700, fill: C.redText });
  b += R(24, 220, 712, 46, C.pale, { rx: 10 });
  b += T(40, 240, 'Example: an investor with 28% buys another 3%. At 31% it must notify the Takeover Commission', { size: 12.5, fill: C.muted });
  b += T(40, 258, 'and, within 20 trading days, announce an offer to buy the shares of all other shareholders.', { size: 12.5, fill: C.muted });
  write('R', 'takeover-thresholds.svg', doc(W, H, b, 'Austrian takeover thresholds: more than 30% of the voting rights means control, so the buyer must notify the Takeover Commission and offer to buy all shares within 20 trading days; from 90% a squeeze-out of the remaining shareholders is possible. An investor going from 28% to 31% crosses the first threshold', defs));
}

// ---- H: tracking difference on one index (lesson: tracking-and-costs) -----------------------------------
{
  const W = 760;
  const H = 260;
  const x0 = 200;
  const k = 40; // px per percent
  let b = T(40, 36, 'One index, two ETFs, one year', { size: 16, weight: 700 });
  const row = (y, label, sub, v, fill, note, noteFill) => {
    let s = T(24, y + 17, label, { size: 13.5, weight: 700 }) + T(24, y + 35, sub, { size: 12, fill: C.muted });
    s += R(x0, y, v * k, 40, fill, { rx: 6 }) + T(x0 + v * k - 12, y + 26, `+${v.toFixed(1)}%`, { anchor: 'end', size: 13, weight: 700, fill: fill === C.light ? C.text : C.white });
    if (note) s += T(x0 + 8 * k + 14, y + 26, note, { size: 13, weight: 700, fill: noteFill ?? C.text });
    return s;
  };
  b += row(60, 'Index', 'the benchmark', 8.0, C.navy);
  b += row(112, 'ETF A', 'TER 0.2%', 7.8, C.teal, 'difference: −0.2 points');
  b += row(164, 'ETF B', 'same index', 7.4, C.light, 'difference: −0.6 points', C.redText);
  b += L(x0 + 8 * k, 54, x0 + 8 * k, 210, { stroke: C.slate, w: 1.2, dash: '4 3' });
  b += T(24, 240, 'Tracking difference shows what you really lost against the index, which the TER alone does not.', { size: 12.5, fill: C.muted });
  write('H', 'tracking-difference.svg', doc(W, H, b, 'Over a year an index returns +8.0%; ETF A returns +7.8%, a tracking difference of −0.2 points with a TER of 0.2%; ETF B on the same index returns +7.4%, a tracking difference of −0.6 points'));
}

// ---- D: a volatility interruption in Vienna (lesson: circuit-breakers-and-halts) ---------------------
{
  const W = 760;
  const H = 290;
  const x = (p) => 60 + (p - 28.5) * 256;
  const dot = (cx, cy, r, fill) => `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r}" fill="${fill}"/>`;
  let b = T(40, 36, 'Vienna: a price outside the corridor starts an auction', { size: 16, weight: 700 });
  b += R(x(29.4), 96, x(30.6) - x(29.4), 40, C.pale, { rx: 8, stroke: C.light });
  b += T((x(29.4) + x(30.6)) / 2, 84, 'dynamic corridor ±2%', { anchor: 'middle', size: 12.5, weight: 700, fill: C.slate });
  b += L(60, 150, 700, 150, { stroke: C.navy, w: 1.2 });
  const ticks = [
    [28.9, 'new sell order', true],
    [29.4, 'lower limit'],
    [30, 'last trade'],
    [30.6, 'upper limit'],
  ];
  for (const [p, label, red] of ticks) {
    b += L(x(p), 144, x(p), 156, { stroke: red ? C.red : C.navy, w: 1.5 });
    b += T(x(p), 174, eur(p, 2), { anchor: 'middle', size: 13, weight: 700, fill: red ? C.redText : C.text });
    b += T(x(p), 192, label, { anchor: 'middle', size: 12, weight: red ? 700 : 500, fill: red ? C.redText : C.muted });
  }
  b += dot(x(30), 116, 6, C.navy);
  b += L(x(28.9), 116, x(28.9), 146, { stroke: C.red, w: 1.5, dash: '3 3' }) + dot(x(28.9), 116, 7, C.red);
  b += R(24, 212, 712, 60, C.pale, { rx: 10 });
  b += T(40, 237, 'No trade at €28.90: a short auction starts instead (for example 2 minutes).', { size: 13, weight: 700, fill: C.redText });
  b += T(40, 258, 'Buyers can enter orders, and the auction finds the price in an orderly way.', { size: 12.5, fill: C.muted });
  write('D', 'volatility-interruption.svg', doc(W, H, b, 'A share last traded at €30.00 with a dynamic corridor of ±2% (€29.40 to €30.60); a sell order that would trade at €28.90 falls outside the corridor, so instead of trading, the Vienna Stock Exchange starts a short auction, a volatility interruption'));
}

// ---- D: selling into a thin order book (lesson: market-makers-and-liquidity) ---------------------------
{
  const W = 760;
  const H = 290;
  const rows = [[8.1, 300], [7.9, 500], [7.5, 1200]];
  const k = 0.25; // px per share
  let b = T(40, 36, 'Selling 2,000 shares in an illiquid share', { size: 16, weight: 700 });
  b += T(40, 64, 'Buyers waiting in the order book (bids)', { size: 12.5, fill: C.muted });
  rows.forEach(([p, n], i) => {
    const y = 80 + i * 46;
    b += T(110, y + 22, eur(p, 2), { anchor: 'end', size: 14, weight: 700 });
    b += R(126, y, n * k, 34, C.teal, { rx: 4 });
    b += T(126 + n * k + 10, y + 22, `${n.toLocaleString('en-GB')} shares`, { size: 13, weight: 700 });
  });
  b += R(540, 80, 196, 126, C.white, { rx: 12, stroke: C.red, sw: 2 });
  b += T(638, 106, 'Quoted price: €8.10', { anchor: 'middle', size: 12.5, fill: C.muted });
  b += T(638, 134, 'Average you get', { anchor: 'middle', size: 13, weight: 700 });
  b += T(638, 164, 'about €7.69', { anchor: 'middle', size: 20, weight: 700, fill: C.redText });
  b += T(638, 188, 'for all 2,000 shares', { anchor: 'middle', size: 12, fill: C.muted });
  b += R(24, 222, 712, 54, C.pale, { rx: 10 });
  b += T(40, 244, '300 × €8.10 + 500 × €7.90 + 1,200 × €7.50 = €15,380, or about €7.69 a share:', { size: 12.5, fill: C.muted });
  b += T(40, 263, 'about 5% below the quoted price.', { size: 12.5, fill: C.muted });
  write('D', 'thin-order-book.svg', doc(W, H, b, 'In an illiquid share only 300 shares are bid at €8.10, the next 500 at €7.90 and the remaining 1,200 at €7.50; selling 2,000 shares at once brings €15,380, an average of about €7.69 a share instead of the quoted €8.10'));
}

// ---- E: an after-hours jump that did not hold (lesson: pre-market-and-after-hours) ---------------------
{
  const W = 760;
  const H = 300;
  const y = (p) => 210 - (p - 50) * 16;
  const dot = (cx, cy, r, fill) => `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r}" fill="${fill}"/>`;
  const pts = [
    [100, 50, 'Close', '4:00 p.m.'],
    [320, 56, 'After hours', 'evening'],
    [520, 53, 'Next open', '9:30 a.m.'],
  ];
  let b = T(40, 36, 'Results after the close: the after-hours price did not hold', { size: 16, weight: 700 });
  b += T(40, 58, 'Results published at 4:05 p.m. New York time, after the close', { size: 12.5, fill: C.muted });
  b += R(210, 80, 220, 160, C.pale, { rx: 8 });
  b += T(320, 230, 'few trades, $1 spread', { anchor: 'middle', size: 12, fill: C.muted });
  b += L(100, y(50), 320, y(56), { stroke: C.slate, w: 2, dash: '5 4' }) + L(320, y(56), 520, y(53), { stroke: C.slate, w: 2 });
  for (const [px, p, a, c] of pts) {
    const open = p === 53; // the full market sets the price at the open: the moment it clicks
    b += dot(px, y(p), open ? 7 : 6, open ? C.red : C.navy) + T(px, y(p) - 14, `$${p}`, { anchor: 'middle', size: 14, weight: 700, fill: open ? C.redText : C.text });
    b += T(px, 262, a, { anchor: 'middle', size: 12.5, weight: 700, fill: open ? C.redText : C.text }) + T(px, 280, c, { anchor: 'middle', size: 12, fill: C.muted });
  }
  b += R(580, 96, 156, 100, C.white, { rx: 12, stroke: C.light, sw: 1.5 });
  b += T(658, 124, 'Bought at $56', { anchor: 'middle', size: 13, weight: 700 });
  b += T(658, 154, 'about −5%', { anchor: 'middle', size: 18, weight: 700 });
  b += T(658, 178, 'at the next open', { anchor: 'middle', size: 12, fill: C.muted });
  write('E', 'after-hours-jump.svg', doc(W, H, b, 'A company reports results at 4:05 p.m. New York time, after the close at $50; in thin after-hours trading with a $1 spread the price jumps to $56, but the next morning the market opens at $53, so someone who bought at $56 is down about 5%'));
}

// ---- F: fill-or-kill and immediate-or-cancel (lesson: order-validity) ----------------------------------
{
  const W = 760;
  const H = 276;
  const x0 = 236;
  const k = 0.48; // px per share
  let b = T(40, 36, 'You want 1,000 shares: fill-or-kill or immediate-or-cancel', { size: 16, weight: 700 });
  b += T(40, 58, 'Only 400 shares are on offer at your price at this moment', { size: 12.5, fill: C.muted });
  b += T(24, 98, 'Fill-or-kill (FOK)', { size: 13.5, weight: 700 }) + T(24, 116, 'all at once or nothing', { size: 12, fill: C.muted });
  b += R(x0, 82, 1000 * k, 40, C.white, { rx: 6, stroke: C.slate, dash: '5 4' });
  b += T(x0 + 240, 107, '1,000 cancelled: nothing bought', { anchor: 'middle', size: 13, weight: 700, fill: C.slate });
  b += T(24, 172, 'Immediate-or-cancel (IOC)', { size: 13.5, weight: 700 }) + T(24, 190, 'takes what is there now', { size: 12, fill: C.muted });
  b += R(x0, 156, 400 * k, 40, C.red, { rx: 6 }) + T(x0 + 200 * k, 181, '400 bought', { anchor: 'middle', size: 13, weight: 700, fill: C.white });
  b += R(x0 + 400 * k + 4, 156, 600 * k - 4, 40, C.white, { rx: 6, stroke: C.slate, dash: '5 4' });
  b += T(x0 + 400 * k + 2 + 300 * k, 181, '600 cancelled', { anchor: 'middle', size: 13, weight: 700, fill: C.slate });
  b += R(24, 218, 712, 40, C.pale, { rx: 10 });
  b += T(40, 243, 'Neither waits in the order book: whatever cannot be filled at once is cancelled.', { size: 12.5, fill: C.muted });
  write('F', 'fok-vs-ioc.svg', doc(W, H, b, 'You want 1,000 shares but only 400 are on offer at your price: a fill-or-kill order buys nothing and is cancelled, while an immediate-or-cancel order buys the 400 and cancels the other 600'));
}

// ---- K: the Dow, 1921 to 1954 (lesson: crash-of-1929) ----------------------------------------------------
{
  const W = 760;
  const H = 330;
  const base = 236;
  const k = 0.4; // px per index point
  const bars = [
    [110, 63, 'Aug 1921', 'boom begins'],
    [290, 381.17, '3 Sep 1929', 'peak'],
    [470, 41.22, '8 Jul 1932', 'low'],
    [650, 381, '23 Nov 1954', '1929 high regained', true],
  ];
  let b = T(40, 36, 'The Dow Jones, 1921 to 1954: up six-fold, down 89%, 25 years to recover', { size: 16, weight: 700 });
  b += L(40, base, 720, base, { stroke: C.navy, w: 1.2 });
  for (const [cx, v, d, s, red] of bars) {
    b += R(cx - 40, base - v * k, 80, v * k, red ? C.red : C.teal, { rx: 4 });
    b += T(cx, base - v * k - 8, v.toLocaleString('en-GB', { maximumFractionDigits: 2 }), { anchor: 'middle', size: 14, weight: 700, fill: red ? C.redText : C.text });
    b += T(cx, 256, d, { anchor: 'middle', size: 12.5, weight: 700 }) + T(cx, 274, s, { anchor: 'middle', size: 12, fill: red ? C.redText : C.muted });
  }
  b += T(200, 170, 'about ×6', { anchor: 'middle', size: 13, weight: 700, fill: C.slate });
  b += T(380, 160, '−89%', { anchor: 'middle', size: 15, weight: 700 });
  b += T(560, 150, '25 years', { anchor: 'middle', size: 15, weight: 700, fill: C.redText });
  b += R(24, 290, 712, 30, C.pale, { rx: 8 });
  b += T(40, 310, 'Price level only. With dividends reinvested, the end-1928 value was back by the end of 1936.', { size: 12.5, fill: C.muted });
  write('K', 'dow-1921-1954.svg', doc(W, H, b, 'The Dow Jones Industrial Average rose from 63 in August 1921 to 381.17 on 3 September 1929, fell 89% to 41.22 on 8 July 1932, and did not regain its 1929 high until 23 November 1954, 25 years later (price level, without dividends)'));
}

// ---- K: 2007 to 2009, the market ahead of the economy (lesson: business-cycle-and-markets) -----------------
{
  const W = 760;
  const H = 292;
  const x = (m) => 60 + m * (640 / 36); // months since 1 January 2007
  let b = T(40, 36, '2007 to 2009: the stock market turned before the economy', { size: 16, weight: 700 });
  b += R(x(11), 100, x(30) - x(11), 100, C.pale, { rx: 6, stroke: C.light });
  b += T((x(11) + x(30)) / 2, 136, 'Recession', { anchor: 'middle', size: 13.5, weight: 700 });
  b += T((x(11) + x(30)) / 2, 156, 'Dec 2007 to Jun 2009', { anchor: 'middle', size: 12.5, fill: C.muted });
  b += L(60, 200, 700, 200, { stroke: C.navy, w: 1.2 });
  for (let i = 0; i <= 3; i++) b += L(x(i * 12), 194, x(i * 12), 206, { stroke: C.navy, w: 1.2 });
  ['2007', '2008', '2009'].forEach((yr, i) => (b += T(x(i * 12 + 6), 222, yr, { anchor: 'middle', size: 12.5, fill: C.muted })));
  b += L(x(9.5), 74, x(9.5), 200, { stroke: C.navy, w: 2 });
  b += T(x(9.5), 64, 'S&P 500 peak: Oct 2007', { anchor: 'middle', size: 12.5, weight: 700 });
  b += L(x(26.5), 74, x(26.5), 200, { stroke: C.red, w: 2.5 });
  b += T(x(26.5), 64, 'S&P 500 low: Mar 2009', { anchor: 'middle', size: 12.5, weight: 700, fill: C.redText });
  b += T(x(26.5) + 8, 90, '57% below the peak', { size: 12, fill: C.muted });
  b += R(24, 234, 712, 46, C.pale, { rx: 10 });
  b += T(40, 253, 'The market peaked two months before the recession began', { size: 12.5, fill: C.muted });
  b += T(40, 271, 'and bottomed three months before it ended.', { size: 12.5, fill: C.muted });
  write('K', 'cycle-2007-2009.svg', doc(W, H, b, 'The S&P 500 peaked in October 2007, before the Great Recession began in December 2007, and fell 57% to its low in March 2009, three months before the recession ended in June 2009'));
}

// ---- M: what funds cost (lesson: active-vs-passive) ------------------------------------------------------
{
  const W = 760;
  const H = 284;
  const x0 = 250;
  const k = 330; // px per percentage point
  const rows = [['Active funds', 1.3], ['Passive funds (not ETFs)', 0.37], ['ETFs', 0.22]];
  let b = T(40, 36, 'What equity funds cost retail investors each year (EU, 2023)', { size: 16, weight: 700 });
  b += T(40, 58, 'Average ongoing costs of equity UCITS held by retail investors (ESMA)', { size: 12.5, fill: C.muted });
  rows.forEach(([label, v], i) => {
    const y = 76 + i * 44;
    b += T(24, y + 20, label, { size: 13, weight: 700 });
    b += R(x0, y, v * k, 30, i === 0 ? C.slate : C.teal, { rx: 4 });
    b += T(x0 + v * k + 10, y + 20, `${v.toFixed(2)}%`, { size: 13, weight: 700 });
  });
  b += R(24, 214, 712, 56, C.pale, { rx: 10 });
  b += T(40, 237, 'Passive funds are on average about 60–80% cheaper than active ones (ESMA).', { size: 13, weight: 700, fill: C.redText });
  b += T(40, 257, 'On €10,000: about €130 a year in an active fund, €22 in an ETF.', { size: 12.5, fill: C.muted });
  write('M', 'fund-costs-esma.svg', doc(W, H, b, 'ESMA data for 2023: equity funds held by EU retail investors cost on average 1.30% a year for active funds, 0.37% for passive funds that are not ETFs and 0.22% for ETFs; on €10,000 that is about €130 against €22 a year'));
}

// ---- N: a CFD close-out (lesson: cfds) -------------------------------------------------------------------
{
  const W = 760;
  const H = 296;
  const defs = arrowDef('cfa', C.slate);
  const card = (x, head, value, lines) =>
    R(x, 64, 216, 116, C.white, { rx: 12, stroke: C.light }) +
    T(x + 16, 90, head, { size: 13, weight: 700 }) +
    T(x + 16, 122, value, { size: 20, weight: 700 }) +
    lines.map((l, i) => T(x + 16, 146 + i * 18, l, { size: 12, fill: C.muted })).join('');
  let b = T(40, 36, 'A CFD on a share: how a 10% move costs half your money', { size: 16, weight: 700 });
  b += card(24, 'Your margin', '€1,000', ['deposited with', 'the CFD provider']);
  b += card(272, 'Position at 5:1', '€5,000', ['the maximum leverage', 'for single shares']);
  b += card(520, 'The share falls 10%', '−€500', ['half of your', '€1,000 is gone']);
  b += L(244, 122, 266, 122, { stroke: C.slate, w: 2, arrow: 'cfa' }) + L(492, 122, 514, 122, { stroke: C.slate, w: 2, arrow: 'cfa' });
  b += R(24, 196, 712, 56, C.pale, { rx: 10 });
  b += T(40, 219, 'Leverage of 5:1 turns a 10% move in the share into 50% of your money.', { size: 13.5, weight: 700, fill: C.redText });
  b += T(40, 240, 'At 50% of the required margin, the provider must close the position.', { size: 12.5, fill: C.muted });
  b += T(24, 276, 'Illustration, before spreads, financing costs and fees.', { size: 11.5, fill: C.muted });
  write('N', 'cfd-close-out.svg', doc(W, H, b, '€1,000 of margin on a share CFD at the maximum leverage of 5:1 controls a €5,000 position; a 10% fall in the share loses €500, half the money, and at 50% of the required margin the provider must close the position', defs));
}

// ---- P: one and two standard deviations (lesson: volatility) -------------------------------------------
{
  const W = 760;
  const H = 304;
  const x = (v) => 60 + (v + 50) * (640 / 110); // yearly return in % → px
  const dot = (cx, cy, r, fill) => `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r}" fill="${fill}"/>`;
  let b = T(40, 36, 'Reading a standard deviation: the S&P 500, 1928 to 2025', { size: 16, weight: 700 });
  b += T(40, 58, 'Average yearly return 11.9%, standard deviation 19.4% (Damodaran data, own calculation)', { size: 12.5, fill: C.muted });
  b += T(x(-26.9) + 6, 84, '±2 standard deviations: 94 of 98 years', { size: 12, fill: C.muted });
  b += R(x(-26.9), 92, x(50.7) - x(-26.9), 100, C.pale, { rx: 8, stroke: C.light });
  b += R(x(-7.5), 112, x(31.3) - x(-7.5), 60, C.light, { rx: 6 });
  b += T(x(11.9), 136, '±1 standard deviation', { anchor: 'middle', size: 12.5, weight: 700 });
  b += T(x(11.9), 157, '65 of 98 years', { anchor: 'middle', size: 14, weight: 700, fill: C.redText });
  b += dot(x(-43.8), 142, 6, C.navy) + T(x(-43.8), 166, '1931: −43.8%', { anchor: 'middle', size: 12, fill: C.muted });
  b += L(40, 200, 720, 200, { stroke: C.navy, w: 1.2 });
  for (const v of [-40, -20, 0, 20, 40, 60]) b += L(x(v), 196, x(v), 204, { stroke: C.navy, w: 1.2 }) + T(x(v), 220, pct(v), { anchor: 'middle', size: 12, fill: C.muted });
  b += P(`M${r1(x(11.9) - 6)} 210 L${r1(x(11.9))} 201 L${r1(x(11.9) + 6)} 210 Z`, { fill: C.navy, stroke: C.navy, w: 1 });
  b += T(x(11.9), 238, 'average 11.9%', { anchor: 'middle', size: 12.5, weight: 700 });
  b += R(24, 248, 712, 46, C.pale, { rx: 10 });
  b += T(40, 267, 'One standard deviation: −7.5% to +31.3%. Two: −26.9% to +50.7%.', { size: 12.5, fill: C.muted });
  b += T(40, 285, 'Real markets have fatter tails: years like 1931 come more often than a bell curve suggests.', { size: 12.5, fill: C.muted });
  write('P', 'sp500-standard-deviation.svg', doc(W, H, b, 'S&P 500 yearly returns from 1928 to 2025 averaged 11.9% with a standard deviation of 19.4%: 65 of 98 years fell within one standard deviation (−7.5% to +31.3%) and 94 of 98 within two (−26.9% to +50.7%); 1931, at −43.8%, lay outside both'));
}

// ---- Q: the moving average price (lesson: gains-and-cost-basis) -----------------------------------------
{
  const W = 760;
  const H = 278;
  const rows = [[10, 100], [10, 80], [20, 110]];
  let b = T(40, 36, 'The moving average price: three purchases, one sale', { size: 16, weight: 700 });
  rows.forEach(([n, p], i) => {
    const y = 64 + i * 38;
    b += T(24, y + 19, `Purchase ${i + 1}`, { size: 13, weight: 700 });
    b += R(130, y, n * 8, 28, C.teal, { rx: 3 });
    b += T(130 + n * 8 + 10, y + 19, `${n} × ${eur(p)} = ${eur(n * p)}`, { size: 13, weight: 700 });
  });
  b += L(24, 182, 450, 182, { stroke: C.grid, w: 1.5 });
  b += T(24, 202, '40 units for €4,000', { size: 13.5, weight: 700 });
  b += R(480, 64, 256, 112, C.white, { rx: 12, stroke: C.red, sw: 2 });
  b += T(608, 92, 'Moving average price', { anchor: 'middle', size: 13.5, weight: 700 });
  b += T(608, 126, '€4,000 ÷ 40 = €100', { anchor: 'middle', size: 20, weight: 700, fill: C.redText });
  b += T(608, 152, 'per unit: the acquisition cost', { anchor: 'middle', size: 12, fill: C.muted });
  b += R(24, 214, 712, 52, C.pale, { rx: 10 });
  b += T(40, 236, 'Sell 15 units at €120: gain = 15 × (€120 − €100) = €300.', { size: 13, weight: 700 });
  b += T(40, 255, 'The other 25 units keep the €100 average until the next purchase.', { size: 12.5, fill: C.muted });
  write('Q', 'moving-average-price.svg', doc(W, H, b, 'Buying 10 units at €100, 10 at €80 and 20 at €110 costs €4,000 for 40 units, a moving average price of €100; selling 15 units at €120 gives a taxable gain of 15 × (€120 − €100) = €300'));
}

// ---- Q: offsetting losses at one bank or two (lesson: losses-and-loss-offsetting) -----------------------
{
  const W = 760;
  const H = 292;
  const k = 0.11; // px per euro
  const bar = (x, y, v, label) =>
    R(x, y, Math.abs(v) * k, 28, v > 0 ? C.teal : C.light, { rx: 3 }) + T(x + 8, y + 19, label, { size: 12, weight: 700, fill: v > 0 ? C.white : C.navy });
  let b = T(40, 36, 'Offsetting losses in Austria: at one bank, or across two', { size: 16, weight: 700 });
  b += L(380, 56, 380, 222, { stroke: C.grid, w: 1.5 });
  b += T(24, 72, 'One bank: automatic', { size: 13.5, weight: 700 });
  b += T(24, 103, 'Share A', { size: 12.5, fill: C.muted }) + bar(104, 84, 1000, '+€1,000');
  b += T(24, 137, 'Share B', { size: 12.5, fill: C.muted }) + bar(104, 118, -600, '−€600');
  b += T(24, 178, 'Taxed: €400, so KESt is €110', { size: 13, weight: 700 });
  b += T(24, 198, 'instead of €275 on the gain alone', { size: 12.5, fill: C.muted });
  b += T(400, 72, 'Two banks: via your tax return', { size: 13.5, weight: 700 });
  b += T(400, 103, 'Bank 1', { size: 12.5, fill: C.muted }) + bar(474, 84, 2000, '+€2,000');
  b += T(400, 137, 'Bank 2', { size: 12.5, fill: C.muted }) + bar(474, 118, -2000, '−€2,000');
  b += T(400, 178, 'Net result: €0', { size: 13, weight: 700 });
  b += T(400, 200, '€550 KESt can be refunded', { size: 13.5, weight: 700, fill: C.redText });
  b += T(400, 218, '(withheld by bank 1)', { size: 12, fill: C.muted });
  b += R(24, 236, 712, 40, C.pale, { rx: 10 });
  b += T(40, 261, 'Losses cannot reduce the tax on savings interest or on your salary.', { size: 12.5, fill: C.muted });
  write('Q', 'loss-offset-banks.svg', doc(W, H, b, 'At one Austrian bank, a €1,000 gain and a €600 loss are offset automatically: KESt on €400 is €110 instead of €275. With a €2,000 gain at one bank and a €2,000 loss at another, the loss offset option in the tax return brings the result to €0 and the €550 KESt withheld can be refunded'));
}

// ---- V: who gets what in a liquidation (lesson: delisting-and-insolvency) -------------------------------
{
  const W = 760;
  const H = 300;
  const defs = arrowDef('lq', C.red);
  const x0 = 250;
  const k = 6; // px per € million
  let b = T(40, 36, 'Who gets what when a company is liquidated (made-up example)', { size: 16, weight: 700 });
  b += T(56, 70, 'Assets sold for €60m, paid out by rank:', { size: 13.5, weight: 700 });
  b += L(36, 86, 36, 244, { stroke: C.red, w: 2.5, arrow: 'lq' });
  b += T(56, 108, 'Secured lenders', { size: 13.5, weight: 700 }) + T(56, 126, 'paid first', { size: 12, fill: C.muted });
  b += R(x0, 92, 40 * k, 34, C.teal, { rx: 4 });
  b += T(x0 + 40 * k + 12, 108, '€40m of €40m', { size: 13, weight: 700 }) + T(x0 + 40 * k + 12, 126, 'paid in full', { size: 12, fill: C.muted });
  b += T(56, 168, 'Unsecured creditors', { size: 13.5, weight: 700 }) + T(56, 186, 'paid next', { size: 12, fill: C.muted });
  b += R(x0, 152, 30 * k, 34, C.white, { rx: 4, stroke: C.light, dash: '5 4' }) + R(x0, 152, 20 * k, 34, C.teal, { rx: 4 });
  b += T(x0 + 30 * k + 12, 168, '€20m of €30m', { size: 13, weight: 700 }) + T(x0 + 30 * k + 12, 186, 'about 67 cents per euro', { size: 12, fill: C.muted });
  b += T(56, 228, 'Shareholders', { size: 13.5, weight: 700 }) + T(56, 246, 'paid last', { size: 12, fill: C.muted });
  b += T(x0, 236, '€0', { size: 18, weight: 700 }) + T(x0 + 40, 236, 'nothing is left for them', { size: 12.5, fill: C.muted });
  b += T(24, 284, 'Simplified: real proceedings also have costs and other ranks of claims.', { size: 11.5, fill: C.muted });
  write('V', 'liquidation-waterfall.svg', doc(W, H, b, 'A made-up company is liquidated and its assets sold for €60m: secured lenders owed €40m are paid in full, unsecured creditors owed €30m get the remaining €20m, about 67 cents per euro, and shareholders, who come last, get nothing', defs));
}

// ---- K: €10,000 on Black Monday (lesson: black-monday-1987) ----------------------------------------------
{
  const W = 760;
  const H = 296;
  const base = 230;
  const k = 0.015; // px per euro
  const bars = [
    [120, 10000, 'Before the crash', 'start'],
    [300, 7740, '19 October 1987', '−22.6% in one day'],
    [480, 9030, 'Two sessions later', '57% of the loss regained'],
  ];
  let b = T(40, 36, '€10,000 on Black Monday, 19 October 1987', { size: 16, weight: 700 });
  b += L(60, base - 10000 * k, 560, base - 10000 * k, { stroke: C.slate, w: 1.2, dash: '4 4' });
  b += L(40, base, 560, base, { stroke: C.navy, w: 1.2 });
  for (const [cx, v, a, s] of bars) {
    b += R(cx - 45, base - v * k, 90, v * k, C.teal, { rx: 4 });
    b += T(cx, base - v * k + 24, eur(v), { anchor: 'middle', size: 14, weight: 700, fill: C.white });
    b += T(cx, 250, a, { anchor: 'middle', size: 12.5, weight: 700 }) + T(cx, 268, s, { anchor: 'middle', size: 12, fill: C.muted });
  }
  b += R(570, 70, 166, 124, C.white, { rx: 12, stroke: C.red, sw: 2 });
  b += T(653, 96, 'Back to €10,000', { anchor: 'middle', size: 13, weight: 700 });
  b += T(653, 125, '+29% needed', { anchor: 'middle', size: 16, weight: 700, fill: C.redText });
  b += T(653, 150, '€10,000 ÷ €7,740', { anchor: 'middle', size: 12, fill: C.muted }) + T(653, 168, '= 1.29', { anchor: 'middle', size: 12, fill: C.muted });
  b += T(653, 186, 'reached within 2 years', { anchor: 'middle', size: 11.5, fill: C.muted });
  b += T(24, 288, 'Calculation only, following the Dow’s moves.', { size: 11.5, fill: C.muted });
  write('K', 'black-monday-10000.svg', doc(W, H, b, '€10,000 in shares that fell like the Dow on 19 October 1987 (−22.6%) was worth about €7,740 that evening and about €9,030 two trading sessions later, after 57% of the loss was regained; getting back to €10,000 needed a rise of about 29%'));
}

// ---- K: concentrated or broad, 2000 (lesson: dot-com-bubble) ---------------------------------------------
{
  const W = 760;
  const H = 280;
  const x0 = 220;
  const k = 0.034; // px per euro
  const rows = [
    ['Nasdaq Composite', 'technology-heavy', 5530, '€5,530 (−44.7%)', C.slate],
    ['S&P 500', 'broad, 500 companies', 8500, '€8,500 (about −15%)', C.teal],
  ];
  let b = T(40, 36, 'March 2000 peak to the end of 2000: concentrated or broad', { size: 16, weight: 700 });
  b += T(40, 60, '€10,000 invested at the peak (dashed outline)', { size: 12.5, fill: C.muted });
  rows.forEach(([name, sub, v, label, fill], i) => {
    const y = 80 + i * 60;
    b += T(24, y + 17, name, { size: 13.5, weight: 700 }) + T(24, y + 35, sub, { size: 12, fill: C.muted });
    b += R(x0, y, 10000 * k, 36, C.white, { rx: 4, stroke: C.light, dash: '5 4' }) + R(x0, y, v * k, 36, fill, { rx: 4 });
    b += T(x0 + 10000 * k + 10, y + 23, label, { size: 13, weight: 700 });
  });
  b += R(24, 204, 712, 60, C.pale, { rx: 10 });
  b += T(40, 228, 'The broad index lost about a third as much as the technology-heavy one.', { size: 13, weight: 700, fill: C.redText });
  b += T(40, 249, 'In March 2000 the largest US technology companies traded at about 126 times their profits.', { size: 12.5, fill: C.muted });
  write('K', 'dot-com-concentration.svg', doc(W, H, b, '€10,000 that followed the technology-heavy Nasdaq Composite from its March 2000 peak was worth about €5,530 at the end of 2000 (−44.7%); €10,000 that followed the broader S&P 500 lost about 15%, to about €8,500'));
}

// ---- K: shares and bonds in 2008 (lesson: financial-crisis-2008) -----------------------------------------
{
  const W = 760;
  const H = 314;
  const base = 240;
  const k = 0.0125; // px per euro
  const bars = [
    [140, 6340, 'US shares', '−36.6%'],
    [340, 12010, '10-year US Treasuries', '+20.1%'],
    [540, 9175, 'Half and half', 'about −8%', true],
  ];
  let b = T(40, 36, '2008: €10,000 in shares, in government bonds, or half in each', { size: 16, weight: 700 });
  b += L(60, base - 10000 * k, 600, base - 10000 * k, { stroke: C.slate, w: 1.2, dash: '4 4' });
  b += T(606, base - 10000 * k + 4, 'start: €10,000', { size: 12, fill: C.muted });
  b += L(40, base, 640, base, { stroke: C.navy, w: 1.2 });
  for (const [cx, v, a, s, red] of bars) {
    b += R(cx - 50, base - v * k, 100, v * k, red ? C.red : C.teal, { rx: 4 });
    b += T(cx, base - v * k + 22, eur(v), { anchor: 'middle', size: 14, weight: 700, fill: C.white });
    b += T(cx, 260, a, { anchor: 'middle', size: 12.5, weight: 700, fill: red ? C.redText : C.text }) + T(cx, 278, s, { anchor: 'middle', size: 12, fill: C.muted });
  }
  b += T(24, 304, 'Damodaran’s US data for 2008, with dividends, in dollars; the half-and-half mix is arithmetic only.', { size: 11.5, fill: C.muted });
  write('K', 'shares-bonds-2008.svg', doc(W, H, b, 'In 2008, €10,000 in US shares (with dividends) fell to about €6,340 (−36.6%), the same in 10-year US Treasury bonds rose to about €12,010 (+20.1%), and half in each ended at about €9,175'));
}

// ---- R: major holdings and directors' dealings (lesson: disclosure-duties) -------------------------------
{
  const W = 760;
  const H = 244;
  const levels = [4, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 75, 90];
  let b = T(40, 36, 'Major holdings in Austria: when a stake must be reported', { size: 16, weight: 700 });
  b += T(40, 58, 'Voting-rights thresholds (a company may add 3%)', { size: 12.5, fill: C.muted });
  levels.forEach((v, i) => {
    const x = 24 + i * 54;
    b += R(x, 72, 48, 32, C.teal, { rx: 16 }) + T(x + 24, 93, `${v}%`, { anchor: 'middle', size: 12.5, weight: 700, fill: C.white });
  });
  b += R(24, 124, 348, 104, C.white, { rx: 12, stroke: C.light });
  b += T(40, 150, 'Major holdings (§§ 130 ff BörseG)', { size: 13.5, weight: 700 });
  b += T(40, 172, 'reaching, exceeding or falling below', { size: 12.5, fill: C.muted }) + T(40, 190, 'a threshold: report to the FMA,', { size: 12.5, fill: C.muted });
  b += T(40, 212, 'within 2 trading days', { size: 13.5, weight: 700, fill: C.redText });
  b += R(388, 124, 348, 104, C.white, { rx: 12, stroke: C.light });
  b += T(404, 150, 'Directors’ dealings (Art. 19 MAR)', { size: 13.5, weight: 700 });
  b += T(404, 172, 'managers and people close to them', { size: 12.5, fill: C.muted }) + T(404, 190, 'report their own trades from €20,000 a year,', { size: 12.5, fill: C.muted });
  b += T(404, 212, 'within 3 business days', { size: 13.5, weight: 700 });
  write('R', 'major-holdings-thresholds.svg', doc(W, H, b, 'In Austria anyone whose voting rights in a listed issuer reach, exceed or fall below 4%, 5%, 10%, 15%, 20%, 25%, 30%, 35%, 40%, 45%, 50%, 75% or 90% must report it within two trading days; managers report their own trades once they reach €20,000 in a year, within three business days'));
}

// ---- V: share offer and cash offer (lesson: takeover-offers-and-mergers) ---------------------------------
{
  const W = 760;
  const H = 272;
  const k = 6; // px per euro
  let b = T(40, 36, 'A share offer moves with the bidder; a cash offer trades just below', { size: 16, weight: 700 });
  b += L(380, 56, 380, 214, { stroke: C.grid, w: 1.5 });
  b += T(24, 72, 'Share offer', { size: 13.5, weight: 700 }) + T(24, 92, '0.5 bidder shares for each Alpenrad share', { size: 12, fill: C.muted });
  b += T(24, 125, 'Bidder at €60', { size: 12.5, fill: C.muted }) + R(130, 106, 30 * k, 28, C.teal, { rx: 3 }) + T(140, 125, '0.5 × €60 = €30', { size: 12.5, weight: 700, fill: C.white });
  b += T(24, 167, 'Bidder at €50', { size: 12.5, fill: C.muted }) + R(130, 148, 25 * k, 28, C.light, { rx: 3 }) + T(140, 167, '0.5 × €50 = €25', { size: 12.5, weight: 700, fill: C.navy });
  b += T(24, 204, 'Its value moves with the bidder’s share price.', { size: 12.5, fill: C.muted });
  b += T(400, 72, 'Cash offer: €30 a share', { size: 13.5, weight: 700 }) + T(400, 92, 'after the announcement, the share trades at', { size: 12, fill: C.muted });
  b += T(400, 126, '€29.40', { size: 22, weight: 700 }) + T(400, 150, '2% below the offer', { size: 12.5, fill: C.muted });
  b += T(400, 184, 'The gap pays for the wait', { size: 13, weight: 700, fill: C.redText }) + T(400, 202, 'and for the risk that the deal fails.', { size: 13, weight: 700, fill: C.redText });
  b += R(24, 226, 712, 34, C.pale, { rx: 8 });
  b += T(40, 248, 'Made-up example (Alpenrad is fictional). Read the offer document and the target’s statements.', { size: 12, fill: C.muted });
  write('V', 'exchange-offer.svg', doc(W, H, b, 'A share offer of 0.5 bidder shares for each Alpenrad share (fictional) is worth 0.5 × €60 = €30 with the bidder at €60, but only €25 if the bidder falls to €50; after a €30 cash offer, the target can trade about 2% lower, at €29.40, for the time until payment and the risk that the deal fails'));
}

// ---- F: if your bank fails (lesson: pfof-and-investor-protection) ---------------------------------------
{
  const W = 760;
  const H = 296;
  let b = T(40, 36, 'If your Austrian bank fails: cash and shares are protected differently', { size: 16, weight: 700 });
  b += R(24, 56, 344, 162, C.white, { rx: 12, stroke: C.light });
  b += T(44, 88, '€8,000 in cash', { size: 18, weight: 700 }) + T(44, 110, 'in the clearing account', { size: 12.5, fill: C.muted });
  b += T(44, 144, 'Deposit guarantee', { size: 13.5, weight: 700 });
  b += T(44, 164, 'up to €100,000 per person per bank:', { size: 12.5, fill: C.muted }) + T(44, 182, 'the €8,000 is covered.', { size: 12.5, fill: C.muted });
  b += R(392, 56, 344, 162, C.white, { rx: 12, stroke: C.red, sw: 2 });
  b += T(412, 88, '€50,000 in shares', { size: 18, weight: 700 }) + T(412, 110, 'in your Depot (securities account)', { size: 12.5, fill: C.muted });
  b += T(412, 144, 'They belong to you', { size: 13.5, weight: 700, fill: C.redText });
  b += T(412, 164, 'and should normally be returned.', { size: 12.5, fill: C.muted });
  b += T(412, 182, 'Investor compensation (up to €20,000)', { size: 12.5, fill: C.muted }) + T(412, 200, 'only if they cannot be returned.', { size: 12.5, fill: C.muted });
  b += R(24, 234, 712, 44, C.pale, { rx: 10 });
  b += T(40, 261, 'Neither covers market losses: if your shares fall from €20,000 to €5,000, nobody compensates you.', { size: 12.5, fill: C.muted });
  write('F', 'bank-failure-protection.svg', doc(W, H, b, 'If an Austrian bank fails, €8,000 of cash in the clearing account is covered by the deposit guarantee (up to €100,000 per person per bank); €50,000 of shares in the Depot belong to you and should normally be returned, with investor compensation of up to €20,000 only if they cannot be; market losses are not covered'));
}

// ---- L: pricing power (lesson: inflation-and-stocks) -------------------------------------------------------
{
  const W = 760;
  const H = 286;
  const x0 = 190;
  const k = 3.8; // px per € million
  const rows = [
    ['Before', 'revenue €100m', 90, 10, 'profit €10m'],
    ['A: strong brand', 'prices +10%', 99, 11, 'profit €11m', true],
    ['B: tough competition', 'prices +3%', 99, 4, 'profit €4m'],
  ];
  let b = T(40, 36, 'Costs rise by 10%: what pricing power does to profit', { size: 16, weight: 700 });
  rows.forEach(([name, sub, cost, profit, label, red], i) => {
    const y = 62 + i * 50;
    b += T(24, y + 15, name, { size: 13, weight: 700 }) + T(24, y + 32, sub, { size: 12, fill: C.muted });
    b += R(x0, y, cost * k, 34, C.light, { rx: 3 }) + T(x0 + 10, y + 22, `costs €${cost}m`, { size: 12, weight: 700, fill: C.navy });
    b += R(x0 + cost * k + 2, y, profit * k - 2, 34, red ? C.red : C.teal, { rx: 3 });
    b += T(x0 + (cost + profit) * k + 8, y + 22, label, { size: 13, weight: 700, fill: red ? C.redText : C.text });
  });
  b += R(24, 220, 712, 52, C.pale, { rx: 10 });
  b += T(40, 242, 'Pricing power: A could pass the higher costs on to its customers.', { size: 13, weight: 700, fill: C.redText });
  b += T(40, 261, 'B could raise prices only 3%, so its profit fell from €10m to €4m (−60%).', { size: 12.5, fill: C.muted });
  write('L', 'pricing-power.svg', doc(W, H, b, 'Two companies with revenue of €100m and costs of €90m face a 10% rise in costs to €99m: company A raises prices by 10% and its profit rises from €10m to €11m; company B can raise prices only 3%, so its profit falls from €10m to €4m'));
}

// ---- O: what trading cost men and women (lesson: overconfidence) ------------------------------------------
{
  const W = 760;
  const H = 262;
  const x0 = 280;
  const k = 130; // px per percentage point
  const rows = [
    ['Men', 'traded 45% more than women', 2.65, C.slate],
    ['Women', '', 1.72, C.teal],
  ];
  let b = T(40, 36, 'Over 35,000 households: return lost to trading each year', { size: 16, weight: 700 });
  b += T(40, 58, 'Barber and Odean, “Boys Will Be Boys” (2001), US discount broker accounts', { size: 12.5, fill: C.muted });
  rows.forEach(([label, sub, v, fill], i) => {
    const y = 78 + i * 52;
    b += T(24, y + (sub ? 15 : 22), label, { size: 13.5, weight: 700 }) + (sub ? T(24, y + 33, sub, { size: 12, fill: C.muted }) : '');
    b += R(x0, y, v * k, 34, fill, { rx: 4 });
    b += T(x0 + v * k + 8, y + 22, `${v.toFixed(2)} points`, { size: 13, weight: 700 });
  });
  b += R(24, 190, 712, 58, C.pale, { rx: 10 });
  b += T(40, 213, 'Overconfidence shows up as more trading, and more trading costs more.', { size: 13, weight: 700, fill: C.redText });
  b += T(40, 233, 'It is about behaviour, not gender: anyone who trades more pays more.', { size: 12.5, fill: C.muted });
  write('O', 'trading-cost-men-women.svg', doc(W, H, b, 'In more than 35,000 US households, men traded 45% more than women, and trading reduced their net returns by 2.65 percentage points a year, against 1.72 points for women (Barber and Odean, 2001)'));
}

// ---- Q: tax with a foreign broker (lesson: foreign-brokers) ------------------------------------------------
{
  const W = 760;
  const H = 280;
  const x0 = 230;
  const k = 0.28; // px per euro
  const rows = [
    ['Realised gains', 0, 1500, 'plus', '+€1,500'],
    ['Realised losses', 1100, 1500, 'minus', '−€400'],
    ['Dividends', 1100, 1300, 'plus', '+€200'],
    ['Net capital income', 0, 1300, 'total', '€1,300'],
  ];
  let b = T(40, 36, 'A foreign broker: you work out the Austrian tax yourself', { size: 16, weight: 700 });
  rows.forEach(([label, a, z, kind, txt], i) => {
    const y = 58 + i * 30;
    b += T(x0 - 12, y + 16, label, { anchor: 'end', size: 13, weight: kind === 'total' ? 700 : 500, fill: kind === 'minus' ? C.muted : C.text });
    b += R(x0 + a * k, y, (z - a) * k, 22, kind === 'minus' ? C.light : kind === 'total' ? C.navy : C.teal, { rx: 3 });
    b += T(x0 + (kind === 'minus' ? z : z) * k + 8, y + 16, txt, { size: 13, weight: 700, fill: kind === 'minus' ? C.muted : C.text });
  });
  b += L(x0, 52, x0, 180, { stroke: C.navy, w: 1.2 });
  b += R(24, 192, 712, 74, C.pale, { rx: 10 });
  b += T(40, 213, '27.5% × €1,300 = €357.50', { size: 13, weight: 700 });
  b += T(40, 233, 'minus €30 foreign withholding tax, as the double taxation agreement allows', { size: 12.5, fill: C.muted });
  b += T(40, 255, '= €327.50 to pay through your tax return (form E 1kv)', { size: 13.5, weight: 700, fill: C.redText });
  write('Q', 'foreign-broker-tax.svg', doc(W, H, b, 'Gains of €1,500, losses of €400 and dividends of €200 at a foreign broker make €1,300 of net capital income; Austrian tax at 27.5% is €357.50, minus €30 of foreign withholding tax credited, leaving €327.50 to pay through the tax return'));
}

// ---- N: median and average loss (lesson: day-trading-evidence) -------------------------------------------
{
  const W = 760;
  const H = 310;
  const x0 = 130;
  const k = 0.0105; // px per euro
  const losses = [300, 900, 1800, 4000, 48000];
  let b = T(40, 36, 'Five made-up clients: why the average loss is far above the median', { size: 16, weight: 700 });
  b += L(x0 + 1800 * k, 70, x0 + 1800 * k, 228, { stroke: C.slate, w: 1.5, dash: '4 3' });
  b += T(x0 + 1800 * k - 4, 64, 'median: €1,800', { anchor: 'end', size: 12, weight: 700, fill: C.slate });
  b += L(x0 + 11000 * k, 70, x0 + 11000 * k, 228, { stroke: C.navy, w: 1.5, dash: '4 3' });
  b += T(x0 + 11000 * k + 4, 64, 'average: €11,000', { size: 12, weight: 700 });
  losses.forEach((v, i) => {
    const y = 78 + i * 30;
    b += T(x0 - 12, y + 15, `Client ${i + 1}`, { anchor: 'end', size: 12.5, fill: C.muted });
    b += R(x0, y, Math.max(3, v * k), 20, C.slate, { rx: 3 });
    b += T(x0 + Math.max(3, v * k) + 8, y + 15, `−${eur(v)}`, { size: 12.5, weight: 700 });
  });
  b += R(24, 240, 712, 56, C.pale, { rx: 10 });
  b += T(40, 263, 'One very large loss pulls the average far above the median.', { size: 13, weight: 700, fill: C.redText });
  b += T(40, 283, 'The AMF’s real figures look the same: median loss €1,843, average loss €10,887.', { size: 12.5, fill: C.muted });
  write('N', 'median-vs-average-loss.svg', doc(W, H, b, 'Five made-up clients lose €300, €900, €1,800, €4,000 and €48,000: the median loss is €1,800 but the average is €11,000, pulled up by one very large loss; the AMF’s real figures have the same shape (median €1,843, average €10,887)'));
}

// ---- L: the euro crisis, 2010 to 2014 (lesson: euro-crisis) ------------------------------------------------
{
  const W = 760;
  const H = 306;
  const axis = 170;
  const x = (m) => 60 + m * (640 / 60); // months since 1 January 2010
  let b = T(40, 36, 'The euro crisis, 2010 to 2014: the promise that calmed markets', { size: 16, weight: 700 });
  b += L(60, axis, 700, axis, { stroke: C.navy, w: 1.2 });
  for (let i = 0; i <= 5; i++) b += L(x(i * 12), axis - 5, x(i * 12), axis + 5, { stroke: C.navy, w: 1.2 });
  ['2010', '2011', '2012', '2013', '2014'].forEach((yr, i) => (b += T(x(i * 12 + 6), axis + 20, yr, { anchor: 'middle', size: 12.5, fill: C.muted })));
  // above the line
  b += L(x(5), 124, x(5), axis, { stroke: C.slate, w: 1.5 }) + T(x(5), 100, 'June 2010', { anchor: 'middle', size: 12.5, weight: 700 }) + T(x(5), 117, 'EFSF set up (temporary)', { anchor: 'middle', size: 12, fill: C.muted });
  b += L(x(30.8), 96, x(30.8), axis, { stroke: C.red, w: 2.5 }) + T(x(30.8), 70, '26 July 2012: Draghi', { anchor: 'middle', size: 12.5, weight: 700, fill: C.redText }) + T(x(30.8), 88, '“whatever it takes”', { anchor: 'middle', size: 12.5, weight: 700, fill: C.redText });
  b += L(x(53), 124, x(53), axis, { stroke: C.slate, w: 1.5 }) + T(x(53), 100, 'June 2014', { anchor: 'middle', size: 12.5, weight: 700 }) + T(x(53), 117, 'ECB deposit rate below zero', { anchor: 'middle', size: 12, fill: C.muted });
  // below the line
  b += L(x(32.2), axis, x(32.2), 200, { stroke: C.slate, w: 1.5 }) + T(x(32.2) - 4, 214, '6 Sep 2012', { anchor: 'end', size: 12.5, weight: 700 }) + T(x(32.2) - 4, 231, 'OMT announced', { anchor: 'end', size: 12, fill: C.muted });
  b += L(x(33.3), axis, x(33.3), 200, { stroke: C.slate, w: 1.5 }) + T(x(33.3) + 4, 214, '8 Oct 2012', { size: 12.5, weight: 700 }) + T(x(33.3) + 4, 231, 'ESM, permanent', { size: 12, fill: C.muted });
  b += R(24, 248, 712, 48, C.pale, { rx: 10 });
  b += T(40, 267, 'The promise itself changed expectations:', { size: 12.5, fill: C.muted });
  b += T(40, 285, 'a credible central bank can calm a market before spending any money.', { size: 12.5, fill: C.muted });
  write('L', 'euro-crisis-timeline.svg', doc(W, H, b, 'The euro crisis: the temporary EFSF was set up in June 2010; on 26 July 2012 ECB President Mario Draghi said the ECB would do whatever it takes; OMT was announced on 6 September 2012, the permanent ESM was established on 8 October 2012, and the ECB’s deposit rate went below zero in June 2014'));
}

// ---- F: buying on margin, both ways (lesson: account-types) ----------------------------------------------
{
  const W = 760;
  const H = 320;
  const base = 226;
  const k = 0.012; // px per euro
  const bars = [
    [130, 5000, 'Start', 'shares €10,000'],
    [330, 7000, 'Shares +20%', 'yours: €7,000 (+40%)'],
    [530, 3000, 'Shares −20%', 'yours: €3,000 (−40%)'],
  ];
  let b = T(40, 36, 'Buying on margin: €5,000 of your own and €5,000 borrowed', { size: 16, weight: 700 });
  b += legend(560, 70, [[C.teal, 'your money'], [C.light, 'borrowed']]);
  b += L(40, base, 640, base, { stroke: C.navy, w: 1.2 });
  for (const [cx, own, a, s] of bars) {
    b += R(cx - 58, base - own * k, 116, own * k, C.teal, { rx: 3 });
    b += T(cx, base - own * k / 2 + 5, eur(own), { anchor: 'middle', size: 13, weight: 700, fill: C.white });
    b += R(cx - 58, base - (own + 5000) * k, 116, 5000 * k - 2, C.light, { rx: 3 });
    b += T(cx, base - (own + 2500) * k + 4, 'loan €5,000', { anchor: 'middle', size: 12, weight: 700, fill: C.navy });
    b += T(cx, 246, a, { anchor: 'middle', size: 12.5, weight: 700 }) + T(cx, 264, s, { anchor: 'middle', size: 12, fill: C.muted });
  }
  b += R(24, 278, 712, 30, C.pale, { rx: 8 });
  b += T(40, 298, 'A 20% move in the shares becomes a 40% move in your own money (before interest).', { size: 13, weight: 700, fill: C.redText });
  write('F', 'margin-both-ways.svg', doc(W, H, b, '€5,000 of your own money plus €5,000 borrowed buys €10,000 of shares; if they rise 20% to €12,000 you keep about €7,000 (+40%), and if they fall 20% to €8,000 you are left with about €3,000 (−40%), before interest'));
}

// ---- K: how often holding periods gained (lesson: lessons-from-history) -----------------------------------
{
  const W = 760;
  const H = 316;
  const base = 222;
  const k = 1.5; // px per percentage point
  const bars = [
    [130, 73, '1 year', '72 of 98', 'worst: −43.8%'],
    [300, 88, '5 years', '83 of 94', 'worst: −12.7% a year'],
    [470, 94, '10 years', '84 of 89', 'worst: −1.7% a year'],
    [640, 100, '20 years', '79 of 79', 'worst: +2.4% a year', true],
  ];
  let b = T(40, 36, 'S&P 500, 1928 to 2025: how often a holding period ended with a gain', { size: 16, weight: 700 });
  b += L(40, base, 720, base, { stroke: C.navy, w: 1.2 });
  for (const [cx, v, a, s, w, red] of bars) {
    b += R(cx - 50, base - v * k, 100, v * k, red ? C.red : C.teal, { rx: 4 });
    b += T(cx, base - v * k + 22, `${v}%`, { anchor: 'middle', size: 14, weight: 700, fill: C.white });
    b += T(cx, 242, a, { anchor: 'middle', size: 13, weight: 700, fill: red ? C.redText : C.text });
    b += T(cx, 260, `${s} periods`, { anchor: 'middle', size: 12, fill: C.muted }) + T(cx, 278, w, { anchor: 'middle', size: 12, fill: C.muted });
  }
  b += T(24, 304, 'Damodaran’s US data with dividends, before costs, taxes and inflation: a market that prospered.', { size: 11.5, fill: C.muted });
  write('K', 'holding-periods-sp500.svg', doc(W, H, b, 'S&P 500 with dividends, 1928 to 2025: 72 of 98 one-year periods ended with a gain (73%), 83 of 94 five-year periods (88%), 84 of 89 ten-year periods (94%) and all 79 twenty-year periods; the worst twenty-year period still averaged only +2.4% a year'));
}

// ---- L: expected and actual (lesson: economic-data-and-news) -----------------------------------------------
{
  const W = 760;
  const H = 304;
  const x0 = 170;
  const k = 60; // px per percentage point
  let b = T(40, 36, 'Markets move on the surprise, not on the number (example)', { size: 16, weight: 700 });
  b += T(40, 58, 'Euro area inflation', { size: 12.5, fill: C.muted });
  b += T(24, 92, 'Expected', { size: 13, weight: 700 }) + T(24, 109, 'analysts’ average', { size: 12, fill: C.muted });
  b += R(x0, 76, 2.5 * k, 32, C.light, { rx: 4 }) + T(x0 + 2.5 * k + 8, 97, '2.5%', { size: 13, weight: 700 });
  b += T(24, 144, 'Actual', { size: 13, weight: 700 }) + T(24, 161, 'published figure', { size: 12, fill: C.muted });
  b += R(x0, 128, 2.5 * k, 32, C.teal, { rx: 4 }) + R(x0 + 2.5 * k + 2, 128, 0.4 * k - 2, 32, C.red, { rx: 4 });
  b += T(x0 + 2.9 * k + 8, 149, '2.9%', { size: 13, weight: 700 });
  b += T(x0, 184, 'A surprise of 0.4 points', { size: 13, weight: 700, fill: C.redText });
  b += R(466, 70, 270, 100, C.white, { rx: 12, stroke: C.light });
  b += T(480, 94, 'What follows', { size: 13, weight: 700 });
  b += T(480, 116, 'Investors expect the ECB to keep', { size: 12, fill: C.muted }) + T(480, 134, 'rates higher for longer: bond', { size: 12, fill: C.muted }) + T(480, 152, 'yields rise, share prices fall.', { size: 12, fill: C.muted });
  b += R(24, 204, 712, 84, C.pale, { rx: 10 });
  b += T(40, 227, 'Had it come in at 2.5%, as expected, prices might barely have moved.', { size: 12.5, fill: C.muted });
  b += T(40, 252, 'First figures get revised: Statistik Austria’s flash estimate for July 2026 was 2.7%,', { size: 12.5, fill: C.muted });
  b += T(40, 270, 'the final figure 2.8%.', { size: 12.5, fill: C.muted });
  write('L', 'expectation-surprise.svg', doc(W, H, b, 'Analysts expect euro area inflation of 2.5% and the figure comes in at 2.9%: the 0.4-point surprise makes investors expect the ECB to keep rates higher for longer, so bond yields rise and share prices fall; had it been 2.5%, prices might barely have moved'));
}

// ---- R: the two-tier board (lesson: corporate-governance-boards) ------------------------------------------
{
  const W = 760;
  const H = 262;
  const defs = arrowDef('tb', C.slate);
  const boxes = [
    [24, 'General meeting', '(Hauptversammlung)', 'the shareholders'],
    [285, 'Supervisory board', '(Aufsichtsrat)', 'monitors management'],
    [546, 'Management board', '(Vorstand)', 'runs the company'],
  ];
  let b = T(40, 36, 'An Austrian AG: who does what', { size: 16, weight: 700 });
  for (const [x, a, g, s] of boxes) {
    b += R(x, 60, 190, 92, C.white, { rx: 12, stroke: C.light });
    b += T(x + 95, 90, a, { anchor: 'middle', size: 13.5, weight: 700 }) + T(x + 95, 110, g, { anchor: 'middle', size: 12, fill: C.muted }) + T(x + 95, 130, s, { anchor: 'middle', size: 12, fill: C.muted });
  }
  b += L(218, 112, 279, 112, { stroke: C.slate, w: 2, arrow: 'tb' }) + T(249, 102, 'elects', { anchor: 'middle', size: 12, weight: 700, fill: C.slate });
  b += L(479, 112, 540, 112, { stroke: C.slate, w: 2, arrow: 'tb' }) + T(510, 102, 'monitors', { anchor: 'middle', size: 12, weight: 700, fill: C.slate });
  b += R(24, 172, 712, 72, C.pale, { rx: 10 });
  b += T(40, 196, 'The management board must weigh shareholders, employees and the public interest (§ 70 AktG).', { size: 13, weight: 700, fill: C.redText });
  b += T(40, 218, 'Listed companies also report on the Austrian Code of Corporate Governance (§ 243c UGB).', { size: 12.5, fill: C.muted });
  write('R', 'two-tier-board.svg', doc(W, H, b, 'In an Austrian AG the general meeting of shareholders elects the supervisory board, the supervisory board monitors the management board, and the management board runs the company on its own responsibility, weighing shareholders, employees and the public interest (§ 70 AktG)', defs));
}

// ---- R: the SFDR's two directions (lesson: sustainable-finance) ------------------------------------------
{
  const W = 760;
  const H = 290;
  const defs = arrowDef('sf', C.slate);
  let b = T(40, 36, 'The SFDR asks for disclosure in two directions', { size: 16, weight: 700 });
  b += R(24, 64, 180, 136, C.white, { rx: 12, stroke: C.light });
  b += T(114, 126, 'Environment', { anchor: 'middle', size: 14, weight: 700 }) + T(114, 146, 'and society', { anchor: 'middle', size: 14, weight: 700 });
  b += R(556, 64, 180, 136, C.white, { rx: 12, stroke: C.light });
  b += T(646, 126, 'The value of', { anchor: 'middle', size: 14, weight: 700 }) + T(646, 146, 'the investment', { anchor: 'middle', size: 14, weight: 700 });
  b += L(212, 112, 548, 112, { stroke: C.slate, w: 2, arrow: 'sf' });
  b += T(380, 98, 'Sustainability risks (outside-in)', { anchor: 'middle', size: 12.5, weight: 700 });
  b += L(548, 160, 212, 160, { stroke: C.slate, w: 2, arrow: 'sf' });
  b += T(380, 182, 'Adverse impacts (inside-out)', { anchor: 'middle', size: 12.5, weight: 700 });
  b += R(24, 216, 712, 58, C.pale, { rx: 10 });
  b += T(40, 239, 'The SFDR does not force anyone to invest green: it makes them justify their claims.', { size: 13, weight: 700, fill: C.redText });
  b += T(40, 259, 'Fund documents must explain both directions; read them before trusting an ESG label.', { size: 12.5, fill: C.muted });
  write('R', 'sfdr-two-directions.svg', doc(W, H, b, 'The SFDR requires financial market participants to explain how sustainability risks can affect the value of investments (outside-in) and the adverse impacts their investments have on the environment and society (inside-out); it does not force them to invest green', defs));
}

// ---- H: two ETFs, the same names (lesson: factor-sector-thematic-etfs) ------------------------------------
{
  const W = 760;
  const H = 336;
  const circ = (cx, cy, r, fill, op) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" fill-opacity="${op}" stroke="${C.slate}" stroke-width="1.5"/>`;
  let b = T(40, 36, 'A world ETF plus a technology ETF: the same big names twice', { size: 16, weight: 700 });
  b += circ(300, 154, 110, C.light, 0.55) + circ(460, 154, 110, C.teal, 0.25);
  b += T(270, 146, 'World index ETF', { anchor: 'middle', size: 13, weight: 700 }) + T(270, 164, 'many companies,', { anchor: 'middle', size: 12, fill: C.muted }) + T(270, 180, 'all sectors', { anchor: 'middle', size: 12, fill: C.muted });
  b += T(490, 146, 'Technology ETF', { anchor: 'middle', size: 13, weight: 700 }) + T(490, 164, 'often a few', { anchor: 'middle', size: 12, fill: C.muted }) + T(490, 180, 'dozen companies', { anchor: 'middle', size: 12, fill: C.muted });
  b += `<circle cx="380" cy="154" r="6" fill="${C.red}"/>` + L(380, 160, 380, 270, { stroke: C.red, w: 2 });
  b += T(380, 288, 'in both: the same largest companies', { anchor: 'middle', size: 13, weight: 700, fill: C.redText });
  b += R(24, 300, 712, 26, C.pale, { rx: 8 });
  b += T(40, 318, 'Your portfolio is more concentrated in the same few companies than you may realise.', { size: 12.5, fill: C.muted });
  write('H', 'etf-overlap.svg', doc(W, H, b, 'A world-index ETF holds many companies across all sectors and a technology thematic ETF often only a few dozen; many of the largest companies in the thematic ETF are also among the largest in the world index, so owning both concentrates the portfolio in the same names'));
}

// ---- N: what day-trading costs add up to (lesson: trading-styles) ----------------------------------------
{
  const W = 760;
  const H = 300;
  const defs = arrowDef('dt', C.slate);
  const card = (x, head, value, sub) =>
    R(x, 56, 216, 92, C.white, { rx: 12, stroke: C.light }) + T(x + 16, 80, head, { size: 13, weight: 700 }) + T(x + 16, 110, value, { size: 20, weight: 700 }) + T(x + 16, 134, sub, { size: 12, fill: C.muted });
  let b = T(40, 36, 'Day trading €5,000: what the costs add up to in a year', { size: 16, weight: 700 });
  b += card(24, 'One round trip', '€5', '0.1% of €5,000');
  b += card(272, '10 round trips a day', '€50', 'spread plus fees');
  b += card(520, '220 trading days', '€11,000', 'in one year');
  b += L(244, 102, 266, 102, { stroke: C.slate, w: 2, arrow: 'dt' }) + L(492, 102, 514, 102, { stroke: C.slate, w: 2, arrow: 'dt' });
  const x0 = 190;
  const k = 0.04; // px per euro
  b += T(24, 186, 'Money used', { size: 13, weight: 700 }) + R(x0, 168, 5000 * k, 28, C.teal, { rx: 3 }) + T(x0 + 5000 * k + 8, 187, '€5,000', { size: 13, weight: 700 });
  b += T(24, 226, 'Costs in a year', { size: 13, weight: 700 }) + R(x0, 208, 11000 * k, 28, C.slate, { rx: 3 }) + T(x0 + 11000 * k + 8, 227, '€11,000', { size: 13, weight: 700 });
  b += R(24, 252, 712, 34, C.pale, { rx: 8 });
  b += T(40, 274, 'Just to break even, the trader must earn more than twice the money used.', { size: 13, weight: 700, fill: C.redText });
  write('N', 'day-trading-costs.svg', doc(W, H, b, 'A trader who buys and sells €5,000 of shares 10 times a day with costs of 0.1% per round trip pays €5 a trip, €50 a day and €11,000 over 220 trading days: more than twice the €5,000 used', defs));
}

// ---- I: reporting deadlines (lesson: annual-reports) --------------------------------------------------------
{
  const W = 760;
  const H = 286;
  const x = (m) => 60 + m * (640 / 24); // months since 1 January 2026
  let b = T(40, 36, 'An Austrian issuer’s reporting deadlines', { size: 16, weight: 700 });
  b += R(x(0), 118, x(12) - x(0) - 2, 26, C.light, { rx: 4 }) + T((x(0) + x(12)) / 2, 136, 'Financial year 2026', { anchor: 'middle', size: 12.5, weight: 700, fill: C.navy });
  b += R(x(12), 118, x(18) - x(12), 26, C.pale, { rx: 4, stroke: C.light }) + T((x(12) + x(18)) / 2, 136, 'January–June 2027', { anchor: 'middle', size: 12, weight: 700, fill: C.navy });
  b += L(60, 152, 700, 152, { stroke: C.navy, w: 1.2 });
  for (let i = 0; i <= 2; i++) b += L(x(i * 12), 146, x(i * 12), 158, { stroke: C.navy, w: 1.2 });
  b += T(x(6), 172, '2026', { anchor: 'middle', size: 12.5, fill: C.muted }) + T(x(18), 172, '2027', { anchor: 'middle', size: 12.5, fill: C.muted });
  b += L(x(16), 88, x(16), 152, { stroke: C.red, w: 2.5 });
  b += T(x(16), 64, '30 April 2027: annual financial report', { anchor: 'middle', size: 12.5, weight: 700, fill: C.redText }) + T(x(16), 81, 'within four months', { anchor: 'middle', size: 12, fill: C.muted });
  b += L(x(21), 152, x(21), 186, { stroke: C.slate, w: 2 });
  b += T(732, 202, '30 September 2027: half-yearly report', { anchor: 'end', size: 12.5, weight: 700 }) + T(732, 219, 'within three months', { anchor: 'end', size: 12, fill: C.muted });
  b += R(24, 236, 712, 36, C.pale, { rx: 8 });
  b += T(40, 259, 'Annual financial reports must stay publicly available for at least ten years (§ 124 BörseG 2018).', { size: 12.5, fill: C.muted });
  write('I', 'reporting-deadlines.svg', doc(W, H, b, 'An Austrian issuer with shares on a regulated market must publish its annual financial report for 2026 by 30 April 2027 (within four months) and its half-yearly report for January to June 2027 by 30 September 2027 (within three months)'));
}

// ---- D: a big order and a dark pool (lesson: where-shares-trade) -------------------------------------------
{
  const W = 760;
  const H = 276;
  const x0 = 220;
  const k = 0.00016; // px per share
  let b = T(40, 36, 'Selling 2 million shares of a company that trades 500,000 a day', { size: 16, weight: 700 });
  b += T(24, 82, 'A normal day', { size: 13, weight: 700 }) + R(x0, 64, 500000 * k, 28, C.teal, { rx: 3 }) + T(x0 + 500000 * k + 8, 83, '500,000 shares', { size: 13, weight: 700 });
  b += T(24, 122, 'The fund’s order', { size: 13, weight: 700 }) + R(x0, 104, 2000000 * k, 28, C.slate, { rx: 3 });
  for (let i = 1; i < 4; i++) b += L(x0 + i * 500000 * k, 104, x0 + i * 500000 * k, 132, { stroke: C.white, w: 2 });
  b += T(x0 + 2000000 * k + 8, 123, 'four days of normal trading', { size: 13, weight: 700, fill: C.redText });
  b += R(24, 152, 348, 104, C.white, { rx: 12, stroke: C.light });
  b += T(40, 178, 'Lit order book', { size: 13.5, weight: 700 }) + T(40, 200, 'Everyone sees the order: the price', { size: 12.5, fill: C.muted }) + T(40, 218, 'can drop before the fund has', { size: 12.5, fill: C.muted }) + T(40, 236, 'finished selling.', { size: 12.5, fill: C.muted });
  b += R(388, 152, 348, 104, C.white, { rx: 12, stroke: C.light });
  b += T(404, 178, 'Dark pool', { size: 13.5, weight: 700 }) + T(404, 200, 'The fund looks for a buyer', { size: 12.5, fill: C.muted }) + T(404, 218, 'without showing the order', { size: 12.5, fill: C.muted }) + T(404, 236, 'in advance.', { size: 12.5, fill: C.muted });
  write('D', 'big-order-dark-pool.svg', doc(W, H, b, 'A pension fund wants to sell 2 million shares of a company that normally trades 500,000 shares a day, four days of normal volume; in a lit order book everyone would see the order and the price could fall before the sale is done, so it may look for a buyer in a dark pool'));
}

// ---- C: how a listed REIT works (lesson: reits) ------------------------------------------------------------
{
  const W = 760;
  const H = 264;
  const defs = arrowDef('re', C.slate);
  let b = T(40, 36, 'A listed REIT: a slice of many buildings, bought as shares', { size: 16, weight: 700 });
  b += R(24, 62, 180, 104, C.white, { rx: 12, stroke: C.light }) + T(114, 104, 'You', { anchor: 'middle', size: 14, weight: 700 }) + T(114, 130, '€2,000', { anchor: 'middle', size: 18, weight: 700 });
  b += R(290, 62, 180, 104, C.white, { rx: 12, stroke: C.light }) + T(380, 104, 'Listed REIT', { anchor: 'middle', size: 14, weight: 700 }) + T(380, 126, 'a company', { anchor: 'middle', size: 12, fill: C.muted }) + T(380, 142, 'with shares', { anchor: 'middle', size: 12, fill: C.muted });
  b += R(556, 62, 180, 104, C.white, { rx: 12, stroke: C.light }) + T(646, 98, 'Hundreds', { anchor: 'middle', size: 14, weight: 700 }) + T(646, 116, 'of buildings', { anchor: 'middle', size: 14, weight: 700 }) + T(646, 138, 'offices, flats, warehouses', { anchor: 'middle', size: 11.5, fill: C.muted });
  b += L(210, 96, 284, 96, { stroke: C.slate, w: 2, arrow: 're' }) + T(247, 88, 'shares', { anchor: 'middle', size: 12, weight: 700, fill: C.slate });
  b += L(284, 134, 210, 134, { stroke: C.slate, w: 2, arrow: 're' }) + T(247, 152, 'dividends', { anchor: 'middle', size: 12, weight: 700, fill: C.slate });
  b += L(476, 96, 550, 96, { stroke: C.slate, w: 2, arrow: 're' }) + T(513, 88, 'owns', { anchor: 'middle', size: 12, weight: 700, fill: C.slate });
  b += L(550, 134, 476, 134, { stroke: C.slate, w: 2, arrow: 're' }) + T(513, 152, 'rent', { anchor: 'middle', size: 12, weight: 700, fill: C.slate });
  b += R(24, 184, 712, 64, C.pale, { rx: 10 });
  b += T(40, 208, 'You can sell on any trading day, but the price also moves every day.', { size: 13, weight: 700, fill: C.redText });
  b += T(40, 229, 'Non-traded REITs have no market price, high upfront fees, and may take years to get out of (SEC).', { size: 12.5, fill: C.muted });
  write('C', 'reit-flow.svg', doc(W, H, b, 'With €2,000 you can buy shares of a listed REIT, a company that owns and runs hundreds of buildings; the rent comes back to you as dividends, and you can sell any trading day, but the price moves every day', defs));
}

// ---- K: five signs of a bubble (lesson: bubbles-and-manias) ------------------------------------------------
{
  const W = 760;
  const H = 300;
  const steps = [
    ['A compelling', 'story', 'railways, radio,', 'the internet'],
    ['Easy money', 'and borrowing', '1920s: often only', '10% paid in cash'],
    ['New', 'investors', 'first-time buyers', 'join the rush'],
    ['Extreme', 'valuations', 'tech P/E of about', '126 in March 2000'],
    ['“This time', 'is different”', 'experts say the old', 'rules no longer apply'],
  ];
  let b = T(40, 36, 'Five ingredients that often come together in a bubble', { size: 16, weight: 700 });
  steps.forEach(([h1, h2, a, c], i) => {
    const x = 24 + i * 143;
    const y = 150 - i * 22;
    const red = i === 4;
    b += R(x, y, 137, 118, C.white, { rx: 10, stroke: red ? C.red : C.light, sw: red ? 2 : 1.5 });
    b += T(x + 10, y + 22, `${i + 1}.`, { size: 13, weight: 700, fill: red ? C.redText : C.slate });
    b += T(x + 10, y + 42, h1, { size: 12.5, weight: 700, fill: red ? C.redText : C.text }) + T(x + 10, y + 58, h2, { size: 12.5, weight: 700, fill: red ? C.redText : C.text });
    b += T(x + 10, y + 82, a, { size: 11.5, fill: C.muted }) + T(x + 10, y + 99, c, { size: 11.5, fill: C.muted });
  });
  b += T(24, 290, 'The story is often true in the long run; the mistake is the price paid for it.', { size: 12.5, fill: C.muted });
  write('K', 'bubble-signs.svg', doc(W, H, b, 'Five ingredients that often come together in bubbles: a compelling story, easy money and borrowing (in the 1920s buyers often paid only 10% in cash), new investors, extreme valuations (a P/E of about 126 for large US technology companies in March 2000) and the claim that this time is different'));
}

// ---- Q: do you need to file? (lesson: filing-and-records) -------------------------------------------------
{
  const W = 760;
  const H = 272;
  const rows = [
    ['Everything at Austrian banks, KESt withheld', 'Generally no', C.teal],
    ['A foreign broker that withholds no Austrian tax', 'Yes: form E 1kv', C.red],
    ['Losses at one bank, gains at another', 'Optional: KESt back', C.light],
    ['A low total income', 'Optional: normal rate', C.light],
  ];
  let b = T(40, 36, 'Capital income in Austria: do you need to file a tax return?', { size: 16, weight: 700 });
  rows.forEach(([sit, ans, fill], i) => {
    const y = 58 + i * 44;
    b += R(24, y, 480, 36, C.white, { rx: 8, stroke: C.light }) + T(40, y + 23, sit, { size: 13, weight: 500 });
    b += R(516, y, 220, 36, fill, { rx: 18 }) + T(626, y + 23, ans, { anchor: 'middle', size: 12.5, weight: 700, fill: fill === C.light ? C.navy : C.white });
  });
  b += T(24, 258, 'Simplified, and rules change: check the BMF and FinanzOnline, or ask a tax adviser.', { size: 12, fill: C.muted });
  write('Q', 'do-you-need-to-file.svg', doc(W, H, b, 'Do you need to file? With everything at Austrian banks and KESt withheld, generally not; with a foreign broker that withholds no Austrian tax, yes, in form E 1kv; with losses at one bank and gains at another, optionally, to get KESt back; with a low total income, optionally, for the normal tax rate'));
}

// ---- B: how a listing can end (lesson: life-after-ipo) ----------------------------------------------------
{
  const W = 760;
  const H = 292;
  const rows = [
    ['Takeover or merger', 'paid in cash, in the buyer’s shares or both; the old shares stop trading'],
    ['Squeeze-out', 'from 90% the main shareholder can buy out the rest for cash', true],
    ['Delisting', 'the shares still exist, but they are much harder to sell'],
    ['Going private', 'investors buy all the shares and take the company off the exchange'],
    ['Bankruptcy', 'creditors are paid first; shareholders often receive nothing'],
  ];
  let b = T(40, 36, 'Five ways a share can stop trading, and what you get', { size: 16, weight: 700 });
  rows.forEach(([head, text, red], i) => {
    const y = 56 + i * 42;
    b += R(24, y, 712, 34, red ? C.white : C.pale, { rx: 8, stroke: red ? C.red : undefined, sw: 2 });
    b += T(40, y + 22, head, { size: 13, weight: 700, fill: red ? C.redText : C.text }) + T(220, y + 22, text, { size: 12.5, fill: C.muted });
  });
  b += T(24, 280, 'In a squeeze-out you cannot refuse, but an independent expert checks the cash compensation.', { size: 12, fill: C.muted });
  write('B', 'how-listings-end.svg', doc(W, H, b, 'Five ways a share can stop trading: a takeover or merger (paid in cash, shares or both), a squeeze-out (from 90% the main shareholder can buy out the rest for cash), a delisting (the shares still exist but are hard to sell), going private, and bankruptcy (creditors first, shareholders often nothing)'));
}

// ---- H: the daily reset of leveraged and inverse ETFs (lesson: leveraged-inverse-etfs) --------------------
{
  const W = 760;
  const H = 314;
  const y = (v) => 204 - (v - 85) * 2.8;
  const dot = (cx, cy, fill) => `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="5" fill="${fill}"/>`;
  const panels = [
    [24, 'Index', [100, 110, 99], C.navy, '−1%', ''],
    [268, '2× leveraged ETF', [100, 120, 96], C.slate, '−4%', '(not −2%)'],
    [512, 'Inverse ETF', [100, 90, 99], C.teal, '−1%', '(not +1%)'],
  ];
  let b = T(40, 36, 'Two days, three results: leveraged and inverse ETFs reset every day', { size: 16, weight: 700 });
  for (const [px, name, vals, col, res, note] of panels) {
    b += R(px, 52, 224, 204, C.white, { rx: 12, stroke: C.light });
    b += T(px + 112, 74, name, { anchor: 'middle', size: 13, weight: 700 });
    const xs = [px + 34, px + 112, px + 190];
    b += P(`M${xs[0]} ${r1(y(vals[0]))} L${xs[1]} ${r1(y(vals[1]))} L${xs[2]} ${r1(y(vals[2]))}`, { stroke: col, w: 2.5 });
    vals.forEach((v, i) => (b += dot(xs[i], y(v), col) + T(xs[i], y(v) - 10, String(v), { anchor: 'middle', size: 12.5, weight: 700 })));
    ['start', 'day 1', 'day 2'].forEach((d, i) => (b += T(xs[i], 222, d, { anchor: 'middle', size: 11.5, fill: C.muted })));
    b += T(px + 112, 244, `${res} ${note}`.trim(), { anchor: 'middle', size: 13, weight: 700 });
  }
  b += R(24, 266, 712, 36, C.pale, { rx: 8 });
  b += T(40, 289, 'The 2× and the inverse apply to each single day, not to the whole period.', { size: 13, weight: 700, fill: C.redText });
  write('H', 'daily-reset.svg', doc(W, H, b, 'An index goes from 100 to 110 (+10%) and then to 99 (−10%), a loss of 1%; a 2× leveraged ETF goes from 100 to 120 and then to 96, a loss of 4%, not 2%; an inverse ETF goes from 100 to 90 and then to 99, also a loss of 1%, not a gain'));
}

// ---- I: where a DCF value comes from (lesson: intrinsic-value-and-dcf) ------------------------------------
{
  const W = 760;
  const H = 262;
  const x0 = 40;
  const k = 34; // px per euro
  const years = [1.1, 1.06, 1.02, 0.98, 0.95];
  let b = T(40, 36, 'A simple DCF: where the €18.93 per share comes from', { size: 16, weight: 700 });
  b += T(40, 58, 'Free cash flow €1.20 a share, +5% a year for five years, then +2% forever, discounted at 9%', { size: 12.5, fill: C.muted });
  let x = x0;
  years.forEach((v, i) => {
    b += R(x, 76, v * k - 2, 44, i % 2 ? C.teal : C.slate, { rx: 3 }) + T(x + (v * k - 2) / 2, 103, String(i + 1), { anchor: 'middle', size: 12, weight: 700, fill: C.white });
    x += v * k;
  });
  b += R(x, 76, 13.81 * k, 44, C.red, { rx: 3 }) + T(x + 13.81 * k / 2, 103, 'terminal value: €13.81', { anchor: 'middle', size: 13, weight: 700, fill: C.white });
  b += L(x0, 130, x - 4, 130, { stroke: C.slate, w: 1.5 }) + T(x0, 148, 'years 1–5: €5.12 (27%)', { size: 12.5, weight: 700, fill: C.slate });
  b += L(x + 2, 130, x + 13.81 * k, 130, { stroke: C.red, w: 1.5 }) + T(x + 8, 148, 'everything after year 5, discounted: about 73% of the value', { size: 12.5, weight: 700, fill: C.redText });
  b += T(40, 184, 'Total: €5.12 + €13.81 = €18.93 per share', { size: 14, weight: 700 });
  b += R(24, 202, 712, 46, C.pale, { rx: 10 });
  b += T(40, 222, 'Most of the value rests on the roughest assumptions: growth and the discount rate far in the future.', { size: 12.5, fill: C.muted });
  b += T(40, 240, 'Small changes to them move the answer a lot.', { size: 12.5, fill: C.muted });
  write('I', 'dcf-terminal-value.svg', doc(W, H, b, 'A simple DCF: free cash flow of €1.20 a share growing 5% a year for five years, then 2% forever, discounted at 9%: years 1 to 5 are worth €5.12 today and the terminal value €13.81, a total of €18.93 per share, about 73% of it from the terminal value'));
}

// ---- L: bond price and yield, and the curve (lesson: bond-yields-and-the-yield-curve) ---------------------
{
  const W = 760;
  const H = 292;
  const mx = [420, 470, 520, 640, 710];
  const curve = (ys) => `M${mx.map((x, i) => `${x} ${ys[i]}`).join(' L')}`;
  let b = T(40, 36, 'Bond prices and yields, and the shape of the yield curve', { size: 16, weight: 700 });
  b += L(380, 56, 380, 268, { stroke: C.grid, w: 1.5 });
  b += T(24, 72, 'Price and yield move in opposite directions', { size: 13.5, weight: 700 });
  b += T(24, 92, 'A bond pays €103 in one year (€100 + €3 interest).', { size: 12, fill: C.muted });
  b += T(24, 124, 'Investors require 3%:', { size: 12.5, fill: C.muted }) + T(24, 144, '€103 ÷ 1.03 = €100.00', { size: 14, weight: 700 });
  b += T(24, 172, 'Rates rise to 5%:', { size: 12.5, fill: C.muted }) + T(24, 192, '€103 ÷ 1.05 = €98.10', { size: 14, weight: 700 });
  b += T(24, 222, 'Yield up, price down.', { size: 13.5, weight: 700, fill: C.redText });
  b += T(24, 244, 'Longer bonds react more: 10-year US', { size: 12, fill: C.muted }) + T(24, 260, 'Treasuries returned −17.8% in 2022.', { size: 12, fill: C.muted });
  b += T(400, 72, 'The yield curve: two shapes', { size: 13.5, weight: 700 });
  b += L(410, 216, 724, 216, { stroke: C.navy, w: 1.2 }) + L(410, 96, 410, 216, { stroke: C.navy, w: 1.2 });
  b += T(414, 92, 'yield', { size: 11, fill: C.muted });
  ['3 m', '1 y', '2 y', '10 y', '30 y'].forEach((m, i) => (b += T(mx[i], 232, m, { anchor: 'middle', size: 11.5, fill: C.muted })));
  b += P(curve([190, 176, 166, 136, 126]), { stroke: C.teal, w: 3 });
  b += P(curve([118, 128, 140, 170, 176]), { stroke: C.red, w: 3 });
  b += R(410, 248, 18, 4, C.teal, { rx: 1 }) + T(434, 254, 'normal: long above short', { size: 12, fill: C.muted });
  b += R(410, 268, 18, 4, C.red, { rx: 1 }) + T(434, 274, 'inverted: a famous recession signal', { size: 12, weight: 700, fill: C.redText });
  b += T(724, 92, 'illustration', { anchor: 'end', size: 11, fill: C.muted });
  write('L', 'bond-price-yield.svg', doc(W, H, b, 'A bond paying €103 in one year is worth €100 when investors require 3% and €98.10 when rates rise to 5%: yield up, price down. The yield curve is usually upward sloping; when it inverts, short-term yields are above long-term ones (illustration)'));
}

// ---- N: a call's payoff at expiry (lesson: options) --------------------------------------------------------
{
  const W = 760;
  const H = 290;
  const x = (p) => 110 + (p - 80) * 14;
  const y = (r) => 170 - r * 6;
  let b = T(40, 36, 'Buying a call: strike €100, premium €5, result per share at expiry', { size: 16, weight: 700 });
  b += L(x(80), y(0), x(120), y(0), { stroke: C.navy, w: 1.2 });
  for (const p of [80, 90, 100, 110, 120]) b += L(x(p), y(0) - 4, x(p), y(0) + 4, { stroke: C.navy, w: 1.2 }) + T(x(p), 250, `€${p}`, { anchor: 'middle', size: 12, fill: C.muted });
  b += T(x(100), 270, 'share price at expiry', { anchor: 'middle', size: 12, fill: C.muted });
  for (const [r, s] of [[15, '+€15'], [0, '€0'], [-5, '−€5']]) b += T(x(80) - 10, y(r) + 4, s, { anchor: 'end', size: 12, fill: C.muted });
  b += P(`M${x(80)} ${y(-5)} L${x(100)} ${y(-5)} L${x(120)} ${y(15)}`, { stroke: C.teal, w: 3 });
  b += T(x(88), y(-5) + 20, 'the most you can lose: the €5 premium', { anchor: 'middle', size: 12, fill: C.muted });
  b += `<circle cx="${x(105)}" cy="${y(0)}" r="6" fill="${C.red}"/>` + T(x(105) - 12, y(0) - 12, 'break-even €105: strike + premium', { anchor: 'end', size: 12.5, weight: 700, fill: C.redText });
  b += `<circle cx="${x(120)}" cy="${y(15)}" r="5" fill="${C.teal}"/>` + T(x(120) - 10, y(15) - 10, '+€15 at €120 (+300% on the €5)', { anchor: 'end', size: 12.5, weight: 700 });
  write('N', 'call-payoff.svg', doc(W, H, b, 'A call with strike €100 bought for a €5 premium: at expiry the result is −€5 at any share price up to €100, zero at €105 (strike plus premium) and +€15 at €120; the most you can lose is the premium'));
}

// ---- N: daily margin on a future (lesson: futures) ---------------------------------------------------------
{
  const W = 760;
  const H = 300;
  const base = 216;
  const k = 0.018; // px per euro
  const bars = [
    [120, 8000, 'Initial margin', 'deposited'],
    [300, 5000, 'Day 1: index −3%', '−€3,000'],
    [480, 2090, 'Day 2: index −3%', '−€2,910'],
  ];
  let b = T(40, 36, 'An index future worth €100,000: the margin account day by day', { size: 16, weight: 700 });
  b += L(40, base, 580, base, { stroke: C.navy, w: 1.2 });
  for (const [cx, v, a, s] of bars) {
    b += R(cx - 50, base - v * k, 100, v * k, C.teal, { rx: 4 });
    b += T(cx, base - v * k - 8, v === 2090 ? 'about €2,090' : eur(v), { anchor: 'middle', size: 14, weight: 700 });
    b += T(cx, 236, a, { anchor: 'middle', size: 12.5, weight: 700 }) + T(cx, 254, s, { anchor: 'middle', size: 12, fill: C.muted });
  }
  b += R(600, 66, 136, 150, C.white, { rx: 12, stroke: C.light });
  b += T(668, 92, 'Gains and losses', { anchor: 'middle', size: 12.5, weight: 700 }) + T(668, 110, 'are settled', { anchor: 'middle', size: 12.5, weight: 700 }) + T(668, 128, 'every day', { anchor: 'middle', size: 12.5, weight: 700 });
  b += T(668, 156, 'then: more money,', { anchor: 'middle', size: 12, fill: C.muted }) + T(668, 174, 'or the position', { anchor: 'middle', size: 12, fill: C.muted }) + T(668, 192, 'is closed', { anchor: 'middle', size: 12, fill: C.muted });
  b += R(24, 266, 712, 26, C.pale, { rx: 8 });
  b += T(40, 284, 'Both sides are obliged, so losses can exceed the deposit.', { size: 13, weight: 700, fill: C.redText });
  write('N', 'futures-daily-margin.svg', doc(W, H, b, 'You buy an index future worth €100,000 with €8,000 initial margin: a 3% fall takes €3,000 from the margin account, a second 3% fall another €2,910, leaving about €2,090, so the clearing house demands more money or closes the position; losses can exceed the deposit'));
}

// ---- P: sequence risk (lesson: sequence-risk) --------------------------------------------------------------
{
  const W = 760;
  const H = 314;
  const xs = [90, 250, 410, 570];
  const y = (v) => 236 - (v - 50000) * 0.0022;
  const dot = (cx, cy, fill) => `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="5" fill="${fill}"/>`;
  const a = [100000, 63000, 58300, 62790];
  const bb = [100000, 117000, 117700, 75390];
  let b = T(40, 36, 'Same returns, different order: two people taking €10,000 a year', { size: 16, weight: 700 });
  b += T(40, 58, '€100,000 each, €10,000 withdrawn at the start of each year; returns −30%, +10%, +30% in a different order', { size: 12, fill: C.muted });
  b += P(`M${xs.map((x, i) => `${x} ${r1(y(bb[i]))}`).join(' L')}`, { stroke: C.teal, w: 3 }) + P(`M${xs.map((x, i) => `${x} ${r1(y(a[i]))}`).join(' L')}`, { stroke: C.slate, w: 3 });
  xs.forEach((x, i) => (b += dot(x, y(bb[i]), C.teal) + dot(x, y(a[i]), C.slate)));
  b += T(170, 92, '+30%', { anchor: 'middle', size: 12, weight: 700, fill: C.teal }) + T(500, 122, '−30%', { size: 12, weight: 700, fill: C.teal });
  b += T(160, 178, '−30%', { anchor: 'end', size: 12, weight: 700, fill: C.slate }) + T(490, 236, '+30%', { anchor: 'middle', size: 12, weight: 700, fill: C.slate });
  b += T(xs[3] + 12, y(bb[3]) + 4, 'B: €75,390', { size: 13, weight: 700 }) + T(xs[3] + 12, y(a[3]) + 4, 'A: €62,790', { size: 13, weight: 700 });
  ['start', 'year 1', 'year 2', 'year 3'].forEach((d, i) => (b += T(xs[i], 262, d, { anchor: 'middle', size: 12, fill: C.muted })));
  b += R(24, 274, 712, 30, C.pale, { rx: 8 });
  b += T(40, 294, 'Only the order differs: A had to sell right after the fall, and ends €12,600 below B.', { size: 13, weight: 700, fill: C.redText });
  write('P', 'sequence-two-retirees.svg', doc(W, H, b, 'Two investors start with €100,000 and withdraw €10,000 at the start of each year; A gets −30%, +10% and +30% and ends with €62,790, B gets the same returns in the order +30%, +10%, −30% and ends with €75,390, €12,600 more'));
}

// ---- P: a 60/40 mix is smoother than its parts (lesson: correlation-and-portfolio-risk) --------------------
{
  const W = 760;
  const H = 288;
  const x0 = 290;
  const k = 20; // px per percentage point
  const rows = [
    ['S&P 500', 19.4, C.slate],
    ['10-year US Treasuries', 7.9, C.teal],
    ['60/40, weighted average', 14.8, C.light],
    ['60/40, actual (rebalanced yearly)', 12.1, C.red],
  ];
  let b = T(40, 36, 'Volatility of shares, bonds and a 60/40 mix, US 1928–2025', { size: 16, weight: 700 });
  rows.forEach(([label, v, fill], i) => {
    const y = 58 + i * 40;
    b += T(24, y + 19, label, { size: 13, weight: 700, fill: fill === C.red ? C.redText : C.text });
    b += R(x0, y, v * k, 28, fill, { rx: 4 });
    b += T(x0 + v * k + 8, y + 19, `${v.toFixed(1)}%`, { size: 13, weight: 700, fill: fill === C.red ? C.redText : C.text });
  });
  b += R(24, 222, 712, 54, C.pale, { rx: 10 });
  b += T(40, 244, 'Shares and bonds barely moved together over the whole period (correlation 0.02).', { size: 12.5, fill: C.muted });
  b += T(40, 263, 'But correlations change: about −0.36 in 2000–2025, yet in 2022 both fell about 18%.', { size: 12.5, fill: C.muted });
  write('P', 'mix-60-40-volatility.svg', doc(W, H, b, 'US data 1928–2025: S&P 500 volatility 19.4%, 10-year Treasury bonds 7.9%; the weighted average for a 60/40 mix would be 14.8%, but the actual volatility of a 60/40 mix rebalanced every year was 12.1%, because the correlation was close to zero (0.02)'));
}

// ---- P: two funds and their Sharpe ratios (lesson: risk-adjusted-returns) ---------------------------------
{
  const W = 760;
  const H = 262;
  const card = (x, name, line, calc, red) =>
    R(x, 56, 348, 118, C.white, { rx: 12, stroke: red ? C.red : C.light, sw: red ? 2 : 1.5 }) +
    T(x + 20, 84, name, { size: 14, weight: 700 }) + T(x + 20, 106, line, { size: 12.5, fill: C.muted }) +
    T(x + 20, 148, calc, { size: 20, weight: 700, fill: red ? C.redText : C.text });
  let b = T(40, 36, 'Fund A returned more; fund B earned more per unit of risk', { size: 16, weight: 700 });
  b += card(24, 'Fund A', 'return 12% a year, volatility 20%', 'Sharpe (12 − 3) ÷ 20 = 0.45');
  b += card(388, 'Fund B', 'return 9% a year, volatility 10%', 'Sharpe (9 − 3) ÷ 10 = 0.60', true);
  b += R(24, 190, 712, 58, C.pale, { rx: 10 });
  b += T(40, 212, 'Sharpe ratio = (return − risk-free rate) ÷ volatility, here with a risk-free rate of 3%.', { size: 12.5, fill: C.muted });
  b += T(40, 232, 'US 1928–2025: S&P 500 0.43, a 60/40 mix 0.46, 10-year bonds 0.18.', { size: 12.5, fill: C.muted });
  write('P', 'sharpe-two-funds.svg', doc(W, H, b, 'With a risk-free rate of 3%: fund A returns 12% with 20% volatility, a Sharpe ratio of (12 − 3) ÷ 20 = 0.45; fund B returns 9% with 10% volatility, a Sharpe ratio of (9 − 3) ÷ 10 = 0.60, more return per unit of risk'));
}

// ---- R: savings above the deposit guarantee (lesson: bank-failures-and-bail-in) ---------------------------
{
  const W = 760;
  const H = 262;
  const x0 = 170;
  const k = 0.003; // px per euro
  let b = T(40, 36, '€130,000 in savings: at one bank, or split between two', { size: 16, weight: 700 });
  b += T(40, 58, 'The deposit guarantee covers up to €100,000 per person and bank', { size: 12.5, fill: C.muted });
  b += T(24, 96, 'One bank', { size: 13.5, weight: 700 });
  b += R(x0, 76, 100000 * k, 34, C.teal, { rx: 4 }) + T(x0 + 12, 98, 'covered: €100,000', { size: 12.5, weight: 700, fill: C.white });
  b += R(x0 + 100000 * k + 3, 76, 30000 * k - 3, 34, C.white, { rx: 4, stroke: C.slate, dash: '5 4' });
  b += T(x0 + 130000 * k + 10, 98, '€30,000 not covered', { size: 12.5, weight: 700, fill: C.slate });
  b += T(24, 150, 'Two banks', { size: 13.5, weight: 700 });
  b += R(x0, 130, 65000 * k, 34, C.teal, { rx: 4 }) + T(x0 + 12, 152, '€65,000', { size: 12.5, weight: 700, fill: C.white });
  b += R(x0 + 65000 * k + 6, 130, 65000 * k, 34, C.teal, { rx: 4 }) + T(x0 + 65000 * k + 18, 152, '€65,000', { size: 12.5, weight: 700, fill: C.white });
  b += T(x0 + 130000 * k + 16, 152, 'all covered', { size: 13, weight: 700, fill: C.redText });
  b += R(24, 186, 712, 62, C.pale, { rx: 10 });
  b += T(40, 208, 'Only at two different banks, not two brands of the same bank.', { size: 12.5, fill: C.muted });
  b += T(40, 228, 'In a bail-in, shareholders lose first, then creditors; securities in your account stay yours.', { size: 12.5, fill: C.muted });
  write('R', 'deposit-guarantee-split.svg', doc(W, H, b, '€130,000 of savings at one Austrian bank: the deposit guarantee covers €100,000 and €30,000 is not covered; €65,000 at each of two different banks is fully covered'));
}

// ---- I: "adjusted" figures (lesson: red-flags-and-adjusted-figures) --------------------------------------
{
  const W = 760;
  const H = 296;
  const x0 = 230;
  const k = 6; // px per € million
  let b = T(40, 36, 'Alpenrad AG (made-up): reported and “adjusted” EBIT', { size: 16, weight: 700 });
  b += T(24, 82, 'EBIT (IFRS)', { size: 13.5, weight: 700 }) + R(x0, 62, 50 * k, 32, C.teal, { rx: 4 }) + T(x0 + 50 * k + 10, 83, '€50m', { size: 13, weight: 700 });
  b += T(24, 128, '“Adjusted” EBIT', { size: 13.5, weight: 700 }) + R(x0, 108, 50 * k, 32, C.teal, { rx: 4 });
  b += R(x0 + 50 * k + 3, 108, 12 * k - 3, 32, C.white, { rx: 4, stroke: C.slate, dash: '5 4' }) + T(x0 + 62 * k + 10, 129, '€62m', { size: 13, weight: 700 });
  b += T(x0 + 50 * k + 36, 160, '€12m of “one-off” restructuring costs left out', { anchor: 'middle', size: 12, fill: C.muted });
  b += T(24, 190, 'Restructuring costs in the last five reports (example):', { size: 12.5, fill: C.muted });
  [1, 1, 0, 1, 1].forEach((v, i) => (b += R(24 + i * 30, 200, 20, 16, v ? C.slate : C.white, { rx: 3, stroke: C.slate, sw: 1.2 })));
  b += T(180, 213, '4 of 5 years', { size: 12.5, weight: 700 });
  b += R(24, 230, 712, 52, C.pale, { rx: 10 });
  b += T(40, 252, 'Costs that come back most years are part of the business.', { size: 13, weight: 700, fill: C.redText });
  b += T(40, 271, 'Read the reconciliation, and compare the unadjusted €50m.', { size: 12.5, fill: C.muted });
  write('I', 'adjusted-ebit.svg', doc(W, H, b, 'Alpenrad AG (made-up) reports EBIT of €50m but headlines an adjusted EBIT of €62m that excludes €12m of one-off restructuring costs; if such costs appeared in four of the last five years, they are part of the business and the honest comparison is the unadjusted €50m'));
}

// ---- I: DuPont and ROIC (lesson: profitability-and-returns) ----------------------------------------------
{
  const W = 760;
  const H = 286;
  const card = (x, head, value, sub) =>
    R(x, 56, 160, 86, C.white, { rx: 12, stroke: C.light }) + T(x + 80, 80, head, { anchor: 'middle', size: 12.5, weight: 700 }) +
    T(x + 80, 108, value, { anchor: 'middle', size: 18, weight: 700 }) + T(x + 80, 130, sub, { anchor: 'middle', size: 11, fill: C.muted });
  let b = T(40, 36, 'Alpenrad AG (made-up): what is behind a 15% return on equity', { size: 16, weight: 700 });
  b += card(24, 'Net margin', '6%', '€30m ÷ €500m sales');
  b += card(208, 'Asset turnover', '1.0', '€500m ÷ €500m assets');
  b += card(392, 'Leverage', '2.5', '€500m ÷ €200m equity');
  b += card(576, 'Return on equity', '15%', '€30m ÷ €200m');
  b += T(196, 106, '×', { anchor: 'middle', size: 18, weight: 700, fill: C.slate }) + T(380, 106, '×', { anchor: 'middle', size: 18, weight: 700, fill: C.slate }) + T(564, 106, '=', { anchor: 'middle', size: 18, weight: 700, fill: C.slate });
  const x0 = 250;
  const k = 30; // px per percentage point
  b += T(24, 184, 'Return on invested capital', { size: 13, weight: 700, fill: C.redText }) + R(x0, 166, 11.7 * k, 26, C.red, { rx: 4 }) + T(x0 + 11.7 * k + 8, 184, '11.7%', { size: 13, weight: 700, fill: C.redText });
  b += T(24, 220, 'What the capital costs (example)', { size: 13, weight: 700 }) + R(x0, 202, 9 * k, 26, C.light, { rx: 4 }) + T(x0 + 9 * k + 8, 220, '9%', { size: 13, weight: 700 });
  b += T(24, 254, 'ROIC = €37.5m after-tax operating profit ÷ €320m (debt + equity − cash).', { size: 12.5, fill: C.muted });
  b += T(24, 274, 'Value is created only when ROIC is above what the capital costs; debt alone can lift ROE.', { size: 12.5, fill: C.muted });
  write('I', 'dupont-roic.svg', doc(W, H, b, 'Alpenrad AG (made-up): a return on equity of 15% = net margin 6% × asset turnover 1.0 × leverage 2.5; return on invested capital = €37.5m ÷ €320m ≈ 11.7%, above an assumed 9% cost of capital, so value is being created'));
}

// ---- H: deemed distributed income of an ETF (lesson: etf-taxes-austria) -----------------------------------
{
  const W = 760;
  const H = 252;
  const defs = arrowDef('dd', C.slate);
  const card = (x, head, value, l1, l2, red) =>
    R(x, 56, 162, 120, C.white, { rx: 12, stroke: red ? C.red : C.light, sw: red ? 2 : 1.5 }) + T(x + 14, 80, head, { size: 12.5, weight: 700 }) +
    T(x + 14, 112, value, { size: 20, weight: 700, fill: red ? C.redText : C.text }) + T(x + 14, 138, l1, { size: 11.5, fill: C.muted }) + T(x + 14, 155, l2, { size: 11.5, fill: C.muted });
  let b = T(40, 36, 'An accumulating ETF in Austria: taxed along the way, not twice', { size: 16, weight: 700 });
  b += card(24, 'You buy', '€10,000', 'accumulating', 'ETF units');
  b += card(212, 'Deemed income', '€200', 'taxed now: €55 (27.5%)', 'no cash paid out');
  b += card(400, 'New tax cost', '€10,200', '€10,000 + €200', 'already taxed');
  b += card(588, 'You sell for €12,000', '€1,800', 'taxable gain,', 'not €2,000', true);
  for (const x of [190, 378, 566]) b += L(x, 116, x + 18, 116, { stroke: C.slate, w: 2, arrow: 'dd' });
  b += R(24, 192, 712, 46, C.pale, { rx: 10 });
  b += T(40, 213, 'Deemed income that has been taxed raises your acquisition cost (§ 186 Abs. 3 InvFG).', { size: 12.5, fill: C.muted });
  b += T(40, 230, 'Austrian banks use the OeKB data to calculate the KESt; abroad, you generally declare it yourself.', { size: 12.5, fill: C.muted });
  write('H', 'deemed-income-etf.svg', doc(W, H, b, 'You buy accumulating ETF units for €10,000; €200 of deemed distributed income is taxed at 27.5% (€55) although no cash is paid, and your acquisition cost rises to €10,200, so selling later for €12,000 gives a taxable gain of €1,800, not €2,000', defs));
}

// ---- C: GICS levels and sectors (lesson: sectors-and-gics) -----------------------------------------------
{
  const W = 760;
  const H = 360;
  const x0 = 190;
  const k = 2.2; // px per category
  const levels = [['Sectors', 11, true], ['Industry groups', 25], ['Industries', 74], ['Sub-industries', 163]];
  const sectors = ['Energy', 'Materials', 'Industrials', 'Consumer Discretionary', 'Consumer Staples', 'Health Care', 'Financials', 'Information Technology', 'Communication Services', 'Utilities', 'Real Estate'];
  let b = T(40, 36, 'GICS: four levels, with 11 sectors at the top', { size: 16, weight: 700 });
  levels.forEach(([name, n, red], i) => {
    const y = 56 + i * 30;
    b += T(24, y + 17, name, { size: 13, weight: 700, fill: red ? C.redText : C.text });
    b += R(x0, y, n * k, 22, red ? C.red : C.teal, { rx: 3 }) + T(x0 + n * k + 8, y + 16, String(n), { size: 13, weight: 700, fill: red ? C.redText : C.text });
  });
  sectors.forEach((s, i) => {
    const x = 24 + (i % 3) * 244;
    const y = 184 + Math.floor(i / 3) * 36;
    b += R(x, y, 232, 28, C.pale, { rx: 14, stroke: C.light }) + T(x + 116, y + 19, s, { anchor: 'middle', size: 11.5, weight: 700, fill: C.navy });
  });
  b += T(24, 346, 'Counts as of the lesson’s last review; GICS is revised from time to time.', { size: 11.5, fill: C.muted });
  write('C', 'gics-levels.svg', doc(W, H, b, 'GICS has four levels: 11 sectors, 25 industry groups, 74 industries and 163 sub-industries; the 11 sectors are Energy, Materials, Industrials, Consumer Discretionary, Consumer Staples, Health Care, Financials, Information Technology, Communication Services, Utilities and Real Estate'));
}

// ---- H: how many companies an index holds (lesson: major-indexes) ---------------------------------------
{
  const W = 760;
  const H = 336;
  const x0 = 200;
  const k = 0.105; // px per company
  const rows = [['ATX (Austria)', 20, 'about 20'], ['Dow Jones (USA)', 30, '30'], ['DAX (Germany)', 40, '40'], ['Nikkei 225 (Japan)', 225, '225'], ['S&P 500 (USA)', 500, '500'], ['MSCI World', 1249, '1,249'], ['FTSE All-World', 4200, 'about 4,200', true]];
  let b = T(40, 36, 'How many companies are in an index?', { size: 16, weight: 700 });
  rows.forEach(([name, n, label, red], i) => {
    const y = 56 + i * 34;
    b += T(24, y + 17, name, { size: 13, weight: 700, fill: red ? C.redText : C.text });
    b += R(x0, y, Math.max(3, n * k), 24, red ? C.red : C.teal, { rx: 3 }) + T(x0 + Math.max(3, n * k) + 8, y + 17, label, { size: 13, weight: 700, fill: red ? C.redText : C.text });
  });
  b += R(24, 302, 712, 26, C.pale, { rx: 8 });
  b += T(40, 320, 'MSCI World: developed markets only (30 September 2026). FTSE All-World: developed and emerging.', { size: 12, fill: C.muted });
  write('H', 'index-member-counts.svg', doc(W, H, b, 'Number of companies in major indexes: the ATX about 20, the Dow Jones 30, the DAX 40, the Nikkei 225, the S&P 500 500, the MSCI World 1,249 (30 September 2026) and the FTSE All-World about 4,200'));
}

// ---- L: the ECB deposit rate since 2014 (lesson: central-banks) -------------------------------------------
{
  const W = 760;
  const H = 300;
  const x = (m) => 70 + m * (640 / 144); // months since January 2014
  const y = (r) => 196 - r * 28;
  const dot = (cx, cy, fill) => `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="5" fill="${fill}"/>`;
  let b = T(40, 36, 'The ECB’s deposit rate since 2014: key dates', { size: 16, weight: 700 });
  b += L(70, y(0), 710, y(0), { stroke: C.slate, w: 1, dash: '4 4' }) + T(64, y(0) + 4, '0%', { anchor: 'end', size: 11.5, fill: C.muted });
  b += T(64, y(4) + 4, '4%', { anchor: 'end', size: 11.5, fill: C.muted }) + T(64, y(2) + 4, '2%', { anchor: 'end', size: 11.5, fill: C.muted });
  b += P(`M${x(0)} ${y(0)} L${x(5)} ${y(0)} L${x(5)} ${y(-0.1)}`, { stroke: C.navy, w: 2.5 });
  b += P(`M${x(5)} ${y(-0.1)} L${x(68)} ${y(-0.5)}`, { stroke: C.navy, w: 2.5, dash: '5 4' });
  b += P(`M${x(68)} ${y(-0.5)} L${x(102)} ${y(-0.5)}`, { stroke: C.navy, w: 2.5 });
  b += P(`M${x(102)} ${y(-0.5)} L${x(116)} ${y(4)}`, { stroke: C.red, w: 3 });
  b += P(`M${x(116)} ${y(4)} L${x(125)} ${y(4)} L${x(137)} ${y(2)}`, { stroke: C.navy, w: 2.5 });
  b += dot(x(5), y(-0.1), C.navy) + T(x(5) + 6, y(-0.1) + 20, 'June 2014: −0.10%', { size: 12, weight: 700 });
  b += dot(x(68), y(-0.5), C.navy) + T(x(68), y(-0.5) + 20, 'Sep 2019: −0.50%', { anchor: 'middle', size: 12, weight: 700 });
  b += dot(x(116), y(4), C.red) + T(x(116) - 8, y(4) - 10, 'Sep 2023: 4.00%', { anchor: 'end', size: 12, weight: 700, fill: C.redText });
  b += T(x(109) - 10, y(1.8), 'ten increases', { anchor: 'end', size: 12, weight: 700, fill: C.redText });
  b += dot(x(137), y(2), C.navy) + T(x(137) - 8, y(2) + 22, 'June 2025', { anchor: 'end', size: 12, weight: 700 }) + T(x(137) - 8, y(2) + 38, '2.00%', { anchor: 'end', size: 12, weight: 700 });
  [2014, 2016, 2018, 2020, 2022, 2024].forEach((yr) => (b += L(x((yr - 2014) * 12), 236, x((yr - 2014) * 12), 242, { stroke: C.navy, w: 1.2 }) + T(x((yr - 2014) * 12), 256, String(yr), { anchor: 'middle', size: 12, fill: C.muted })));
  b += L(70, 236, 710, 236, { stroke: C.navy, w: 1.2 });
  b += T(24, 286, 'Key dates from the lesson joined by lines; the steps in between are not shown.', { size: 11.5, fill: C.muted });
  write('L', 'ecb-deposit-rate.svg', doc(W, H, b, 'ECB deposit facility rate: below zero for the first time in June 2014 (−0.10%), −0.50% from September 2019, then ten increases from July 2022 to 4.00% in September 2023, and cuts from June 2024 back to 2.00% in June 2025'));
}

// ---- B: GmbH and AG (lesson: from-idea-to-company) -------------------------------------------------------
{
  const W = 760;
  const H = 280;
  const k = 0.006; // px per euro
  let b = T(40, 36, 'Two common company forms in Austria', { size: 16, weight: 700 });
  b += T(24, 76, 'GmbH', { size: 15, weight: 700 }) + T(24, 96, 'limited company', { size: 12, fill: C.muted });
  b += R(170, 62, 10000 * k, 30, C.teal, { rx: 3 }) + T(170 + 10000 * k + 10, 82, 'minimum share capital €10,000', { size: 13, weight: 700 });
  b += T(170, 114, 'half paid in cash at founding, in principle; stakes not traded on an exchange', { size: 12, fill: C.muted });
  b += T(24, 156, 'AG', { size: 15, weight: 700, fill: C.redText }) + T(24, 176, 'stock corporation', { size: 12, fill: C.muted });
  b += R(170, 142, 70000 * k, 30, C.red, { rx: 3 }) + T(170 + 70000 * k + 10, 162, '€70,000', { size: 13, weight: 700, fill: C.redText });
  b += T(170, 194, 'capital divided into shares (Aktien): the form that can be listed', { size: 12, fill: C.muted });
  b += R(24, 214, 712, 50, C.pale, { rx: 10 });
  b += T(40, 235, 'In Austria a GmbH would first have to become an AG to list its shares.', { size: 12.5, fill: C.muted });
  b += T(40, 253, 'Minimum amounts change (the GmbH minimum fell to €10,000 in 2024): check the official source.', { size: 12, fill: C.muted });
  write('B', 'gmbh-vs-ag.svg', doc(W, H, b, 'In Austria a GmbH needs at least €10,000 of share capital and its stakes are not traded on an exchange; an AG needs at least €70,000, divided into shares, and is the form that can be listed'));
}

// ---- E: Easter 2027 in Vienna and New York (lesson: holidays-and-half-days) -------------------------------
{
  const W = 760;
  const H = 262;
  const days = [['Thu', 25, 'oo'], ['Fri', 26, 'cc', 'Good Friday'], ['Sat', 27, 'ww'], ['Sun', 28, 'ww'], ['Mon', 29, 'co', 'Easter Monday'], ['Tue', 30, 'oo']];
  const cell = (x, y, st, red) => {
    const fill = st === 'o' ? C.teal : st === 'c' ? C.slate : C.pale;
    const label = st === 'o' ? 'open' : st === 'c' ? 'closed' : 'weekend';
    return R(x, y, 88, 36, fill, { rx: 6, stroke: red ? C.red : undefined, sw: 3 }) + T(x + 44, y + 23, label, { anchor: 'middle', size: 12.5, weight: 700, fill: st === 'w' ? C.muted : C.white });
  };
  let b = T(40, 36, 'Easter 2027: the Vienna Stock Exchange and the NYSE', { size: 16, weight: 700 });
  b += T(24, 130, 'Vienna', { size: 13.5, weight: 700 }) + T(24, 176, 'New York', { size: 13.5, weight: 700 });
  days.forEach(([d, n, st, name], i) => {
    const x = 150 + i * 96;
    b += T(x + 44, 66, `${d} ${n} March`, { anchor: 'middle', size: 12, weight: 700 }) + (name ? T(x + 44, 84, name, { anchor: 'middle', size: 11, fill: C.muted }) : '');
    b += cell(x, 106, st[0], i === 4) + cell(x, 152, st[1], i === 4);
  });
  b += T(150 + 4 * 96 + 44, 210, 'only Vienna closed', { anchor: 'middle', size: 12, weight: 700, fill: C.redText });
  b += R(24, 222, 712, 28, C.pale, { rx: 8 });
  b += T(40, 241, 'Vienna 2027 also closes on 1 January, 26 October, 24 and 31 December.', { size: 12, fill: C.muted });
  write('E', 'easter-2027.svg', doc(W, H, b, 'Easter 2027: on Good Friday, 26 March, both the Vienna Stock Exchange and the NYSE are closed; on Easter Monday, 29 March, Vienna is closed but New York is open'));
}

// ---- U: three routes into property (lesson: property) -----------------------------------------------------
{
  const W = 760;
  const H = 262;
  const card = (x, head, sub, l1, l2, red) =>
    R(x, 56, 228, 132, C.white, { rx: 12, stroke: red ? C.red : C.light, sw: red ? 2 : 1.5 }) + T(x + 16, 82, head, { size: 13.5, weight: 700 }) + T(x + 16, 100, sub, { size: 12, fill: C.muted }) +
    T(x + 16, 134, 'Getting out:', { size: 12, weight: 700, fill: red ? C.redText : C.slate }) + T(x + 16, 154, l1, { size: 12.5, fill: red ? C.redText : C.text, weight: red ? 700 : 500 }) + T(x + 16, 172, l2, { size: 12.5, fill: red ? C.redText : C.text, weight: red ? 700 : 500 });
  let b = T(40, 36, 'Three routes into property, and how you get out again', { size: 16, weight: 700 });
  b += card(24, 'A flat of your own', 'owned directly', 'months to sell,', 'high costs');
  b += card(266, 'Open-ended property fund', 'Austria (ImmoInvFG)', 'held at least 12 months,', 'then 12 months’ notice', true);
  b += card(508, 'Listed REIT', 'or property company', 'sell on any trading day,', 'at a price that moves daily');
  b += R(24, 204, 712, 44, C.pale, { rx: 10 });
  b += T(40, 224, 'US real estate 1928–2025: 4.2% a year, worst year −12.0% in 2008 (broad price series, no debt).', { size: 12, fill: C.muted });
  b += T(40, 240, 'Borrowing to buy a flat magnifies both gains and losses on your own money.', { size: 12, fill: C.muted });
  write('U', 'property-routes.svg', doc(W, H, b, 'Three routes into property and how you get out: a flat takes months to sell and costs a lot; an Austrian open-ended property fund requires units to be held for at least 12 months and a 12-month notice period; a listed REIT can be sold on any trading day'));
}

// ---- U: a 60% fall needs a 150% rise (lesson: crypto-assets) ------------------------------------------------
{
  const W = 760;
  const H = 270;
  const base = 206;
  const k = 0.13; // px per euro
  let b = T(40, 36, 'After a 60% fall, the way back is 150% (made-up numbers)', { size: 16, weight: 700 });
  b += L(40, base - 1000 * k, 470, base - 1000 * k, { stroke: C.slate, w: 1.2, dash: '4 4' });
  b += L(40, base, 470, base, { stroke: C.navy, w: 1.2 });
  b += R(90, base - 1000 * k, 110, 1000 * k, C.teal, { rx: 4 }) + T(145, base - 1000 * k + 24, '€1,000', { anchor: 'middle', size: 14, weight: 700, fill: C.white });
  b += R(310, base - 400 * k, 110, 400 * k, C.slate, { rx: 4 }) + T(365, base - 400 * k + 24, '€400', { anchor: 'middle', size: 14, weight: 700, fill: C.white });
  b += T(145, 226, 'You buy', { anchor: 'middle', size: 12.5, weight: 700 }) + T(365, 226, 'The price falls 60%', { anchor: 'middle', size: 12.5, weight: 700 });
  b += R(500, 66, 236, 128, C.white, { rx: 12, stroke: C.red, sw: 2 });
  b += T(618, 94, 'Back to €1,000', { anchor: 'middle', size: 13, weight: 700 });
  b += T(618, 126, '+150% needed', { anchor: 'middle', size: 20, weight: 700, fill: C.redText });
  b += T(618, 152, '€400 × 2.5 = €1,000,', { anchor: 'middle', size: 12, fill: C.muted }) + T(618, 170, 'not +60%', { anchor: 'middle', size: 12, fill: C.muted });
  b += T(24, 256, 'EU supervisors (EBA, ESMA, EIOPA, 2022): many crypto-assets are highly risky and speculative.', { size: 11.5, fill: C.muted });
  write('U', 'crypto-fall-recovery.svg', doc(W, H, b, '€1,000 of a crypto-asset that falls 60% is worth €400; to get back to €1,000 the price has to rise 150%, not 60% (made-up numbers)'));
}

// ---- A: five shareholder rights (lesson: shareholder-rights) ----------------------------------------------
{
  const W = 760;
  const H = 290;
  const rows = [
    ['1. Vote', 'one vote per share: 100 of 10 million shares means 100 of 10 million votes', true],
    ['2. Dividends', 'a share of the profit when one is declared: 200 × €1.50 = €300'],
    ['3. Information', 'annual and half-yearly reports, and price-relevant news without delay'],
    ['4. What is left', 'after everyone else is paid; in a bankruptcy, shareholders come last'],
    ['5. Limited liability', 'you can lose what you paid for your shares, but not more'],
  ];
  let b = T(40, 36, 'What owning a share gives you: five rights', { size: 16, weight: 700 });
  rows.forEach(([head, text, red], i) => {
    const y = 56 + i * 42;
    b += R(24, y, 712, 34, red ? C.white : C.pale, { rx: 8, stroke: red ? C.red : undefined, sw: 2 });
    b += T(40, y + 22, head, { size: 13, weight: 700, fill: red ? C.redText : C.text }) + T(230, y + 22, text, { size: 12.5, fill: C.muted });
  });
  b += T(24, 280, 'A small shareholder has a small vote; the real power is to vote, ask questions, or sell.', { size: 12, fill: C.muted });
  write('A', 'shareholder-rights.svg', doc(W, H, b, 'Five rights of a shareholder: to vote (one vote per share), to dividends when declared (200 shares × €1.50 = €300), to information, to what is left after everyone else is paid, and limited liability: you cannot lose more than you paid'));
}

// ---- P: the checklist against an offer (lesson: risk-checklist) ------------------------------------------
{
  const W = 760;
  const H = 300;
  const qs = [
    ['Do I understand', 'how it works?', 1], ['Is the seller', 'authorised?', 1], ['Worst realistic', 'loss?', 1], ['Risk indicator', '1 to 7?'],
    ['Is there', 'leverage?'], ['Who else', 'must pay me?'], ['Can I sell it', 'quickly?'], ['Which', 'currency?'],
    ['What does it', 'cost in total?'], ['How big is', 'the position?', 1], ['When do I need', 'the money?'], ['Why buy', 'it now?', 1],
  ];
  let b = T(40, 36, 'Twelve questions against one offer: “8% a month, guaranteed”', { size: 16, weight: 700 });
  qs.forEach(([q1, q2, no], i) => {
    const x = 24 + (i % 6) * 120;
    const y = 58 + Math.floor(i / 6) * 74;
    b += R(x, y, 112, 64, no ? C.slate : C.white, { rx: 10, stroke: no ? undefined : C.light });
    b += T(x + 10, y + 20, `${i + 1}.`, { size: 12, weight: 700, fill: no ? C.white : C.slate });
    b += T(x + 10, y + 38, q1, { size: 11, fill: no ? C.white : C.muted }) + T(x + 10, y + 53, q2, { size: 11, fill: no ? C.white : C.muted });
    if (no) b += T(x + 102, y + 20, 'no', { anchor: 'end', size: 12, weight: 700, fill: C.white });
  });
  b += R(24, 212, 712, 72, C.pale, { rx: 10 });
  b += T(40, 236, 'One clear “no” is enough to stop. Here there are five.', { size: 13.5, weight: 700, fill: C.redText });
  b += T(40, 256, '8% a month would be more than 150% a year (1.08¹² ≈ 2.5): a classic fraud signal.', { size: 12.5, fill: C.muted });
  b += T(40, 274, 'Example offer: “Pay in €2,000 and earn 8% a month with our AI trading bot.”', { size: 12, fill: C.muted });
  write('P', 'checklist-scam-offer.svg', doc(W, H, b, 'The offer “Pay in €2,000 and earn 8% a month, guaranteed” against the 12-question checklist: five questions get a clear no (do I understand it, is the seller authorised, the worst loss, position size and why now), and one no is enough to stop'));
}

// ---- A: four kinds of investment (lesson: stocks-bonds-cash-property) -----------------------------------
{
  const W = 760;
  const H = 318;
  const cards = [
    ['Stocks', 'part of a company', 'dividends (not guaranteed)', 'large ups and downs', 'usually easy to sell'],
    ['Bonds', 'a loan to a company or government', 'interest', 'usually smaller swings', 'usually easy to sell'],
    ['Cash and deposits', 'money in an account', 'interest, often low', 'very small swings', 'very easy to get at'],
    ['Property', 'a building or land', 'rent', 'slower price changes, can fall', 'slow and expensive to sell'],
  ];
  let b = T(40, 36, 'Four kinds of investment at a glance', { size: 16, weight: 700 });
  cards.forEach(([head, a, c, d, e], i) => {
    const x = 24 + (i % 2) * 364;
    const y = 54 + Math.floor(i / 2) * 120;
    b += R(x, y, 348, 110, C.white, { rx: 12, stroke: C.light });
    b += T(x + 16, y + 26, head, { size: 14, weight: 700 });
    [['you own', a], ['income', c], ['ups and downs', d], ['selling', e]].forEach(([lab, val], j) => {
      b += T(x + 16, y + 48 + j * 17, lab, { size: 11.5, fill: C.muted }) + T(x + 120, y + 48 + j * 17, val, { size: 12, weight: 600 });
    });
  });
  b += T(24, 308, 'Cash at 1% while prices rise 3%: the balance grows, but what it buys shrinks.', { size: 12, fill: C.muted });
  write('A', 'four-assets.svg', doc(W, H, b, 'Four kinds of investment at a glance: stocks (part of a company, dividends not guaranteed, large ups and downs, usually easy to sell), bonds (a loan, interest, usually smaller swings), cash (money in an account, low interest, very small swings) and property (a building or land, rent, slow and expensive to sell)'));
}

// ---- V: three kinds of corporate action (lesson: what-are-corporate-actions) ----------------------------
{
  const W = 760;
  const H = 262;
  const card = (x, head, ex1, ex2, role1, role2, red) =>
    R(x, 56, 228, 140, C.white, { rx: 12, stroke: red ? C.red : C.light, sw: red ? 2 : 1.5 }) + T(x + 16, 82, head, { size: 14, weight: 700, fill: red ? C.redText : C.text }) +
    T(x + 16, 104, ex1, { size: 12, fill: C.muted }) + T(x + 16, 121, ex2, { size: 12, fill: C.muted }) +
    T(x + 16, 152, 'Your role:', { size: 12, weight: 700, fill: C.slate }) + T(x + 16, 170, role1, { size: 12.5, weight: 600 }) + T(x + 16, 187, role2, { size: 12.5, weight: 600 });
  let b = T(40, 36, 'Three kinds of corporate action', { size: 16, weight: 700 });
  b += card(24, 'Automatic', 'dividend, split, reverse split,', 'bonus shares', 'nothing to do; check', 'your account');
  b += card(266, 'With a choice', 'rights issue: subscribe, sell', 'the rights, or let them lapse', 'decide by the deadline,', 'or a default applies', true);
  b += card(508, 'Voluntary', 'takeover offer, the company', 'buying back its own shares', 'accept, or keep', 'your shares');
  b += R(24, 210, 712, 38, C.pale, { rx: 8 });
  b += T(40, 234, 'Subscription rights: at least two weeks to decide (§ 153 AktG); if you do nothing, they can expire.', { size: 12, fill: C.muted });
  write('V', 'corporate-action-kinds.svg', doc(W, H, b, 'Three kinds of corporate action: automatic ones such as dividends and splits (nothing to do), ones with a choice such as a rights issue (decide by a deadline, or a default applies) and voluntary ones such as a takeover offer (accept or keep your shares)'));
}

// ---- M: an investment plan on one page (lesson: investment-plan) -----------------------------------------
{
  const W = 760;
  const H = 278;
  const parts = [
    ['Goals', 'amount and date'], ['Safety first', 'emergency fund first'], ['Risk tolerance', 'the fall I can sit out'], ['Target mix', 'shares / bonds / cash'],
    ['How I invest', 'products and costs'], ['Rebalancing rule', 'when I bring it back'], ['In a crash', 'keep going, do not sell'], ['Review', 'once a year'],
  ];
  let b = T(40, 36, 'An investment plan on one page: eight parts', { size: 16, weight: 700 });
  parts.forEach(([head, sub], i) => {
    const x = 24 + (i % 4) * 180;
    const y = 56 + Math.floor(i / 4) * 82;
    const red = i === 6;
    b += R(x, y, 172, 72, C.white, { rx: 12, stroke: red ? C.red : C.light, sw: red ? 2 : 1.5 });
    b += T(x + 14, y + 24, `${i + 1}. ${head}`, { size: 13, weight: 700, fill: red ? C.redText : C.text }) + T(x + 14, y + 48, sub, { size: 11.5, fill: C.muted });
  });
  b += R(24, 228, 712, 36, C.pale, { rx: 8 });
  b += T(40, 251, 'Written down before a crash, part 7 is what keeps you from deciding in a panic.', { size: 12.5, fill: C.muted });
  write('M', 'plan-on-one-page.svg', doc(W, H, b, 'An investment plan on one page in eight parts: goals, safety first, risk tolerance, target mix, how I invest, a rebalancing rule, what I do in a crash and when I review the plan'));
}

// ---- B: the chain of accounts behind a share (lesson: how-a-share-exists) ---------------------------------
{
  const W = 760;
  const H = 268;
  const defs = arrowDef('ch', C.slate);
  const boxes = [
    ['You', 'buy 50 shares', ''],
    ['Your broker', 'your Depot shows', '50 shares'],
    ['Custodian bank', 'if your broker', 'uses one'],
    ['OeKB CSD', 'central securities', 'depository', true],
    ['The company', 'issued the shares', 'ISIN from the OeKB'],
  ];
  let b = T(40, 36, 'Who holds your shares: the chain of accounts', { size: 16, weight: 700 });
  boxes.forEach(([h, a, c, red], i) => {
    const x = 24 + i * 146;
    b += R(x, 56, 128, 84, C.white, { rx: 12, stroke: red ? C.red : C.light, sw: red ? 2 : 1.5 });
    b += T(x + 64, 82, h, { anchor: 'middle', size: 13, weight: 700, fill: red ? C.redText : C.text });
    b += T(x + 64, 104, a, { anchor: 'middle', size: 11.5, fill: C.muted }) + T(x + 64, 121, c, { anchor: 'middle', size: 11.5, fill: C.muted });
    if (i < 4) b += L(x + 130, 98, x + 144, 98, { stroke: C.slate, w: 2, arrow: 'ch' });
  });
  b += T(24 + 3 * 146 + 64, 164, 'the custodian’s account', { anchor: 'middle', size: 12, weight: 700, fill: C.redText }) + T(24 + 3 * 146 + 64, 181, 'rises by 50 shares', { anchor: 'middle', size: 12, weight: 700, fill: C.redText });
  b += T(24 + 146 + 64, 164, 'your statement:', { anchor: 'middle', size: 12, fill: C.muted }) + T(24 + 146 + 64, 181, '+50 shares', { anchor: 'middle', size: 12, weight: 700 });
  b += R(24, 204, 712, 48, C.pale, { rx: 10 });
  b += T(40, 225, 'Each link records what it holds for the next one. The CSD sees the custodian’s total for all its clients.', { size: 12, fill: C.muted });
  b += T(40, 242, 'Nothing is printed and nothing is posted: ownership changes by account entries.', { size: 12, fill: C.muted });
  write('B', 'share-account-chain.svg', doc(W, H, b, 'The chain behind a share: you, your broker (your Depot shows 50 shares), the broker’s custodian bank if it uses one, the central securities depository (OeKB CSD in Austria) and the issuing company; after settlement the custodian’s account at the CSD rises by 50 shares, and nothing is printed', defs));
}

// ---- E: Nasdaq's 23-hour day (lesson: overnight-trading) -----------------------------------------------
{
  const W = 760;
  const H = 300;
  const x = (h) => 120 + h * 25; // hours after 20:00 New York time
  const segs = [
    [0, 1, 'pause', C.pale, C.muted],
    [1, 8, 'night session (new)', C.red, C.white],
    [8, 13.5, 'early session', C.light, C.navy],
    [13.5, 20, 'regular session', C.teal, C.white],
    [20, 24, 'late session', C.light, C.navy],
  ];
  let b = T(40, 36, 'Nasdaq’s 23/5 trading day, since 6 December 2026', { size: 16, weight: 700 });
  for (const [a, z, name, fill, tc] of segs) {
    b += R(x(a), 72, x(z) - x(a) - 2, 44, fill, { rx: 4, stroke: fill === C.pale ? C.light : undefined });
    if (z - a > 1.5) b += T((x(a) + x(z)) / 2, 99, name, { anchor: 'middle', size: 12, weight: 700, fill: tc });
  }
  b += T(x(0.5), 64, 'pause', { anchor: 'middle', size: 11, fill: C.muted });
  const ticks = [[0, '20:00', '2:00'], [4, '0:00', '6:00'], [8, '4:00', '10:00'], [13.5, '9:30', '15:30'], [20, '16:00', '22:00'], [24, '20:00', '2:00']];
  b += T(24, 142, 'New York', { size: 12, weight: 700 }) + T(24, 164, 'Vienna', { size: 12, weight: 700 });
  for (const [h, ny, vie] of ticks) b += L(x(h), 118, x(h), 126, { stroke: C.navy, w: 1.2 }) + T(x(h), 142, ny, { anchor: 'middle', size: 12, fill: C.text }) + T(x(h), 164, vie, { anchor: 'middle', size: 12, fill: C.muted });
  b += T(736, 186, 'Vienna is usually six hours ahead of New York.', { anchor: 'end', size: 11.5, fill: C.muted });
  b += R(24, 202, 712, 84, C.pale, { rx: 10 });
  b += T(40, 225, 'Night markets are thin: at 3:00 New York time (9:00 in Vienna) a spread of 1% instead of 0.05%', { size: 12.5, fill: C.muted });
  b += T(40, 244, 'means about $50 instead of $2.50 to buy and sell straight back $5,000 of shares.', { size: 12.5, fill: C.muted });
  b += T(40, 270, 'Trading runs from Sunday 21:00 to Friday 20:00 New York time, with a one-hour pause each day.', { size: 12.5, weight: 700, fill: C.redText });
  write('E', 'nasdaq-23-5-day.svg', doc(W, H, b, 'Nasdaq’s 23/5 day in New York time: night session 21:00–4:00 (new since 6 December 2026), early session 4:00–9:30, regular session 9:30–16:00, late session 16:00–20:00 and a one-hour pause 20:00–21:00; Vienna is usually six hours ahead'));
}

// ---- N: a knock-out certificate (lesson: warrants-and-leverage-certificates) -----------------------------
{
  const W = 760;
  const H = 270;
  const cols = [['Today', '€100', 'about €10'], ['Share +5%', '€105', 'about €15 (+50%)', 'red'], ['Share falls to €90', '€90', 'barrier hit: it ends', 'ko']];
  let b = T(40, 36, 'A long knock-out certificate on a €100 share, barrier €90 (made-up)', { size: 16, weight: 700 });
  b += T(24, 112, 'Share', { size: 13.5, weight: 700 }) + T(24, 166, 'Certificate', { size: 13.5, weight: 700 }) + T(24, 184, 'barrier €90', { size: 12, fill: C.muted });
  cols.forEach(([head, share, cert, kind], i) => {
    const x = 170 + i * 192;
    b += T(x + 90, 70, head, { anchor: 'middle', size: 13, weight: 700 });
    b += R(x, 86, 180, 40, C.pale, { rx: 8 }) + T(x + 90, 111, share, { anchor: 'middle', size: 15, weight: 700 });
    const fill = kind === 'red' ? C.white : kind === 'ko' ? C.slate : C.white;
    b += R(x, 140, 180, 52, fill, { rx: 8, stroke: kind === 'red' ? C.red : kind === 'ko' ? undefined : C.light, sw: kind === 'red' ? 2 : 1.5 });
    b += T(x + 90, 171, cert, { anchor: 'middle', size: 14, weight: 700, fill: kind === 'red' ? C.redText : kind === 'ko' ? C.white : C.text });
  });
  b += R(24, 208, 712, 48, C.pale, { rx: 10 });
  b += T(40, 229, 'A 5% move in the share is a 50% move in the certificate. At the barrier it ends, even if the share', { size: 12.5, fill: C.muted });
  b += T(40, 247, 'recovers the next day: you get nothing or a small residual value, depending on its terms (see the KID).', { size: 12.5, fill: C.muted });
  write('N', 'knock-out-certificate.svg', doc(W, H, b, 'A made-up long knock-out certificate on a €100 share with a barrier at €90 costs about €10; if the share rises 5% to €105 it is worth about €15 (+50%); if the share falls to €90 the barrier is hit and the certificate ends, with nothing or a small residual value'));
}

// ---- D: tick sizes (lesson: tick-sizes-lots-and-fees) ----------------------------------------------------
{
  const W = 760;
  const H = 300;
  const ladder = (x, head, sub, prices, red) => {
    let s = T(x, 70, head, { size: 13.5, weight: 700 }) + T(x, 90, sub, { size: 12.5, weight: 700, fill: red ? C.redText : C.muted });
    prices.forEach((p, i) => (s += R(x, 104 + i * 30, 140, 24, i === prices.length - 1 ? C.teal : C.pale, { rx: 4, stroke: C.light }) + T(x + 70, 121 + i * 30, eur(p, 2), { anchor: 'middle', size: 12.5, weight: 700, fill: i === prices.length - 1 ? C.white : C.navy })));
    return s;
  };
  let b = T(40, 36, 'Two shares at about €25: how far apart can prices be?', { size: 16, weight: 700 });
  b += ladder(40, 'Very liquid blue chip', 'tick: €0.01', [25.04, 25.03, 25.02, 25.01, 25]);
  b += ladder(400, 'Rarely traded small company', 'tick: €0.05', [25.2, 25.15, 25.1, 25.05, 25], true);
  b += T(220, 180, 'prices in', { size: 12, fill: C.muted }) + T(220, 196, 'one-cent steps', { size: 12, fill: C.muted });
  b += T(580, 180, 'no price between', { size: 12, fill: C.muted }) + T(580, 196, '€25.00 and €25.05', { size: 12, fill: C.muted });
  b += R(24, 262, 712, 26, C.pale, { rx: 8 });
  b += T(40, 280, 'Since 2018, EU rules (MiFID II) set the minimum tick by a share’s price and liquidity.', { size: 12, fill: C.muted });
  write('D', 'tick-ladders.svg', doc(W, H, b, 'Two shares at about €25: a very liquid blue chip might trade in steps of €0.01 (€25.00, €25.01, €25.02…), a rarely traded small company in steps of €0.05 (€25.00, €25.05, €25.10…); under MiFID II the tick depends on price and liquidity'));
}

// ---- E: expiry days and index reviews (lesson: triple-witching-and-rebalancing) --------------------------
{
  const W = 760;
  const H = 262;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  let b = T(40, 36, 'A year of expiry days and ATX reviews', { size: 16, weight: 700 });
  months.forEach((m, i) => {
    const x = 24 + i * 60;
    const q = i % 3 === 2;
    const atx = i === 2 || i === 8;
    b += R(x, 56, 54, 70, q ? C.teal : C.pale, { rx: 8, stroke: atx ? C.red : C.light, sw: atx ? 3 : 1.2 });
    b += T(x + 27, 82, m, { anchor: 'middle', size: 12.5, weight: 700, fill: q ? C.white : C.muted });
    if (q) b += T(x + 27, 104, '3rd Fri', { anchor: 'middle', size: 11, weight: 700, fill: C.white });
    if (atx) b += T(x + 27, 144, 'ATX', { anchor: 'middle', size: 11.5, weight: 700, fill: C.redText });
  });
  b += R(24, 164, 14, 14, C.teal, { rx: 3 }) + T(46, 176, 'third Friday: final settlement of EURO STOXX 50 index futures at Eurex', { size: 12, fill: C.muted });
  b += R(24, 186, 14, 14, C.white, { rx: 3, stroke: C.red, sw: 2 }) + T(46, 198, 'ATX index committee decides on the index composition (March, September)', { size: 12, fill: C.muted });
  b += R(24, 214, 712, 34, C.pale, { rx: 8 });
  b += T(40, 236, 'Index funds buy an added share in the closing auction, so volume at the close can be many times normal.', { size: 12, fill: C.muted });
  write('E', 'expiry-calendar.svg', doc(W, H, b, 'Each year the third Fridays of March, June, September and December are final settlement days for EURO STOXX 50 index futures at Eurex; the ATX index committee decides on changes to the index composition in March and September'));
}

// ---- L: how monetary policy travels (lesson: monetary-policy-transmission) -------------------------------
{
  const W = 760;
  const H = 300;
  const defs = arrowDef('mp', C.slate);
  const steps = [
    ['Official rates change', 'the central bank decides'],
    ['Market and bank rates', 'follow'],
    ['Expectations shift', 'longer-term rates move'],
    ['Asset prices react', 'shares, bonds, the euro', true],
    ['Saving and investment', 'borrowing gets dearer'],
    ['Demand and prices', 'change in the end'],
  ];
  let b = T(40, 36, 'How a rate decision travels through the economy (ECB)', { size: 16, weight: 700 });
  steps.forEach(([h, s, red], i) => {
    const x = 24 + (i % 3) * 246;
    const y = i < 3 ? 56 : 160;
    b += R(x, y, 220, 70, C.white, { rx: 12, stroke: red ? C.red : C.light, sw: red ? 2 : 1.5 });
    b += T(x + 16, y + 28, `${i + 1}. ${h}`, { size: 13, weight: 700, fill: red ? C.redText : C.text }) + T(x + 16, y + 50, s, { size: 12, fill: C.muted });
    if (i % 3 < 2) b += L(x + 222, y + 35, x + 242, y + 35, { stroke: C.slate, w: 2, arrow: 'mp' });
  });
  b += P(`M${24 + 2 * 246 + 110} 128 L${24 + 2 * 246 + 110} 142 L134 142 L134 156`, { stroke: C.slate, w: 2, arrow: 'mp' });
  b += R(24, 244, 712, 44, C.pale, { rx: 10 });
  b += T(40, 263, 'Markets react in seconds, because prices reflect expectations; the economy follows', { size: 12.5, fill: C.muted });
  b += T(40, 280, 'with long, variable and uncertain lags.', { size: 12.5, fill: C.muted });
  write('L', 'transmission-chain.svg', doc(W, H, b, 'How monetary policy works, step by step: official rates change, market and bank rates follow, expectations shift, asset prices and the exchange rate adjust, saving and investment decisions change, and finally demand and prices change; markets react in seconds, the economy over long and variable lags', defs));
}

// ---- Q: crypto tax dates in Austria (lesson: funds-etfs-and-crypto) --------------------------------------
{
  const W = 760;
  const H = 270;
  const x = (m) => 60 + m * (640 / 72); // months since January 2020
  let b = T(40, 36, 'Crypto tax in Austria: the dates that matter', { size: 16, weight: 700 });
  b += R(60, 96, x(14) - 60, 34, C.pale, { rx: 4, stroke: C.light }) + T((60 + x(14)) / 2, 118, 'old holdings', { anchor: 'middle', size: 12, weight: 700, fill: C.navy });
  b += R(x(14) + 2, 96, 700 - x(14) - 2, 34, C.teal, { rx: 4 }) + T((x(14) + 700) / 2, 118, 'new holdings (Neuvermögen)', { anchor: 'middle', size: 12, weight: 700, fill: C.white });
  b += L(60, 146, 700, 146, { stroke: C.navy, w: 1.2 });
  ['2020', '2021', '2022', '2023', '2024', '2025'].forEach((yr, i) => (b += L(x(i * 12), 140, x(i * 12), 152, { stroke: C.navy, w: 1.2 }) + T(x(i * 12 + 6), 168, yr, { anchor: 'middle', size: 12, fill: C.muted })));
  b += L(x(14), 74, x(14), 146, { stroke: C.red, w: 2.5 }) + T(x(14) + 8, 86, 'acquired up to 28 Feb 2021', { size: 12, weight: 700, fill: C.redText });
  b += L(x(26), 146, x(26), 204, { stroke: C.slate, w: 1.5 }) + T(x(26) + 6, 188, '1 March 2022:', { size: 12, weight: 700 }) + T(x(26) + 6, 204, 'taxed at 27.5%', { size: 12, weight: 700 });
  b += L(x(48), 146, x(48), 204, { stroke: C.slate, w: 1.5 }) + T(x(48) + 6, 188, '2024: Austrian', { size: 12, weight: 700 }) + T(x(48) + 6, 204, 'providers withhold KESt', { size: 12, weight: 700 });
  b += R(24, 222, 712, 34, C.pale, { rx: 8 });
  b += T(40, 244, 'Crypto losses can be offset against other capital income only through the tax return, not by the bank.', { size: 12, fill: C.muted });
  write('Q', 'crypto-tax-timeline.svg', doc(W, H, b, 'Crypto tax in Austria: cryptocurrencies acquired up to 28 February 2021 are old holdings under the previous rules; since 1 March 2022 income from newer ones is capital income taxed at 27.5%, and from 2024 Austrian crypto service providers withhold KESt'));
}

// ---- C: what a warrant is worth (lesson: convertibles-warrants-rights-certificates) ----------------------
{
  const W = 760;
  const H = 246;
  const card = (x, head, value, l1, l2, kind) =>
    R(x, 56, 228, 124, kind === 'ko' ? C.slate : C.white, { rx: 12, stroke: kind === 'red' ? C.red : kind === 'ko' ? undefined : C.light, sw: kind === 'red' ? 2 : 1.5 }) +
    T(x + 16, 82, head, { size: 13, weight: 700, fill: kind === 'ko' ? C.white : C.text }) + T(x + 16, 116, value, { size: 18, weight: 700, fill: kind === 'red' ? C.redText : kind === 'ko' ? C.white : C.text }) +
    T(x + 16, 142, l1, { size: 12, fill: kind === 'ko' ? C.white : C.muted }) + T(x + 16, 160, l2, { size: 12, fill: kind === 'ko' ? C.white : C.muted });
  let b = T(40, 36, 'A warrant: the right to buy one share at €50 until the end of next year', { size: 16, weight: 700 });
  b += card(24, 'Now: the share is at €45', 'no gain from using it', 'buying at €50 would cost', 'more than the market price');
  b += card(266, 'The share rises to €60', 'about €10', 'the right to buy at €50', 'is worth the difference', 'red');
  b += card(508, 'Below €50 until expiry', 'worthless', 'nobody uses the right,', 'the warrant expires', 'ko');
  b += R(24, 194, 712, 38, C.pale, { rx: 8 });
  b += T(40, 218, 'Warrants are issued by the company or by banks; read the terms and the key information document.', { size: 12, fill: C.muted });
  write('C', 'warrant-value.svg', doc(W, H, b, 'A warrant gives the right to buy one share at €50 until the end of next year; with the share at €45 using it brings nothing, if the share rises to €60 the right is worth about €10, and if the share stays below €50 until expiry the warrant expires worthless'));
}

// ---- T: the FMA's warning signs (lesson: red-flags) -----------------------------------------------------
{
  const W = 760;
  const H = 286;
  const signs = [
    'Exceptionally high or seemingly risk-free returns are promised',
    'Time pressure: “only today”, “last places”',
    'Contact happens only through messenger services',
    'You are asked to install remote access software',
    'You are asked to share passwords or login codes',
  ];
  let b = T(40, 36, 'The FMA’s warning signs of investment fraud (2026)', { size: 16, weight: 700 });
  signs.forEach((s, i) => {
    const y = 54 + i * 40;
    b += R(24, y, 712, 32, C.pale, { rx: 8 }) + `<circle cx="44" cy="${y + 16}" r="11" fill="${C.slate}"/>` + T(44, y + 21, String(i + 1), { anchor: 'middle', size: 12, weight: 700, fill: C.white });
    b += T(66, y + 21, s, { size: 13, weight: 600 });
  });
  b += T(24, 266, 'Check any provider in the FMA company database and on its warning list before you pay anything.', { size: 12.5, weight: 700, fill: C.redText });
  write('T', 'fma-warning-signs.svg', doc(W, H, b, 'The FMA’s warning signs of investment fraud: exceptionally high or seemingly risk-free returns, time pressure, contact only through messenger services, requests to install remote access software, and requests to share passwords or login codes'));
}

// ---- R: four steps of a complaint (lesson: complaints-and-redress) --------------------------------------
{
  const W = 760;
  const H = 262;
  const defs = arrowDef('cp', C.slate);
  const steps = [
    ['1. The firm', 'write, with documents', 'and your solution', true],
    ['2. Bankenschlichtung', 'free conciliation for', 'Austrian banks'],
    ['3. The FMA', 'checks the rules;', 'no compensation'],
    ['4. Lawyer or court', 'for larger losses;', 'deadlines apply'],
  ];
  let b = T(40, 36, 'A complaint about a bank or broker, step by step', { size: 16, weight: 700 });
  steps.forEach(([h, a, c, red], i) => {
    const x = 24 + i * 182;
    b += R(x, 56, 164, 96, C.white, { rx: 12, stroke: red ? C.red : C.light, sw: red ? 2 : 1.5 });
    b += T(x + 14, 84, h, { size: 13, weight: 700, fill: red ? C.redText : C.text }) + T(x + 14, 110, a, { size: 12, fill: C.muted }) + T(x + 14, 128, c, { size: 12, fill: C.muted });
    if (i < 3) b += L(x + 166, 104, x + 178, 104, { stroke: C.slate, w: 2, arrow: 'cp' });
  });
  b += T(24 + 82, 174, 'always first', { anchor: 'middle', size: 12, weight: 700, fill: C.redText });
  b += R(24, 192, 712, 56, C.pale, { rx: 10 });
  b += T(40, 214, 'Keep copies and note dates. Genuine FMA emails end only in @fma.gv.at.', { size: 12.5, fill: C.muted });
  b += T(40, 233, 'Never pay “fees” to someone who promises to recover lost money.', { size: 12.5, fill: C.muted });
  write('R', 'complaint-steps.svg', doc(W, H, b, 'A complaint in four steps: first write to the bank or firm with your documents and proposed solution; then the free Bankenschlichtung for Austrian banks; the FMA, which checks the rules but does not award compensation; and a lawyer or the courts for larger losses, where deadlines apply', defs));
}

// ---- W: before you act on a tip (lesson: research-routine) ---------------------------------------------
{
  const W = 760;
  const H = 272;
  const steps = [
    ['Who is offering it?', 'FMA database and warning list'],
    ['What is it, exactly?', 'ISIN and product type'],
    ['News, opinion or advert?', 'who is talking, and why'],
    ['What does the original say?', 'the report, not the summary'],
    ['Does it fit your plan?', 'goals, time, risk'],
    ['Wait a day', 'urgency is a red flag', true],
  ];
  let b = T(40, 36, 'Heard about an opportunity? Six steps before you act', { size: 16, weight: 700 });
  steps.forEach(([h, s, red], i) => {
    const x = 24 + (i % 3) * 244;
    const y = 56 + Math.floor(i / 3) * 86;
    b += R(x, y, 232, 74, C.white, { rx: 12, stroke: red ? C.red : C.light, sw: red ? 2 : 1.5 });
    b += T(x + 16, y + 30, `${i + 1}. ${h}`, { size: 13, weight: 700, fill: red ? C.redText : C.text }) + T(x + 16, y + 52, s, { size: 12, fill: C.muted });
  });
  b += R(24, 232, 712, 28, C.pale, { rx: 8 });
  b += T(40, 251, 'If it comes through a chat group or from a stranger online, stop at step 1.', { size: 12, fill: C.muted });
  write('W', 'research-six-steps.svg', doc(W, H, b, 'Six steps before acting on an investment tip: who is offering it (FMA database and warning list), what exactly it is, whether it is news, opinion or advertising, what the original says, whether it fits your plan, and waiting a day'));
}

// ---- F: a fixed fee on small savings-plan amounts (lesson: savings-plans-and-lending) -------------------
{
  const W = 760;
  const H = 262;
  const x0 = 200;
  const k = 80; // px per percentage point
  const rows = [[25, 6], [50, 3], [100, 1.5], [500, 0.3]];
  let b = T(40, 36, 'A €1.50 fee per savings-plan purchase, as a share of what you invest', { size: 16, weight: 700 });
  rows.forEach(([amt, p], i) => {
    const y = 58 + i * 40;
    const red = i === 0;
    b += T(24, y + 20, `${eur(amt)} a month`, { size: 13, weight: 700, fill: red ? C.redText : C.text });
    b += R(x0, y, Math.max(3, p * k), 28, red ? C.red : C.teal, { rx: 3 }) + T(x0 + Math.max(3, p * k) + 8, y + 20, `${p.toLocaleString('en-GB', { maximumFractionDigits: 1 })}%`, { size: 13, weight: 700, fill: red ? C.redText : C.text });
  });
  b += R(24, 222, 712, 28, C.pale, { rx: 8 });
  b += T(40, 241, 'Before the ETF has moved at all. Compare savings-plan fees before you choose a broker.', { size: 12, fill: C.muted });
  write('F', 'savings-plan-fees.svg', doc(W, H, b, 'A €1.50 fee per savings-plan purchase is 6% of a €25 monthly amount, 3% of €50, 1.5% of €100 and 0.3% of €500'));
}

// ---- T: the FMA's two lists (lesson: scam-shield-check-a-firm) ------------------------------------------
{
  const W = 760;
  const H = 300;
  const cards = [
    ['Authorised firm', 'listed', 'not listed', ['Check which services', 'it is authorised for'], false],
    ['Warned-about provider', 'not listed', 'listed', ['Stop: do not do', 'business with it'], false],
    ['Unknown provider', 'not listed', 'not listed', ['Stop as well: not authorised,', 'just not warned about yet'], true],
  ];
  let b = T(40, 36, 'The FMA’s two lists answer different questions', { size: 16, weight: 700 });
  cards.forEach(([h, db, wl, res, red], i) => {
    const x = 24 + i * 242;
    const y = 56;
    b += R(x, y, 228, 196, C.white, { rx: 12, stroke: red ? C.red : C.light, sw: red ? 2 : 1.5 });
    b += T(x + 16, y + 28, h, { size: 14, weight: 700, fill: red ? C.redText : C.text });
    b += T(x + 16, y + 56, 'Company database', { size: 12, fill: C.muted }) + T(x + 16, y + 74, db, { size: 13, weight: 700 });
    b += T(x + 16, y + 100, 'Warning list', { size: 12, fill: C.muted }) + T(x + 16, y + 118, wl, { size: 13, weight: 700 });
    b += L(x + 16, y + 136, x + 212, y + 136, { stroke: C.grid, w: 1.5 });
    res.forEach((s, j) => (b += T(x + 16, y + 160 + j * 18, s, { size: 12.5, weight: 700, fill: red ? C.redText : C.slate })));
  });
  b += T(24, 282, 'New warnings appear every week. Only the company database shows who is allowed to offer services.', { size: 12, fill: C.muted });
  write('T', 'fma-two-lists.svg', doc(W, H, b, 'The FMA company database shows who is authorised and for which services; the warning list names providers the FMA has warned about. A provider in neither list is not authorised either, just not warned about yet, because new warnings appear every week'));
}

// ---- F: opening an account in three steps (lesson: opening-an-account) -----------------------------------
{
  const W = 760;
  const H = 280;
  const defs = arrowDef('oa', C.slate);
  let b = T(40, 36, 'Opening a broker account in three steps', { size: 16, weight: 700 });
  const side = (x, h, lines, w = 196) => {
    let s = R(x, 56, w, 176, C.white, { rx: 12, stroke: C.light });
    s += T(x + 14, 84, h, { size: 13, weight: 700 });
    lines.forEach((l, j) => (s += T(x + 14, 110 + j * 20, l, { size: 12, fill: C.muted })));
    return s;
  };
  b += side(24, '1. Who you are (KYC)', ['ID document', 'address and tax residence', 'sometimes: your job and', 'where your money comes from'], 202);
  b += L(228, 144, 237, 144, { stroke: C.slate, w: 2, arrow: 'oa' });
  b += R(240, 56, 280, 176, C.white, { rx: 12, stroke: C.light });
  b += T(254, 84, '2. Questions about you', { size: 13, weight: 700 });
  const sub = (y, h, a, c) => R(252, y, 256, 60, C.pale, { rx: 8 }) + T(264, y + 19, h, { size: 12.5, weight: 700 }) + T(264, y + 37, a, { size: 12, fill: C.muted }) + T(264, y + 53, c, { size: 12, fill: C.muted });
  b += sub(98, 'With advice: suitability', 'knowledge, finances and goals', 'only suitable recommendations');
  b += sub(164, 'Without advice: appropriateness', 'knowledge and experience', 'a warning if a product does not fit');
  b += L(522, 144, 536, 144, { stroke: C.slate, w: 2, arrow: 'oa' });
  b += side(540, '3. Agreements', ['terms and conditions', 'price list', 'how orders are executed', 'key information documents']);
  b += T(24, 262, 'Answer honestly: your answers decide which warnings you see.', { size: 13, weight: 700, fill: C.redText });
  write('F', 'account-opening-steps.svg', doc(W, H, b, 'Opening a broker account in three steps: proving who you are with an ID document, address and tax residence, sometimes your job and where your money comes from; questions about you, a suitability assessment when you get advice or an appropriateness assessment without advice, which leads to a warning if a product does not fit; then agreements such as terms, price list, order execution information and key information documents. Answer honestly: your answers decide which warnings you see', defs));
}

// ---- W: three texts about the same share (lesson: news-opinion-advertising) ------------------------------
{
  const W = 760;
  const H = 304;
  const cards = [
    ['News report', ['“Alpenrad AG reported a 4%', 'rise in sales for the first', 'half, according to its', 'half-year report.”'], 'facts and a source', false],
    ['Commentary', ['“In our view, Alpenrad is', 'undervalued and could', 'rise 30%.”'], 'an opinion and a forecast', false],
    ['Paid content', ['“Discover Alpenrad’s growth', 'story: open a trading', 'account now and get', 'a bonus!”'], 'a label and a call to action', true],
  ];
  let b = T(40, 36, 'Three texts about the same share (fictional)', { size: 16, weight: 700 });
  cards.forEach(([h, lines, sign, red], i) => {
    const x = 24 + i * 242;
    b += R(x, 56, 228, 192, C.white, { rx: 12, stroke: red ? C.red : C.light, sw: red ? 2 : 1.5 });
    b += T(x + 16, 82, h, { size: 13.5, weight: 700, fill: red ? C.redText : C.text });
    if (red) b += R(x + 16, 93, 70, 20, C.red, { rx: 10 }) + T(x + 51, 107, 'Werbung', { anchor: 'middle', size: 11.5, weight: 700, fill: C.white });
    lines.forEach((l, j) => (b += T(x + 16, 132 + j * 19, l, { size: 12.5, italic: true })));
    b += L(x + 16, 206, x + 212, 206, { stroke: C.grid, w: 1.5 });
    b += T(x + 16, 230, sign, { size: 12, weight: 700, fill: red ? C.redText : C.slate });
  });
  b += T(24, 274, 'A fourth kind, marketing communication, comes from the provider itself.', { size: 12, fill: C.muted });
  b += T(24, 292, 'Investment firms must make it clearly identifiable (§ 49 WAG 2018).', { size: 12, fill: C.muted });
  write('W', 'three-texts-same-share.svg', doc(W, H, b, 'Three fictional texts about the same share: a news report with facts and a source, a commentary with an opinion and a forecast, and paid content labelled Werbung with a call to action. Marketing communications come from the provider itself and must be clearly identifiable'));
}

// ---- W: checking a headline against the original (lesson: official-sources) ------------------------------
{
  const W = 760;
  const H = 330;
  const defs = arrowDef('os', C.slate);
  let b = T(40, 36, 'Checking a headline against the original (fictional)', { size: 16, weight: 700 });
  b += box(24, 56, 224, 80, ['The headline', '“Alpenrad raises its', 'dividend by 50%”'], { fill: C.white });
  b += L(250, 96, 264, 96, { stroke: C.slate, w: 2, arrow: 'os' });
  b += box(268, 56, 224, 80, ['The company’s announcement', 'on its investor relations site:', '“proposes”'], { fill: C.white, stroke: C.red, titleFill: C.redText });
  b += L(494, 96, 508, 96, { stroke: C.slate, w: 2, arrow: 'os' });
  b += box(512, 56, 224, 80, ['The general meeting', 'decides whether the', 'dividend is paid'], { fill: C.white });
  b += T(40, 170, 'Where the original information lives', { size: 14, weight: 700 });
  const cols = [
    ['Companies', ['investor relations site', 'OeKB (OAM) for Austrian', 'listed issuers', 'SEC EDGAR (US)']],
    ['Providers', ['FMA company database', 'FMA warning list']],
    ['Economic data', ['Statistik Austria', 'Eurostat', 'ECB']],
    ['Laws', ['RIS (Austrian law)', 'EUR-Lex (EU law)']],
  ];
  const cw = [180, 200, 156, 164];
  cols.forEach(([h, lines], i) => {
    const x = 24 + cw.slice(0, i).reduce((a, v) => a + v + 4, 0);
    b += R(x, 184, cw[i], 130, C.pale, { rx: 10 });
    b += T(x + 14, 208, h, { size: 13, weight: 700 });
    lines.forEach((l, j) => (b += T(x + 14, 232 + j * 19, l, { size: 12, fill: C.muted })));
  });
  write('W', 'headline-to-original.svg', doc(W, H, b, 'Checking a fictional headline: a news site writes that Alpenrad raises its dividend by 50%, the company’s own announcement says it proposes the increase, and the general meeting decides. The original information lives with companies (investor relations site, the OeKB’s OAM, SEC EDGAR), the FMA (company database and warning list), statistics offices and central banks (Statistik Austria, Eurostat, ECB) and the law databases RIS and EUR-Lex', defs));
}

// ---- S: four routes to a foreign share (lesson: accessing-foreign-markets) -------------------------------
{
  const W = 760;
  const H = 336;
  const defs = arrowDef('fr', C.slate);
  const routes = [
    ['1. Directly on the foreign exchange', 'the main market; its hours, currency and fees apply'],
    ['2. In Vienna or elsewhere in Europe', 'in euros and European hours; spreads can be wider'],
    ['3. Depositary receipts (ADRs, GDRs)', 'certificates for foreign shares, often in US dollars'],
    ['4. Funds and ETFs', 'many foreign shares in one product'],
  ];
  let b = T(40, 36, 'Four routes to shares abroad', { size: 16, weight: 700 });
  b += R(24, 146, 160, 76, C.white, { rx: 12, stroke: C.red, sw: 2 });
  b += T(104, 178, 'You', { anchor: 'middle', size: 15, weight: 700, fill: C.redText }) + T(104, 198, 'investing in euros', { anchor: 'middle', size: 12, fill: C.muted });
  routes.forEach(([h, s], i) => {
    const y = 56 + i * 64;
    b += R(240, y, 496, 54, C.pale, { rx: 10 });
    b += T(256, y + 22, h, { size: 13, weight: 700 }) + T(256, y + 41, s, { size: 12, fill: C.muted });
    b += P(`M186 184 C 212 184, 212 ${y + 27}, 236 ${y + 27}`, { stroke: C.slate, w: 1.8, arrow: 'fr' });
  });
  b += T(24, 324, 'Every route: other hours, costs, taxes and investor protection rules to check.', { size: 12, fill: C.muted });
  write('S', 'four-routes-abroad.svg', doc(W, H, b, 'Four routes from an investor in euros to shares abroad: directly on the foreign exchange, with its hours, currency and fees; in Vienna or elsewhere in Europe, in euros and European hours but with possibly wider spreads; depositary receipts such as ADRs and GDRs, often in US dollars; and funds or ETFs holding many foreign shares in one product', defs));
}

// ---- O: the FMA's three questions on a finfluencer post (lesson: finfluencers-and-social-media) ---------
{
  const W = 760;
  const H = 300;
  let b = T(40, 36, 'The FMA’s three questions, applied to a post (made-up)', { size: 16, weight: 700 });
  b += R(24, 56, 268, 208, C.white, { rx: 16, stroke: C.light });
  b += `<circle cx="50" cy="84" r="14" fill="${C.light}"/>` + T(72, 89, '@creator', { size: 13, weight: 700 });
  ['“I turned €1,000 into', '€10,000 with this app.'].forEach((l, j) => (b += T(40, 130 + j * 22, l, { size: 14, weight: 600 })));
  ['Use my link and get', 'a free share!”'].forEach((l, j) => (b += T(40, 184 + j * 22, l, { size: 14, weight: 700, fill: C.redText })));
  const qs = [
    ['1. Who is behind it?', 'no training or experience mentioned', false],
    ['2. A financial interest?', '“use my link”: a commission per sign-up', true],
    ['3. How credible?', 'a tenfold gain says nothing about the risk', false],
  ];
  qs.forEach(([h, s, red], i) => {
    const y = 56 + i * 72;
    b += R(320, y, 416, 62, red ? C.white : C.pale, { rx: 10, stroke: red ? C.red : undefined, sw: 2 });
    b += T(336, y + 25, h, { size: 13, weight: 700, fill: red ? C.redText : C.text }) + T(336, y + 45, s, { size: 12, fill: C.muted });
  });
  b += T(24, 288, 'Three open questions are reason enough to wait.', { size: 12.5, weight: 700, fill: C.slate });
  write('O', 'finfluencer-three-questions.svg', doc(W, H, b, 'A made-up post says: I turned €1,000 into €10,000 with this app, use my link and get a free share. The FMA’s three questions: who is behind it (no training or experience mentioned), is there a financial interest (the link earns a commission per sign-up) and how credible is it (a tenfold gain says nothing about the risk). Three open questions are reason enough to wait'));
}

// ---- A: one share, several places to trade it (lesson: what-is-the-stock-market) -------------------------
{
  const W = 760;
  const H = 334;
  const defs = arrowDef('mn', C.slate);
  const venues = [
    ['Stock exchange (regulated market)', 'for example the Wiener Börse'],
    ['An exchange abroad', 'where the share is also listed'],
    ['Multilateral trading facility (MTF)', 'many buyers and sellers, fixed rules'],
    ['Over the counter (OTC)', 'directly with a bank or trading firm'],
  ];
  let b = T(40, 36, '“The stock market” is a network, not one place', { size: 16, weight: 700 });
  b += R(24, 146, 148, 76, C.white, { rx: 12, stroke: C.light, sw: 1.5 });
  b += T(98, 178, 'Your order', { anchor: 'middle', size: 14, weight: 700 }) + T(98, 198, 'through your broker', { anchor: 'middle', size: 12, fill: C.muted });
  venues.forEach(([h, s], i) => {
    const y = 56 + i * 64;
    b += R(214, y, 330, 54, C.pale, { rx: 10 });
    b += T(230, y + 22, h, { size: 13, weight: 700 }) + T(230, y + 41, s, { size: 12, fill: C.muted });
    b += P(`M174 184 C 192 184, 192 ${y + 27}, 210 ${y + 27}`, { stroke: C.slate, w: 1.8, arrow: 'mn' });
    b += P(`M546 ${y + 27} C 566 ${y + 27}, 566 184, 584 184`, { stroke: C.slate, w: 1.8, arrow: 'mn' });
  });
  b += R(588, 146, 148, 76, C.white, { rx: 12, stroke: C.red, sw: 2 });
  b += T(662, 178, 'The same share', { anchor: 'middle', size: 14, weight: 700, fill: C.redText }) + T(662, 198, 'in your account', { anchor: 'middle', size: 12, fill: C.muted });
  b += T(24, 322, 'The venue affects the price you get, the fees and the trading hours.', { size: 12, fill: C.muted });
  write('A', 'market-network.svg', doc(W, H, b, 'Your order, placed through your broker, can be executed on a stock exchange (a regulated market such as the Wiener Börse), on an exchange abroad where the share is also listed, on a multilateral trading facility (MTF) or over the counter, directly with a bank or trading firm. In each case you end up owning the same share; the venue affects the price you get, the fees and the trading hours', defs));
}

// ---- D: an order's path to a trade (lesson: how-exchanges-work) --------------------------------------------
{
  const W = 760;
  const H = 300;
  const steps = [
    ['1. You place an order in your broker’s app', 'you do not talk to the exchange directly'],
    ['2. Your broker sends it to the exchange', 'as a member of the exchange, or through one'],
    ['3. It waits in the order book', 'or is executed at once if a matching order is there'],
    ['4. The matching engine makes the trade', 'by fixed rules: best price first, then time'],
  ];
  let b = T(40, 36, 'From your app to a trade', { size: 16, weight: 700 });
  steps.forEach(([h, s], i) => {
    const y = 56 + i * 58;
    b += R(24, y, 404, 50, C.pale, { rx: 10 });
    b += T(40, y + 21, h, { size: 13, weight: 700 }) + T(40, y + 39, s, { size: 12, fill: C.muted });
  });
  b += T(448, 72, 'Who sets the price?', { size: 14, weight: 700 });
  b += R(448, 86, 288, 64, C.white, { rx: 10, stroke: C.red, sw: 2 });
  b += T(464, 110, 'Buyers and sellers', { size: 13, weight: 700, fill: C.redText }) + T(464, 132, 'with their orders', { size: 12, fill: C.muted });
  b += R(448, 162, 288, 118, C.white, { rx: 10, stroke: C.light, sw: 1.5 });
  b += T(464, 186, 'The exchange', { size: 13, weight: 700 });
  ['runs the rules and the computers', 'publishes prices and volumes', 'keeps trading orderly'].forEach((l, j) => (b += T(464, 210 + j * 20, l, { size: 12, fill: C.muted })));
  write('D', 'order-path.svg', doc(W, H, b, 'An order’s path: you place an order in your broker’s app; your broker, a member of the exchange or working through one, sends it on; it waits in the order book or is executed at once if a matching order is there; the matching engine makes the trade by fixed rules, best price first, then time. Buyers and sellers set the prices with their orders; the exchange runs the rules and the computers, publishes prices and volumes and keeps trading orderly'));
}

// ---- C: cyclical and defensive profits (lesson: growth-value-dividend) -------------------------------------
{
  const W = 760;
  const H = 304;
  const panels = [
    ['Car maker', 'cyclical: profit swings with the economy', [110, 34]],
    ['Toothpaste maker', 'defensive: profit stays steadier', [96, 88]],
  ];
  let b = T(40, 36, 'Profit in good times and in a recession (illustration)', { size: 16, weight: 700 });
  panels.forEach(([h, s, hs], i) => {
    const x = 24 + i * 364;
    b += R(x, 56, 348, 210, C.white, { rx: 12, stroke: C.light, sw: 1.5 });
    b += T(x + 16, 84, h, { size: 14, weight: 700 }) + T(x + 16, 104, s, { size: 12, fill: C.muted });
    b += L(x + 40, 236, x + 308, 236, { stroke: C.grid, w: 1.5 });
    hs.forEach((v, j) => {
      const cx = x + 110 + j * 128;
      b += R(cx - 36, 236 - v, 72, v, j === 0 ? C.teal : C.light, { rx: 4 });
      b += T(cx, 254, j === 0 ? 'good times' : 'recession', { anchor: 'middle', size: 12, fill: C.muted });
    });
  });
  b += T(24, 290, 'Not real figures. In a recession, people may put off buying a new car, but they still buy toothpaste.', { size: 12, fill: C.muted });
  write('C', 'cyclical-defensive.svg', doc(W, H, b, 'An illustration without real figures: a car maker’s profit, a cyclical stock, is high in good times and falls sharply in a recession, because people can put off buying a new car; a toothpaste maker’s profit, a defensive stock, barely changes, because people still buy toothpaste'));
}

// ---- T: who gave you the contact details? (lesson: clone-firms-and-fake-regulators) ------------------------
{
  const W = 760;
  const H = 316;
  const defs = arrowDef('cf', C.slate);
  const rows = [
    ['If they contact you', [['A genuine firm’s name', 'and register entry, copied', 'from public registers'], ['Fake contact details', 'their own website,', 'phone and email'], ['You reach the fraudster', 'the real firm knows', 'nothing about it']], 1],
    ['If you look the firm up yourself', [['The official register', 'or the firm’s', 'official website'], ['Those contact details', 'phone, website or email', 'from the official source'], ['You reach the real firm', 'and can ask whether', 'the offer is really theirs']], -1],
  ];
  let b = T(40, 36, 'Who gave you the contact details?', { size: 16, weight: 700 });
  rows.forEach(([label, boxes, red], r) => {
    const y = 80 + r * 120;
    b += T(24, y - 10, label, { size: 13, weight: 700, fill: C.slate });
    boxes.forEach((lines, i) => {
      const x = 24 + i * 244;
      const isRed = i === red;
      b += box(x, y, 224, 76, lines, { fill: isRed ? C.white : C.pale, stroke: isRed ? C.red : undefined, titleFill: isRed ? C.redText : undefined });
      if (i < 2) b += L(x + 226, y + 38, x + 240, y + 38, { stroke: C.slate, w: 2, arrow: 'cf' });
    });
  });
  b += T(24, 304, 'Genuine FMA email addresses end only in @fma.gv.at.', { size: 12, fill: C.muted });
  write('T', 'clone-firm-contacts.svg', doc(W, H, b, 'Two paths. If they contact you: a genuine firm’s name and register entry, copied from public registers, come with fake contact details, their own website, phone and email, so you reach the fraudster and the real firm knows nothing about it. If you look the firm up yourself in the official register or on its official website and use those contact details, you reach the real firm and can ask whether the offer is really theirs. Genuine FMA email addresses end only in @fma.gv.at', defs));
}

// ---- T: act now, then expect a second wave (lesson: recovery-scams-and-what-to-do) -------------------------
{
  const W = 760;
  const H = 300;
  let b = T(40, 36, 'After a fraud: act now, and expect a second wave', { size: 16, weight: 700 });
  b += R(24, 56, 336, 220, C.white, { rx: 12, stroke: C.light, sw: 1.5 });
  b += T(40, 82, 'Right away (FMA)', { size: 14, weight: 700 });
  ['1. Contact your own bank', '2. Report it to the police', '3. Report the profiles to the platforms'].forEach((l, j) => {
    b += R(40, 96 + j * 44, 304, 36, C.pale, { rx: 8 }) + T(54, 119 + j * 44, l, { size: 13, weight: 600 });
  });
  b += T(40, 248, 'Also: stop all contact, send no more money,', { size: 12, fill: C.muted });
  b += T(40, 266, 'keep evidence and secure your accounts.', { size: 12, fill: C.muted });
  b += R(380, 56, 356, 220, C.white, { rx: 12, stroke: C.light, sw: 1.5 });
  b += T(396, 82, 'Then: a “recovery” offer (made-up)', { size: 14, weight: 700 });
  b += R(396, 96, 324, 112, C.pale, { rx: 10 });
  ['“We are an international asset recovery', 'agency working with the FMA. We have', 'located your €25,000. To release it,', 'please pay a processing fee of €2,500.”'].forEach((l, j) => (b += T(410, 120 + j * 21, l, { size: 12, italic: true })));
  b += T(396, 236, 'Never pay to get your money back.', { size: 13.5, weight: 700, fill: C.redText });
  b += T(396, 258, 'Regulators do not charge victims fees.', { size: 12, fill: C.muted });
  write('T', 'recovery-second-wave.svg', doc(W, H, b, 'After investment fraud, the FMA advises acting right away: contact your own bank, report it to the police and report the fraudsters’ profiles to the platforms; also stop all contact, send no more money, keep evidence and secure your accounts. Then expect a second wave, such as this made-up message: we are an international asset recovery agency working with the FMA, we have located your €25,000, to release it please pay a processing fee of €2,500. Never pay to get your money back: regulators do not charge victims fees'));
}

// ---- O: an information cascade (lesson: herding-and-fomo) --------------------------------------------------
{
  const W = 760;
  const H = 344;
  const people = [
    ['hears a tip', 'and buys'],
    ['sees one buyer', 'and buys'],
    ['sees two buyers', 'and buys'],
    ['sees a crowd', 'and buys'],
    ['You see a crowd', 'and fear missing out'],
  ];
  let b = T(40, 36, 'An information cascade (made-up)', { size: 16, weight: 700 });
  people.forEach(([a, c], i) => {
    const cx = 84 + i * 140;
    const base = 196 - i * 16;
    const you = i === 4;
    b += R(cx - 62, base, 124, 214 - base, C.pale, { rx: 6 });
    b += `<circle cx="${cx}" cy="${base - 46}" r="11" fill="${you ? C.teal : C.light}"/>`;
    b += R(cx - 15, base - 32, 30, 32, you ? C.teal : C.light, { rx: 10 });
    b += T(cx, 236, a, { anchor: 'middle', size: 12.5, weight: you ? 700 : 500 }) + T(cx, 254, c, { anchor: 'middle', size: 12, fill: C.muted });
  });
  b += T(24, 286, 'Nobody along the way has new information.', { size: 13, weight: 700, fill: C.slate });
  b += T(24, 312, '“Everyone is buying” is not a reason.', { size: 13.5, weight: 700, fill: C.redText });
  b += T(24, 332, 'Write down your reason before you buy, and wait 48 hours before acting on a hot tip.', { size: 12, fill: C.muted });
  write('O', 'information-cascade.svg', doc(W, H, b, 'A made-up information cascade: one person hears a tip and buys; the next sees one buyer and buys, the next sees two buyers and buys, the next sees a crowd and buys, and finally you see a crowd and fear missing out. Nobody along the way has new information. Everyone is buying is not a reason: write down your reason before you buy, and wait 48 hours before acting on a hot tip'));
}

// ---- S: which markets does an index cover? (lesson: global-indexes) ----------------------------------------
{
  const W = 760;
  const H = 372;
  const cols = ['Developed markets', 'Emerging markets', 'Frontier markets'];
  const rows = ['MSCI World', 'FTSE All-World', 'Emerging markets index', 'Frontier markets index'];
  const covers = [[1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1]];
  const x0 = 244;
  const cw = 158;
  const gap = 8;
  let b = T(40, 36, '“World” does not always mean the whole world', { size: 16, weight: 700 });
  cols.forEach((c, i) => (b += T(x0 + i * (cw + gap) + cw / 2, 80, c, { anchor: 'middle', size: 13, weight: 700, fill: C.slate })));
  rows.forEach((r, j) => {
    const y = 94 + j * 54;
    b += T(24, y + 27, r, { size: 13, weight: 700 });
    cols.forEach((_, i) => {
      const x = x0 + i * (cw + gap);
      if (covers[j][i]) {
        b += R(x, y, cw, 44, C.teal, { rx: 8 }) + T(x + cw / 2, y + 27, 'included', { anchor: 'middle', size: 12.5, weight: 700, fill: C.white });
      } else if (j === 0 && i === 1) {
        b += R(x, y, cw, 44, C.white, { rx: 8, stroke: C.red, sw: 2, dash: '5 4' }) + T(x + cw / 2, y + 27, 'not included', { anchor: 'middle', size: 12.5, weight: 700, fill: C.redText });
      } else {
        b += R(x, y, cw, 44, C.pale, { rx: 8 });
      }
    });
  });
  b += T(24, 334, 'Each provider decides which countries count as developed, emerging or frontier.', { size: 12, fill: C.muted });
  b += T(24, 354, 'Check the country weights in the factsheet before you buy.', { size: 12, fill: C.muted });
  write('S', 'index-coverage.svg', doc(W, H, b, 'Which markets an index covers: the MSCI World covers developed markets only and does not include emerging markets; the FTSE All-World covers developed and emerging markets; an emerging markets index covers emerging markets only and a frontier markets index frontier markets only. Each provider decides which countries count as developed, emerging or frontier; check the country weights in the factsheet before you buy'));
}

// ---- S: major exchanges by region (lesson: major-exchanges) ------------------------------------------------
{
  const W = 760;
  const H = 360;
  const regions = [
    ['The Americas', 24, 196, ['NYSE (United States)', 'TSX (Canada)', 'B3 (Brazil)']],
    ['Europe', 232, 232, ['Wiener Börse (Austria)', 'Xetra (Germany)', 'London Stock Exchange', 'Euronext Paris', 'SIX Swiss Exchange']],
    ['Asia-Pacific and Middle East', 476, 260, ['Tokyo Stock Exchange (Japan)', 'Shanghai and Shenzhen (China)', 'HKEX (Hong Kong)', 'NSE (India)', 'Korea Exchange (KRX)', 'SGX (Singapore)', 'ASX (Australia)', 'TASE (Israel)']],
  ];
  let b = T(40, 36, 'Major stock exchanges by region', { size: 16, weight: 700 });
  regions.forEach(([h, x, w, items]) => {
    b += R(x, 56, w, 38, C.pale, { rx: 12 }) + R(x, 80, w, 14, C.pale, { rx: 0 });
    b += R(x, 56, w, 236, 'none', { rx: 12, stroke: C.light, sw: 1.5 });
    b += T(x + 16, 80, h, { size: 13.5, weight: 700 });
    items.forEach((s, k) => {
      const home = s.startsWith('Wiener');
      b += `<circle cx="${x + 20}" cy="${116 + k * 22}" r="3.5" fill="${home ? C.teal : C.light}"/>`;
      b += T(x + 32, 120.5 + k * 22, s, { size: 12.5, weight: home ? 700 : 500, fill: home ? C.teal : C.text });
    });
  });
  b += T(24, 322, 'They open at very different times of your day, and only some sessions overlap.', { size: 13.5, weight: 700, fill: C.redText });
  b += T(24, 344, 'The Trading Times tool shows their hours, lunch breaks and holidays in your time zone.', { size: 12, fill: C.muted });
  write('S', 'exchanges-by-region.svg', doc(W, H, b, 'Major stock exchanges by region. The Americas: NYSE (United States), TSX (Canada), B3 (Brazil). Europe: Wiener Börse (Austria), Xetra (Germany), London Stock Exchange, Euronext Paris, SIX Swiss Exchange. Asia-Pacific and Middle East: Tokyo Stock Exchange (Japan), Shanghai and Shenzhen (China), HKEX (Hong Kong), NSE (India), Korea Exchange (KRX), SGX (Singapore), ASX (Australia), TASE (Israel). They open at very different times of your day, and only some sessions overlap; the Trading Times tool shows their hours, lunch breaks and holidays in your time zone'));
}

// ---- O: a rule against acting on impulse (lesson: good-habits) ---------------------------------------------
{
  const W = 760;
  const H = 316;
  const defs = arrowDef('gh', C.slate);
  let b = T(40, 36, 'A rule against acting on impulse', { size: 16, weight: 700 });
  b += box(24, 64, 204, 80, ['An idea for a trade', 'a tip, a headline,', 'a sudden price move'], { fill: C.white });
  b += box(278, 64, 204, 80, ['In my written plan?', 'decided in calm times'], { fill: C.pale });
  b += box(532, 64, 204, 80, ['Follow the plan', 'for example the monthly', 'savings plan'], { fill: C.white });
  b += L(230, 104, 272, 104, { stroke: C.slate, w: 2, arrow: 'gh' });
  b += L(484, 104, 526, 104, { stroke: C.slate, w: 2, arrow: 'gh' });
  b += T(505, 96, 'yes', { anchor: 'middle', size: 12, weight: 700, fill: C.slate });
  b += L(380, 146, 380, 186, { stroke: C.slate, w: 2, arrow: 'gh' });
  b += T(392, 171, 'no', { size: 12, weight: 700, fill: C.slate });
  b += box(278, 192, 204, 80, ['Wait 48 hours', 'before any trade that', 'is not in your plan'], { fill: C.white, stroke: C.red, titleFill: C.redText });
  b += box(532, 192, 204, 80, ['Write down the reason', 'in your decision diary,', 'then decide'], { fill: C.white });
  b += L(484, 232, 526, 232, { stroke: C.slate, w: 2, arrow: 'gh' });
  b += T(24, 300, 'The wait gives the planning side of you time to catch up with the doing side.', { size: 12, fill: C.muted });
  write('O', 'wait-48-hours.svg', doc(W, H, b, 'A rule against acting on impulse: an idea for a trade, such as a tip, a headline or a sudden price move, is checked against your written plan, decided in calm times. If it is in the plan, follow the plan, for example the monthly savings plan. If not, wait 48 hours, then write down the reason in your decision diary and decide. The wait gives the planning side of you time to catch up with the doing side', defs));
}

// ---- E: why the open and the close are busy (lesson: open-close-and-overlaps) ------------------------------
{
  const W = 760;
  const H = 372;
  const defs = arrowDef('oc', C.slate);
  const panels = [
    ['The open', 'overnight news is priced in at once', ['company announcements', 'economic data', 'events in other countries', 'Asian markets overnight'], ['Opening auction', 'Vienna: 08:55–09:00', 'collects orders, finds one price']],
    ['The close', 'many want the closing price', ['to value portfolios and funds', 'to calculate indexes', 'as a reference for contracts', 'index funds buying “at the close”'], ['Closing auction', 'Vienna: 17:30–17:35', 'many orders, one closing price']],
  ];
  let b = T(40, 36, 'Why the open and the close are busy', { size: 16, weight: 700 });
  panels.forEach(([h, s, items, auction], i) => {
    const x = 24 + i * 364;
    b += R(x, 56, 348, 256, C.white, { rx: 12, stroke: C.light, sw: 1.5 });
    b += T(x + 16, 84, h, { size: 14, weight: 700 }) + T(x + 16, 104, s, { size: 12, fill: C.muted });
    items.forEach((t, k) => {
      b += `<circle cx="${x + 22}" cy="${125 + k * 20}" r="3" fill="${C.light}"/>`;
      b += T(x + 32, 129.5 + k * 20, t, { size: 12.5 });
    });
    b += L(x + 174, 196, x + 174, 212, { stroke: C.slate, w: 2, arrow: 'oc' });
    b += box(x + 16, 218, 316, 80, auction, { fill: C.pale });
  });
  b += T(24, 338, 'Even after the opening auction, prices often swing most in the first part of the session.', { size: 13, weight: 700, fill: C.redText });
  b += T(24, 358, 'General patterns, not rules: big moves can happen at any time.', { size: 12, fill: C.muted });
  write('E', 'open-and-close.svg', doc(W, H, b, 'Why the open and the close are busy. At the open, overnight news is priced in at once: company announcements, economic data, events in other countries and Asian markets overnight; the opening auction (Vienna: 08:55–09:00) collects orders and finds one price. At the close, many want the closing price, to value portfolios and funds, to calculate indexes, as a reference for contracts, and index funds buying at the close; the closing auction (Vienna: 17:30–17:35) brings many orders to one closing price. Even after the opening auction, prices often swing most in the first part of the session. These are general patterns, not rules', defs));
}

// ---- B: who gets the money in an IPO? (lesson: why-go-public) ----------------------------------------------
{
  const W = 760;
  const H = 316;
  const defs = arrowDef('ip', C.slate);
  let b = T(40, 36, 'In an IPO, who gets the money?', { size: 16, weight: 700 });
  [['Who pays', 24], ['What they buy', 268], ['Who gets the money', 522]].forEach(([h, x]) => (b += T(x, 72, h, { size: 12.5, weight: 700, fill: C.slate })));
  b += box(24, 136, 204, 84, ['Investors', 'at a set price, through', 'the underwriting banks'], { fill: C.white });
  b += box(268, 86, 206, 76, ['New shares', 'created by the company'], { fill: C.pale });
  b += box(268, 194, 206, 76, ['Existing shares', 'sold by current owners'], { fill: C.pale });
  b += box(522, 86, 214, 76, ['The company', 'new capital, for', 'example to fund growth'], { fill: C.white });
  b += box(522, 194, 214, 76, ['The sellers', 'founders and', 'early investors'], { fill: C.white, stroke: C.red, titleFill: C.redText });
  b += P('M230 170 C 248 170, 248 124, 262 124', { stroke: C.slate, w: 2, arrow: 'ip' });
  b += P('M230 186 C 248 186, 248 232, 262 232', { stroke: C.slate, w: 2, arrow: 'ip' });
  b += L(476, 124, 516, 124, { stroke: C.slate, w: 2, arrow: 'ip' });
  b += L(476, 232, 516, 232, { stroke: C.slate, w: 2, arrow: 'ip' });
  b += T(24, 300, 'An IPO is not a quality seal: the sellers know the company better than the buyers.', { size: 12, fill: C.muted });
  write('B', 'ipo-who-gets-the-money.svg', doc(W, H, b, 'In an IPO, investors pay a set price through the underwriting banks. For new shares, created by the company, the money goes to the company as new capital, for example to fund growth. For existing shares, sold by current owners, the money goes to the sellers, founders and early investors. An IPO is not a quality seal: the sellers know the company better than the buyers', defs));
}

// ---- H: where to find the facts about an ETF (lesson: comparing-etfs) --------------------------------------
{
  const W = 760;
  const H = 336;
  const docs = [
    ['KID', 'key information document:', 'objectives, risks and costs'],
    ['Prospectus', 'the full legal description', 'of the fund'],
    ['Factsheet', 'monthly: holdings, weights', 'and performance'],
    ['Annual report', 'the audited figures'],
  ];
  let b = T(40, 36, 'Where to find the facts about an ETF', { size: 16, weight: 700 });
  b += T(24, 72, 'Official documents from the fund provider', { size: 13, weight: 700, fill: C.slate });
  docs.forEach((lines, i) => {
    const x = 24 + (i % 2) * 244;
    const y = 86 + Math.floor(i / 2) * 92;
    b += box(x, y, 232, 80, lines, { fill: C.pale });
  });
  b += T(524, 72, 'Not a substitute', { size: 13, weight: 700, fill: C.slate });
  b += R(524, 86, 212, 172, C.white, { rx: 10, stroke: C.slate, dash: '5 4' });
  b += T(630, 162, 'Marketing pages', { anchor: 'middle', size: 13.5, weight: 600, fill: C.muted });
  b += T(630, 192, 'Social media', { anchor: 'middle', size: 13.5, weight: 600, fill: C.muted });
  b += T(24, 296, 'Two funds both called “World” can cover different markets.', { size: 13.5, weight: 700, fill: C.redText });
  b += T(24, 318, 'The factsheet shows which index a fund tracks; the name alone does not.', { size: 12, fill: C.muted });
  write('H', 'etf-documents.svg', doc(W, H, b, 'Where to find the facts about an ETF: the official documents from the fund provider are the KID, the key information document with objectives, risks and costs; the prospectus, the full legal description of the fund; the monthly factsheet with holdings, weights and performance; and the annual report with the audited figures. Marketing pages and social media are not a substitute. Two funds both called World can cover different markets: the factsheet shows which index a fund tracks, the name alone does not'));
}

// ---- R: a tip can make you an insider (lesson: insider-dealing) --------------------------------------------
{
  const W = 760;
  const H = 338;
  const defs = arrowDef('it', C.slate);
  let b = T(40, 36, 'A tip can make you an insider', { size: 16, weight: 700 });
  b += box(24, 60, 212, 92, ['A board member', 'knows of a takeover', 'not yet announced'], { fill: C.white });
  b += box(274, 60, 212, 92, ['The partner', 'overhears it at home', 'and tells a friend'], { fill: C.white });
  b += box(524, 60, 212, 92, ['You, the friend, buy', 'and may be committing', 'an offence yourself'], { fill: C.white, stroke: C.red, titleFill: C.redText });
  b += L(238, 106, 268, 106, { stroke: C.slate, w: 2, arrow: 'it' });
  b += L(488, 106, 518, 106, { stroke: C.slate, w: 2, arrow: 'it' });
  const cards = [
    ['Primary insiders', 'access through their role: board members,', 'auditors, interpreters, major shareholders'],
    ['Secondary insiders', 'everyone else with inside information,', 'for example a board member’s partner or a cleaner'],
  ];
  cards.forEach(([h, a, c], i) => {
    const x = 24 + i * 364;
    b += R(x, 176, 348, 84, C.pale, { rx: 10 });
    b += T(x + 16, 201, h, { size: 13.5, weight: 700 }) + T(x + 16, 222, a, { size: 12, fill: C.muted }) + T(x + 16, 240, c, { size: 12, fill: C.muted });
  });
  b += T(24, 294, 'Inside information: precise, not public and likely to move the price significantly (MAR).', { size: 12, fill: C.muted });
  b += T(24, 316, 'In Austria, insider dealing can mean 6 months to 5 years in prison.', { size: 12, fill: C.muted });
  write('R', 'insider-tip-chain.svg', doc(W, H, b, 'A tip can make you an insider: a board member knows of a takeover not yet announced; the partner overhears it at home and tells a friend; if you, the friend, buy, you may be committing an offence yourself. Primary insiders have access through their role: board members, auditors, interpreters, major shareholders. Secondary insiders are everyone else with inside information, for example a board member’s partner or a cleaner. Inside information is precise, not public and likely to move the price significantly (MAR). In Austria, insider dealing can mean 6 months to 5 years in prison', defs));
}

// ---- R: the forms of market manipulation (lesson: market-manipulation) ------------------------------------
{
  const W = 760;
  const H = 322;
  const forms = [
    ['Misleading signals', 'trades or orders that mislead', 'about supply, demand or price'],
    ['Artificial prices', 'trades or orders that hold', 'a price at an abnormal level'],
    ['Deception', 'trades with fictitious', 'devices or other tricks'],
    ['Misleading information', 'spreading false rumours', 'or news through the media'],
    ['Benchmarks', 'false input data or', 'rigging the calculation'],
  ];
  let b = T(40, 36, 'What counts as market manipulation (MAR)', { size: 16, weight: 700 });
  forms.forEach((lines, i) => {
    const x = i < 3 ? 24 + i * 242 : 145 + (i - 3) * 242;
    const y = i < 3 ? 58 : 154;
    b += box(x, y, 228, 84, lines, { fill: C.pale });
  });
  b += T(24, 274, 'Giving an opinion in the media, then profiting from the price effect, is on the list too.', { size: 13, weight: 700, fill: C.redText });
  b += T(24, 298, 'In Austria, criminal cases can mean 6 months to 5 years in prison.', { size: 12, fill: C.muted });
  write('R', 'manipulation-forms.svg', doc(W, H, b, 'What counts as market manipulation under MAR: misleading signals, trades or orders that mislead about supply, demand or price; artificial prices, trades or orders that hold a price at an abnormal level; deception, trades with fictitious devices or other tricks; misleading information, spreading false rumours or news through the media; benchmarks, false input data or rigging the calculation. Giving an opinion in the media, then profiting from the price effect, is on the list too. In Austria, criminal cases can mean 6 months to 5 years in prison'));
}

// ---- N: your trading rules in numbers (lesson: protecting-yourself) ----------------------------------------
{
  const W = 760;
  const H = 356;
  let b = T(40, 36, 'Your trading rules in numbers (made-up)', { size: 16, weight: 700 });
  b += R(24, 56, 296, 236, C.white, { rx: 12, stroke: C.light, sw: 1.5 });
  b += T(40, 82, 'Trading budget', { size: 14, weight: 700 }) + T(40, 101, 'money you can afford to lose', { size: 12, fill: C.muted });
  b += R(44, 118, 48, 160, C.light, { rx: 6 });
  b += L(40, 198, 304, 198, { stroke: C.slate, w: 1.5, dash: '5 4' });
  b += T(108, 132, '€2,000', { size: 14, weight: 700 });
  b += T(108, 192, 'Stop at €1,000', { size: 13, weight: 700, fill: C.slate });
  b += T(108, 216, 'if the budget halves,', { size: 12, fill: C.muted }) + T(108, 233, 'end the experiment', { size: 12, fill: C.muted });
  const steps = [
    ['1. Risk per trade', 'at most 1% of the budget: €20', false],
    ['2. Exit', 'sell if the price falls 5% below your buying price', false],
    ['3. Largest trade', '€20 ÷ 5% = €400', true],
  ];
  steps.forEach(([h, s, red], i) => {
    const y = 56 + i * 82;
    b += R(336, y, 400, 72, red ? C.white : C.pale, { rx: 10, stroke: red ? C.red : undefined, sw: 2 });
    b += T(352, y + 29, h, { size: 14, weight: 700, fill: red ? C.redText : C.text }) + T(352, y + 51, s, { size: 12.5, fill: C.muted });
  });
  b += T(24, 320, 'Written down in advance, these numbers decide for you when emotions run high.', { size: 12, fill: C.muted });
  b += T(24, 340, 'In fast markets an exit can be filled at a worse price, so the real loss can be larger.', { size: 12, fill: C.muted });
  write('N', 'trading-rules-numbers.svg', doc(W, H, b, 'Your trading rules in numbers, made-up: a trading budget of €2,000, money you can afford to lose; stop the experiment if it halves to €1,000. Risk per trade at most 1% of the budget, €20; exit if the price falls 5% below your buying price; so the largest trade is €20 ÷ 5% = €400. Written down in advance, these numbers decide for you when emotions run high; in fast markets an exit can be filled at a worse price, so the real loss can be larger'));
}

// ---- S: growth is not the same as returns (lesson: emerging-market-risks) ----------------------------------
{
  const W = 760;
  const H = 344;
  const defs = arrowDef('gr', C.slate);
  let b = T(40, 36, 'Growth is not the same as returns', { size: 16, weight: 700 });
  b += R(24, 60, 232, 76, C.teal, { rx: 10 });
  b += T(140, 93, 'A fast-growing', { anchor: 'middle', size: 14, weight: 700, fill: C.white }) + T(140, 113, 'economy', { anchor: 'middle', size: 14, weight: 700, fill: C.white });
  b += R(504, 60, 232, 76, C.white, { rx: 10, stroke: C.light, sw: 1.5 });
  b += T(620, 93, 'Your return', { anchor: 'middle', size: 14, weight: 700 }) + T(620, 113, 'as a shareholder', { anchor: 'middle', size: 14, weight: 700 });
  b += L(258, 98, 498, 98, { stroke: C.slate, w: 2.5, arrow: 'gr' });
  const leaks = [
    ['Already in the price', 'share prices may already', 'reflect expected growth'],
    ['Profits elsewhere', 'profits may go to', 'firms that are not listed'],
    ['New shares', 'new share issues can dilute', 'existing shareholders'],
  ];
  const from = [300, 380, 460];
  leaks.forEach((lines, i) => {
    const x = 24 + i * 244;
    const cx = x + 112;
    b += P(`M${from[i]} 102 C ${from[i]} 150, ${cx} 140, ${cx} 186`, { stroke: C.slate, w: 1.6, dash: '5 4', arrow: 'gr' });
    b += box(x, 192, 224, 84, lines, { fill: C.pale });
  });
  b += T(24, 306, 'A fast-growing economy does not guarantee good returns for shareholders.', { size: 13.5, weight: 700, fill: C.redText });
  b += T(24, 328, 'Diversifying across many countries reduces dependence on any one of them.', { size: 12, fill: C.muted });
  write('S', 'growth-not-returns.svg', doc(W, H, b, 'Growth is not the same as returns: between a fast-growing economy and your return as a shareholder, share prices may already reflect expected growth, profits may go to firms that are not listed, and new share issues can dilute existing shareholders. A fast-growing economy does not guarantee good returns for shareholders; diversifying across many countries reduces dependence on any one of them', defs));
}

// ---- O: where some sales talks put the risks (lesson: attention-and-recency) -------------------------------
{
  const W = 760;
  const H = 264;
  let b = T(40, 36, 'Where some sales talks put the risks', { size: 16, weight: 700 });
  b += T(24, 76, 'The conversation, from start to finish', { size: 12.5, weight: 700, fill: C.slate });
  b += R(24, 90, 262, 60, C.teal, { rx: 10 }) + T(155, 125, 'Beginning: advantages', { anchor: 'middle', size: 13.5, weight: 700, fill: C.white });
  b += R(294, 90, 172, 60, C.pale, { rx: 10, stroke: C.light }) + T(380, 125, 'Middle: risks', { anchor: 'middle', size: 12.5, fill: C.muted });
  b += R(474, 90, 262, 60, C.teal, { rx: 10 }) + T(605, 125, 'End: advantages', { anchor: 'middle', size: 13.5, weight: 700, fill: C.white });
  b += T(380, 174, 'noticed less', { anchor: 'middle', size: 12, fill: C.muted });
  b += T(605, 174, 'the latest words stay in mind', { anchor: 'middle', size: 12, fill: C.muted });
  b += T(24, 214, 'Ask directly: “What are the main risks, and what does it cost?”', { size: 14, weight: 700, fill: C.redText });
  b += T(24, 238, 'Then look at all the information side by side, and check the KID.', { size: 12, fill: C.muted });
  write('O', 'risks-in-the-middle.svg', doc(W, H, b, 'Where some sales talks put the risks: the advantages at the beginning and at the end of the conversation, the risks in the middle, where they are noticed less, while the latest words stay in mind. Ask directly: what are the main risks, and what does it cost? Then look at all the information side by side, and check the KID'));
}

// ---- O: mental accounts and the whole picture (lesson: mental-accounting-home-bias-halo) -------------------
{
  const W = 760;
  const H = 332;
  const accounts = [
    ['“Play money”', 'a bonus spent', 'on risky bets'],
    ['“Safe savings”', 'kept in a', 'low-interest account'],
    ['“Free money”', 'a dividend, although it', 'lowers the share’s value'],
    ['“Not a loss yet”', 'a losing share', 'you refuse to sell'],
  ];
  let b = T(40, 36, 'Separate mental accounts, one portfolio', { size: 16, weight: 700 });
  accounts.forEach((lines, i) => {
    const x = 24 + i * 181;
    b += box(x, 58, 169, 88, lines, { fill: C.pale });
    b += L(x + 84.5, 148, x + 84.5, 178, { stroke: C.light, w: 2 });
  });
  b += L(108.5, 178, 651.5, 178, { stroke: C.light, w: 2 });
  b += L(380, 178, 380, 204, { stroke: C.light, w: 2 });
  b += box(160, 206, 440, 72, ['The whole picture', 'the overall risk, cost and return of everything you own'], { fill: C.white, stroke: C.red, titleFill: C.redText });
  b += T(24, 312, 'Separate pots for separate goals can help planning, as long as you still see the whole.', { size: 12, fill: C.muted });
  write('O', 'mental-accounts.svg', doc(W, H, b, 'Separate mental accounts, one portfolio: play money, a bonus spent on risky bets; safe savings, kept in a low-interest account; free money, a dividend, although it lowers the share’s value; not a loss yet, a losing share you refuse to sell. What counts is the whole picture: the overall risk, cost and return of everything you own. Separate pots for separate goals can help planning, as long as you still see the whole'));
}

// ---- N: GameStop in January and February 2021 (lesson: gamestop-2021) -------------------------------------
{
  const W = 760;
  const H = 412;
  const xs = (d) => 80 + d * 19; // days after 22 January 2021
  const ys = (p) => 310 - p * 0.46;
  let b = T(40, 36, 'GameStop, January–February 2021: the prices the SEC staff named', { size: 16, weight: 700 });
  [100, 200, 300, 400, 500].forEach((p) => {
    b += L(80, ys(p), 700, ys(p), { stroke: C.grid, w: 1 });
    b += T(70, ys(p) + 4, `$${p}`, { anchor: 'end', size: 11.5, fill: C.muted });
  });
  b += L(80, ys(0), 700, ys(0), { stroke: C.slate, w: 1.2 });
  [[0, '22 Jan'], [7, '29 Jan'], [14, '5 Feb'], [21, '12 Feb'], [28, '19 Feb']].forEach(([d, s]) => (b += T(xs(d), 328, s, { anchor: 'middle', size: 11.5, fill: C.muted })));
  const pts = [[0, 72], [5, 347.51], [6, 483], [28, 40.59]];
  b += P(`M${pts.map(([d, p]) => `${xs(d)} ${r1(ys(p))}`).join(' L')}`, { stroke: C.slate, w: 1.5, dash: '5 4' });
  b += L(xs(0), ys(43), xs(0), ys(72), { stroke: C.teal, w: 3 });
  for (const [d, p] of [[0, 43], ...pts]) b += `<circle cx="${xs(d)}" cy="${r1(ys(p))}" r="5" fill="${C.teal}"/>`;
  b += T(92, 300, '22 Jan: $43 → $72 in about three hours', { size: 12, fill: C.text });
  b += L(177, 157, 186, 184, { stroke: C.muted, w: 1 });
  b += T(186, 198, 'close, 27 Jan: $347.51', { size: 12, weight: 700 });
  b += T(214, 78, 'intraday high, 28 Jan: $483', { size: 12, weight: 700 });
  b += T(236, 94, 'the day several brokers restricted trading', { size: 12, fill: C.muted });
  b += T(xs(28) + 10, ys(40.59) + 4, '19 Feb: $40.59', { size: 12, weight: 700 });
  b += T(24, 358, '$1,000 bought at the 27 January close was worth about $117 on 19 February, about 88% less.', { size: 12, fill: C.muted });
  b += T(24, 380, 'Nothing in GameStop’s business changed by 1,600% in two weeks.', { size: 13.5, weight: 700, fill: C.redText });
  b += T(24, 400, 'Prices as stated in the SEC staff report (2021); the dashed line only joins them.', { size: 11.5, fill: C.muted });
  write('N', 'gamestop-2021-prices.svg', doc(W, H, b, 'GameStop in January and February 2021, with the prices named in the SEC staff report: on 22 January the price rose from $43 to $72 in about three hours; it closed at $347.51 on 27 January and reached an intraday high of $483 on 28 January, the day several brokers restricted trading; on 19 February it fell as low as $40.59. $1,000 bought at the 27 January close was worth about $117 on 19 February, about 88% less. Nothing in GameStop’s business changed by 1,600% in two weeks'));
}

// ---- W: from thousands of shares to a short list (lesson: screeners-and-data-quality) ----------------------
{
  const W = 760;
  const H = 352;
  const defs = arrowDef('sc', C.slate);
  let b = T(40, 36, 'A screener turns thousands of shares into a short list', { size: 16, weight: 700 });
  b += box(24, 62, 172, 140, ['Thousands', 'of shares'], { fill: C.white });
  b += R(232, 62, 296, 140, C.pale, { rx: 10, stroke: C.light });
  b += T(248, 88, 'Your filters (example)', { size: 13.5, weight: 700 });
  ['P/E ratio below 15', 'dividend yield above 3%', 'listed in Europe', 'in a certain sector'].forEach((s, i) => {
    b += `<circle cx="${254}" cy="${r1(111 + i * 22)}" r="3" fill="${C.teal}"/>`;
    b += T(264, 115 + i * 22, s, { size: 12.5 });
  });
  b += box(564, 62, 172, 140, ['A short list', 'in seconds'], { fill: C.white });
  b += L(198, 132, 226, 132, { stroke: C.slate, w: 2, arrow: 'sc' });
  b += L(530, 132, 558, 132, { stroke: C.slate, w: 2, arrow: 'sc' });
  b += T(24, 238, 'Passing a filter is a starting point for research, not a conclusion.', { size: 13.5, weight: 700, fill: C.redText });
  b += T(24, 274, 'Before you rely on a number, check:', { size: 12.5, weight: 700, fill: C.slate });
  ['Source', 'Date', 'Definition', 'Currency and units', 'Annual report'].forEach((s, i) => {
    const x = 24 + i * 145;
    b += R(x, 288, 132, 40, C.white, { rx: 20, stroke: C.light, sw: 1.5 });
    b += T(x + 66, 312.5, s, { anchor: 'middle', size: 12.5, weight: 600 });
  });
  write('W', 'screener-short-list.svg', doc(W, H, b, 'A screener turns thousands of shares into a short list in seconds, with filters such as a P/E ratio below 15, a dividend yield above 3%, a listing in Europe and a certain sector. Passing a filter is a starting point for research, not a conclusion. Before you rely on a number, check its source, date, definition, currency and units, and compare it with the company’s annual report', defs));
}

// ---- D: what makes trading high-frequency (lesson: high-frequency-trading) ---------------------------------
{
  const W = 760;
  const H = 300;
  let b = T(40, 36, 'What makes trading “high-frequency” (MiFID II)', { size: 16, weight: 700 });
  const parts = [
    ['Low latency', 'co-location, proximity hosting', 'or fast direct electronic access'],
    ['No human in the loop', 'systems decide on each order', 'without human intervention'],
    ['Very high message rates', 'orders, quotes and', 'cancellations all day'],
  ];
  parts.forEach((lines, i) => {
    const x = 24 + i * 248;
    b += box(x, 58, 216, 88, lines, { fill: C.pale });
    if (i < 2) b += T(x + 232, 109, '+', { anchor: 'middle', size: 22, weight: 700, fill: C.slate });
  });
  b += T(380, 170, '=', { anchor: 'middle', size: 22, weight: 700, fill: C.slate });
  b += R(24, 180, 712, 48, C.teal, { rx: 10 }) + T(380, 210, 'High-frequency algorithmic trading', { anchor: 'middle', size: 14, weight: 700, fill: C.white });
  b += T(24, 260, 'You cannot beat machines next to the exchange’s servers on speed, so don’t try.', { size: 13.5, weight: 700, fill: C.redText });
  b += T(24, 282, 'Long-term investors are mostly unaffected by microseconds; costs, diversification and time matter.', { size: 12, fill: C.muted });
  write('D', 'hft-definition.svg', doc(W, H, b, 'What makes trading high-frequency under MiFID II: low latency, through co-location, proximity hosting or fast direct electronic access; no human in the loop, as systems decide on each order without human intervention; and very high message rates, with orders, quotes and cancellations all day. Together they make high-frequency algorithmic trading. You cannot beat machines next to the exchange’s servers on speed, so don’t try: long-term investors are mostly unaffected by microseconds; costs, diversification and time matter'));
}

// ---- I: five forces for Alpenrad (lesson: qualitative-analysis) --------------------------------------------
{
  const W = 760;
  const H = 392;
  const defs = arrowDef('ff', C.slate);
  let b = T(40, 36, 'Five forces for the made-up Alpenrad AG', { size: 16, weight: 700 });
  b += box(270, 52, 220, 76, ['New entrants: medium', 'online brands can start', 'without a dealer network'], { fill: C.white });
  b += box(24, 144, 226, 84, ['Suppliers: can be high', 'a few large', 'component makers'], { fill: C.white });
  b += box(270, 144, 220, 84, ['Rivalry: high', 'many bicycle brands', 'in Europe'], { fill: C.pale });
  b += box(510, 144, 226, 84, ['Customers: medium', 'dealers can choose', 'between brands'], { fill: C.white });
  b += box(270, 244, 220, 76, ['Substitutes: medium', 'cars, public transport,', 'e-scooters'], { fill: C.white });
  b += L(380, 130, 380, 138, { stroke: C.slate, w: 2, arrow: 'ff' });
  b += L(380, 242, 380, 234, { stroke: C.slate, w: 2, arrow: 'ff' });
  b += L(252, 186, 264, 186, { stroke: C.slate, w: 2, arrow: 'ff' });
  b += L(508, 186, 496, 186, { stroke: C.slate, w: 2, arrow: 'ff' });
  b += T(24, 346, 'Powerful customers, easy entry and many substitutes make high returns hard,', { size: 13, weight: 700, fill: C.redText });
  b += T(24, 364, 'however good the management.', { size: 13, weight: 700, fill: C.redText });
  b += T(24, 382, 'Michael Porter’s five forces; the ratings are the lesson’s example.', { size: 11.5, fill: C.muted });
  write('I', 'five-forces-alpenrad.svg', doc(W, H, b, 'Five forces for the made-up Alpenrad AG: rivalry high, with many bicycle brands in Europe; customers medium, as dealers can choose between brands; suppliers can be high, with a few large component makers; new entrants medium, as online brands can start without a dealer network; substitutes medium: cars, public transport, e-scooters. Powerful customers, easy entry and many substitutes make high returns hard, however good the management', defs));
}

// ---- J: what 95 studies found (lesson: limits-of-patterns) -------------------------------------------------
{
  const W = 760;
  const H = 316;
  const parts = [[56, 'positive', C.teal, C.white], [20, 'negative', C.slate, C.white], [19, 'mixed', C.light, C.text]];
  let b = T(40, 36, '95 modern studies of technical trading (Park and Irwin, 2007)', { size: 16, weight: 700 });
  let x = 24;
  parts.forEach(([n, s, fill, text]) => {
    const w = (n / 95) * 712;
    b += R(x, 60, w - 3, 52, fill, { rx: 6 });
    b += T(x + (w - 3) / 2, 91, `${n} ${s}`, { anchor: 'middle', size: 13.5, weight: 700, fill: text });
    x += w;
  });
  b += R(24, 132, 712, 92, C.white, { rx: 10, stroke: C.light, sw: 1.5 });
  b += T(40, 158, 'But most studies had problems in their testing:', { size: 13.5, weight: 700 });
  ['data snooping: searching many rules until one fits the past', 'rules chosen after seeing the results', 'risk and trading costs hard to estimate'].forEach((s, i) => {
    b += `<circle cx="46" cy="${r1(176 + i * 18)}" r="3" fill="${C.light}"/>`;
    b += T(56, 180 + i * 18, s, { size: 12, fill: C.muted });
  });
  b += T(24, 258, 'Nobody has shown that patterns reliably predict prices.', { size: 13.5, weight: 700, fill: C.redText });
  b += T(24, 280, 'Candlestick strategies on Dow Jones stocks, 1992–2002: no evidence of beating the market (Marshall, 2005).', { size: 12, fill: C.muted });
  write('J', 'technical-studies-95.svg', doc(W, H, b, 'Park and Irwin (2007) reviewed 95 modern studies of technical trading: 56 found positive results, 20 negative and 19 mixed. But most studies had problems in their testing: data snooping, searching many rules until one fits the past; rules chosen after seeing the results; risk and trading costs hard to estimate. Nobody has shown that patterns reliably predict prices; a study of candlestick strategies on Dow Jones stocks from 1992 to 2002 found no evidence of beating the market (Marshall, 2005)'));
}

// ---- J: reading a chart top-down (lesson: reading-routine) -------------------------------------------------
{
  const W = 760;
  const H = 344;
  const defs = arrowDef('td', C.slate);
  const panels = [
    ['Weekly', 'context: the long-term trend,', 'major highs and lows', [[0, 0.15], [0.1, 0.32], [0.2, 0.26], [0.3, 0.48], [0.4, 0.4], [0.5, 0.6], [0.6, 0.52], [0.7, 0.74], [0.8, 0.66], [0.9, 0.86], [1, 0.8]], null],
    ['Daily', 'structure: the nearest support', 'and resistance zones', [[0, 0.72], [0.1, 0.55], [0.2, 0.64], [0.3, 0.42], [0.4, 0.52], [0.5, 0.38], [0.6, 0.56], [0.7, 0.46], [0.8, 0.62], [0.9, 0.4], [1, 0.5]], 0.38],
    ['Hourly', 'detail around a level,', 'only if your plan needs it', [[0, 0.76], [0.15, 0.6], [0.3, 0.68], [0.45, 0.44], [0.6, 0.38], [0.75, 0.52], [0.9, 0.41], [1, 0.56]], 0.38],
  ];
  let b = T(40, 36, 'Reading a chart top-down (illustration)', { size: 16, weight: 700 });
  panels.forEach(([h, a, c, pts, level], i) => {
    const x = 24 + i * 248;
    b += R(x, 56, 216, 222, C.white, { rx: 12, stroke: C.light, sw: 1.5 });
    b += T(x + 16, 82, h, { size: 14, weight: 700 });
    const cx = (u) => x + 16 + u * 184;
    const cy = (v) => 194 - v * 90;
    b += R(x + 12, 96, 192, 106, C.pale, { rx: 6 });
    if (level !== null) b += L(x + 16, cy(level), x + 200, cy(level), { stroke: C.slate, w: 1.2, dash: '4 3' });
    b += P(`M${pts.map(([u, v]) => `${r1(cx(u))} ${r1(cy(v))}`).join(' L')}`, { stroke: C.teal, w: 2.2 });
    if (i < 2) {
      b += R(cx(0.78), 100, cx(1) - cx(0.78) + 4, 98, 'none', { rx: 4, stroke: C.slate, sw: 1.2, dash: '3 3' });
      b += L(x + 218, 150, x + 244, 150, { stroke: C.slate, w: 2, arrow: 'td' });
    }
    b += T(x + 16, 236, a, { size: 12, fill: C.muted }) + T(x + 16, 254, c, { size: 12, fill: C.muted });
  });
  b += T(24, 308, 'Start with the longest timeframe: it gives the context.', { size: 13.5, weight: 700, fill: C.redText });
  b += T(24, 330, 'A buy signal on a 5-minute chart against a clear weekly downtrend is a very different situation.', { size: 12, fill: C.muted });
  write('J', 'top-down-timeframes.svg', doc(W, H, b, 'Reading a chart top-down, as an illustration: the weekly chart gives the context, the long-term trend and the major highs and lows; the daily chart shows the structure, the nearest support and resistance zones; the hourly chart shows detail around a level, only if your plan needs it. Start with the longest timeframe: it gives the context. A buy signal on a 5-minute chart against a clear weekly downtrend is a very different situation', defs));
}

console.log(`Wrote ${files.length} images:\n  ${files.join('\n  ')}`);
