/**
 * Original topic illustrations (120×120), one per learning-path topic. Drawn in the brand colours
 * (blue, snow white, dark blue) with exactly one red detail each: the owner's "breakthrough" colour.
 * Colours come from the --ill-* variables in global.css, so every picture has a light and a dark version.
 * Decorative only: rendered with aria-hidden by TopicArt.astro.
 */
const blob = '<circle cx="60" cy="62" r="50" fill="var(--ill-blob)"/>';
const ink = 'var(--ill-ink)';
const sky = 'var(--ill-sky)';
const paper = 'var(--ill-paper)';
const soft = 'var(--ill-soft)';
const red = 'var(--ill-red)';
const line = `stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"`;
const pin = (x: number, y: number, fill: string) =>
  `<path d="M${x} ${y} C${x} ${y} ${x - 8} ${y - 9} ${x - 8} ${y - 15} A8 8 0 0 1 ${x + 8} ${y - 15} C${x + 8} ${y - 9} ${x} ${y} ${x} ${y} Z" fill="${fill}" ${line}/><circle cx="${x}" cy="${y - 15}" r="3" fill="${paper}"/>`;

export const TOPIC_ART: Record<string, string> = {
  // A · Foundations of Stocks: a company as a pie, your slice pulled out; a share certificate behind.
  A: `${blob}
    <rect x="22" y="30" width="46" height="34" rx="4" fill="${paper}" ${line} transform="rotate(-8 45 47)"/>
    <line x1="30" y1="40" x2="56" y2="36" stroke="${soft}" stroke-width="3" stroke-linecap="round"/>
    <line x1="31" y1="48" x2="50" y2="45" stroke="${soft}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="64" cy="70" r="28" fill="${paper}" ${line}/>
    <path d="M64 70 L64 42 A28 28 0 0 1 88.2 56 Z" fill="${sky}" ${line}/>
    <path d="M64 70 L36.4 74.9 A28 28 0 0 1 64 42 Z" fill="${soft}" ${line}/>
    <path d="M71 66 L95.2 52 A28 28 0 0 1 92 80 Z" fill="${red}" ${line}/>`,

  // B · How Stocks Are Made: a company building with a red flag on listing day.
  B: `${blob}
    <rect x="30" y="50" width="60" height="44" rx="3" fill="${paper}" ${line}/>
    <path d="M26 52 L60 30 L94 52 Z" fill="${sky}" ${line}/>
    <rect x="38" y="60" width="10" height="10" rx="1.5" fill="${soft}"/>
    <rect x="55" y="60" width="10" height="10" rx="1.5" fill="${soft}"/>
    <rect x="72" y="60" width="10" height="10" rx="1.5" fill="${soft}"/>
    <rect x="38" y="77" width="10" height="10" rx="1.5" fill="${soft}"/>
    <rect x="72" y="77" width="10" height="10" rx="1.5" fill="${soft}"/>
    <rect x="54" y="76" width="12" height="18" rx="2" fill="${sky}" ${line}/>
    <line x1="60" y1="31" x2="60" y2="12" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M60 12 L79 16.5 L60 21 Z" fill="${red}"/>`,

  // C · Types of Stocks & Related Securities: a fan of different certificates, one with a red seal.
  C: `${blob}
    <rect x="24" y="38" width="56" height="40" rx="5" fill="${soft}" ${line} transform="rotate(-12 52 58)"/>
    <rect x="30" y="40" width="56" height="40" rx="5" fill="${sky}" ${line} transform="rotate(-4 58 60)"/>
    <g transform="rotate(6 66 64)">
      <rect x="38" y="44" width="56" height="40" rx="5" fill="${paper}" ${line}/>
      <line x1="46" y1="56" x2="76" y2="56" stroke="${soft}" stroke-width="3" stroke-linecap="round"/>
      <line x1="46" y1="64" x2="66" y2="64" stroke="${soft}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="83" cy="74" r="7" fill="${red}"/>
    </g>`,

  // D · Market Structure: an exchange building with columns and a red frieze.
  D: `${blob}
    <path d="M24 46 L60 26 L96 46 Z" fill="${sky}" ${line}/>
    <rect x="26" y="46" width="68" height="8" fill="${red}" ${line}/>
    <rect x="30" y="54" width="8" height="32" fill="${paper}" ${line}/>
    <rect x="43" y="54" width="8" height="32" fill="${paper}" ${line}/>
    <rect x="56" y="54" width="8" height="32" fill="${paper}" ${line}/>
    <rect x="69" y="54" width="8" height="32" fill="${paper}" ${line}/>
    <rect x="82" y="54" width="8" height="32" fill="${paper}" ${line}/>
    <rect x="22" y="86" width="76" height="6" rx="1" fill="${soft}" ${line}/>
    <rect x="18" y="92" width="84" height="6" rx="1" fill="${paper}" ${line}/>`,

  // E · Trading Times & Sessions: a clock in front of the world, with a red second hand.
  E: `${blob}
    <circle cx="78" cy="44" r="24" fill="${sky}"/>
    <path d="M58 40 Q78 34 98 40 M56 50 Q78 56 100 50 M78 20 Q66 44 78 68 M78 20 Q90 44 78 68" fill="none" stroke="${paper}" stroke-width="2" opacity=".85"/>
    <circle cx="50" cy="72" r="28" fill="${paper}" ${line}/>
    <g stroke="${ink}" stroke-width="2.5" stroke-linecap="round">
      <line x1="50" y1="48" x2="50" y2="52"/><line x1="74" y1="72" x2="70" y2="72"/><line x1="50" y1="96" x2="50" y2="92"/><line x1="26" y1="72" x2="30" y2="72"/>
      <line x1="50" y1="72" x2="50" y2="57"/><line x1="50" y1="72" x2="61" y2="77"/>
    </g>
    <line x1="50" y1="72" x2="38" y2="86" stroke="${red}" stroke-width="2" stroke-linecap="round"/>
    <circle cx="50" cy="72" r="3" fill="${red}"/>`,

  // F · Brokers, Accounts & Orders: a phone with a chart and a red order button.
  F: `${blob}
    <circle cx="28" cy="80" r="11" fill="${sky}" ${line}/>
    <circle cx="28" cy="80" r="5.5" fill="none" stroke="${paper}" stroke-width="2"/>
    <rect x="42" y="18" width="42" height="80" rx="8" fill="${paper}" ${line}/>
    <rect x="47" y="28" width="32" height="56" rx="3" fill="var(--ill-blob)"/>
    <polyline points="50,60 57,53 63,56 70,44 76,40" fill="none" stroke="${sky}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="50" y="68" width="26" height="9" rx="4.5" fill="${red}"/>
    <line x1="58" y1="23" x2="68" y2="23" stroke="${ink}" stroke-width="2" stroke-linecap="round"/>`,

  // G · How You Make (and Lose) Money: growing coin stacks and a red growth curve.
  G: `${blob}
    <rect x="24" y="78" width="20" height="16" rx="3" fill="${sky}" ${line}/>
    <rect x="50" y="64" width="20" height="30" rx="3" fill="${sky}" ${line}/>
    <rect x="76" y="46" width="20" height="48" rx="3" fill="${sky}" ${line}/>
    <g stroke="${paper}" stroke-width="2" opacity=".9">
      <line x1="27" y1="86" x2="41" y2="86"/><line x1="53" y1="72" x2="67" y2="72"/><line x1="53" y1="80" x2="67" y2="80"/><line x1="53" y1="88" x2="67" y2="88"/>
      <line x1="79" y1="54" x2="93" y2="54"/><line x1="79" y1="62" x2="93" y2="62"/><line x1="79" y1="70" x2="93" y2="70"/><line x1="79" y1="78" x2="93" y2="78"/><line x1="79" y1="86" x2="93" y2="86"/>
    </g>
    <path d="M24 66 Q50 54 78 30" fill="none" stroke="${red}" stroke-width="4" stroke-linecap="round"/>
    <path d="M68 28 L80 28.5 L77 40" fill="none" stroke="${red}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,

  // H · Indexes, ETFs & Funds: a basket full of shares, one red.
  H: `${blob}
    <circle cx="42" cy="50" r="10" fill="${sky}" ${line}/>
    <circle cx="60" cy="44" r="10" fill="${paper}" ${line}/>
    <circle cx="78" cy="50" r="10" fill="${soft}" ${line}/>
    <circle cx="52" cy="34" r="8" fill="${red}"/>
    <circle cx="70" cy="32" r="8" fill="${sky}" ${line}/>
    <path d="M28 58 L92 58 L84 94 L36 94 Z" fill="${sky}" ${line}/>
    <g stroke="${paper}" stroke-width="2" opacity=".85"><line x1="46" y1="60" x2="48" y2="92"/><line x1="60" y1="60" x2="60" y2="92"/><line x1="74" y1="60" x2="72" y2="92"/><line x1="32" y1="76" x2="88" y2="76"/></g>
    <rect x="24" y="54" width="72" height="8" rx="4" fill="${paper}" ${line}/>`,

  // U · Other Asset Classes: a house with a red roof, a bond and a gold bar.
  U: `${blob}
    <rect x="66" y="30" width="28" height="36" rx="3" fill="${paper}" ${line}/>
    <line x1="72" y1="40" x2="88" y2="40" stroke="${soft}" stroke-width="3" stroke-linecap="round"/>
    <line x1="72" y1="48" x2="84" y2="48" stroke="${soft}" stroke-width="3" stroke-linecap="round"/>
    <line x1="72" y1="56" x2="86" y2="56" stroke="${soft}" stroke-width="3" stroke-linecap="round"/>
    <path d="M22 62 L42 44 L62 62 Z" fill="${red}" ${line}/>
    <rect x="26" y="62" width="32" height="28" fill="${paper}" ${line}/>
    <rect x="38" y="72" width="9" height="18" fill="${sky}" ${line}/>
    <path d="M64 94 L70 78 L94 78 L100 94 Z" fill="${sky}" ${line}/>
    <line x1="74" y1="84" x2="88" y2="84" stroke="${paper}" stroke-width="2" stroke-linecap="round"/>`,

  // I · Fundamental Analysis & Valuation: a company report, one figure circled in red.
  I: `${blob}
    <rect x="28" y="20" width="56" height="78" rx="5" fill="${paper}" ${line}/>
    <line x1="36" y1="32" x2="66" y2="32" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>
    <line x1="36" y1="42" x2="74" y2="42" stroke="${soft}" stroke-width="3" stroke-linecap="round"/>
    <line x1="36" y1="50" x2="64" y2="50" stroke="${soft}" stroke-width="3" stroke-linecap="round"/>
    <rect x="37" y="74" width="7" height="14" rx="1.5" fill="${sky}"/>
    <rect x="48" y="66" width="7" height="22" rx="1.5" fill="${sky}"/>
    <rect x="59" y="60" width="7" height="28" rx="1.5" fill="${sky}"/>
    <rect x="70" y="70" width="7" height="18" rx="1.5" fill="${sky}"/>
    <line x1="34" y1="88" x2="80" y2="88" stroke="${ink}" stroke-width="2" stroke-linecap="round"/>
    <circle cx="62.5" cy="59" r="10" fill="none" stroke="${red}" stroke-width="3"/>`,

  // J · Technical Analysis & Chart Reading: a chart under a magnifying glass with a red handle.
  J: `${blob}
    <rect x="18" y="28" width="70" height="56" rx="6" fill="${paper}" ${line}/>
    <g stroke="${soft}" stroke-width="1.5"><line x1="24" y1="44" x2="82" y2="44"/><line x1="24" y1="58" x2="82" y2="58"/><line x1="24" y1="72" x2="82" y2="72"/></g>
    <g stroke="${sky}" stroke-width="2"><line x1="32" y1="60" x2="32" y2="76"/><line x1="44" y1="52" x2="44" y2="70"/><line x1="56" y1="46" x2="56" y2="64"/><line x1="68" y1="36" x2="68" y2="56"/></g>
    <rect x="29" y="64" width="6" height="8" rx="1" fill="${paper}" stroke="${sky}" stroke-width="2"/>
    <rect x="41" y="55" width="6" height="11" rx="1" fill="${sky}"/>
    <rect x="53" y="49" width="6" height="11" rx="1" fill="${sky}"/>
    <rect x="65" y="40" width="6" height="12" rx="1" fill="${sky}"/>
    <circle cx="74" cy="80" r="15" fill="${paper}" fill-opacity=".55" stroke="${ink}" stroke-width="3.5"/>
    <line x1="85" y1="91" x2="100" y2="106" stroke="${red}" stroke-width="7" stroke-linecap="round"/>`,

  // K · Market Cycles, Crashes & History: ups and downs over time, and an hourglass with red sand.
  K: `${blob}
    <path d="M22 86 L32 62 L45 71 L58 42 L70 76 L84 62 L100 52 L94 96 L28 96 Z" fill="${soft}"/>
    <polyline points="22,86 32,62 45,71 58,42 70,76 84,62 100,52" fill="none" stroke="${sky}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="70" y="58" width="28" height="5" rx="2" fill="${ink}"/>
    <rect x="70" y="97" width="28" height="5" rx="2" fill="${ink}"/>
    <path d="M74 63 L94 63 L84 80 L94 97 L74 97 L84 80 Z" fill="${paper}" ${line}/>
    <path d="M78 67 L90 67 L84 75 Z" fill="${red}"/>
    <path d="M77 97 L91 97 L84 88 Z" fill="${red}"/>`,

  // L · Macroeconomics & the Market: an interest-rate gauge with a red needle.
  L: `${blob}
    <path d="M24 80 A36 36 0 0 1 96 80" fill="none" stroke="${soft}" stroke-width="12"/>
    <path d="M24 80 A36 36 0 0 1 49 45.7" fill="none" stroke="${sky}" stroke-width="12"/>
    <line x1="60" y1="80" x2="80" y2="54" stroke="${red}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="60" cy="80" r="6" fill="${ink}"/>
    <circle cx="51" cy="94" r="3.5" fill="none" stroke="${ink}" stroke-width="2.5"/>
    <circle cx="69" cy="104" r="3.5" fill="none" stroke="${ink}" stroke-width="2.5"/>
    <line x1="70" y1="92" x2="50" y2="106" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/>`,

  // M · Investing Strategies & Portfolios: a target with an arrow in the middle, red fletching.
  M: `${blob}
    <circle cx="56" cy="66" r="34" fill="${paper}" ${line}/>
    <circle cx="56" cy="66" r="24" fill="${sky}"/>
    <circle cx="56" cy="66" r="14" fill="${paper}"/>
    <circle cx="56" cy="66" r="5" fill="${ink}"/>
    <line x1="56" y1="66" x2="92" y2="32" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>
    <path d="M88 36 L100 22 M84 32 L96 18" stroke="${red}" stroke-width="4" stroke-linecap="round"/>`,

  // N · Trading Styles, Leverage & Derivatives: a lever where a small red weight lifts a big box.
  N: `${blob}
    <line x1="38" y1="94" x2="82" y2="94" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M52 94 L68 94 L60 78 Z" fill="${sky}" ${line}/>
    <line x1="20" y1="66" x2="100" y2="90" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>
    <rect x="18" y="38" width="28" height="26" rx="3" fill="${paper}" ${line} transform="rotate(16.7 32 51)"/>
    <line x1="25" y1="48" x2="39" y2="52" stroke="${soft}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="93" cy="80" r="8" fill="${red}"/>`,

  // O · Psychology & Behavioural Finance: a head with a red heart: feelings drive decisions.
  O: `${blob}
    <path d="M44 100 L44 86 C34 81 29 70 31 58 C33 40 47 29 64 31 C81 33 90 46 87 61 L93 71 L87 73 L87 81 C87 87 81 89 75 87 L73 100 Z" fill="${sky}" ${line}/>
    <path d="M58 66 C49 59 45 54 49 49 C52 45 57 47 58 51 C59 47 64 45 67 49 C71 54 67 59 58 66 Z" fill="${red}"/>
    <circle cx="96" cy="40" r="3" fill="${paper}" ${line}/>
    <circle cx="101" cy="29" r="4.5" fill="${paper}" ${line}/>`,

  // P · Risk Management: an umbrella over savings in the rain, with a red handle.
  P: `${blob}
    <g stroke="${soft}" stroke-width="3" stroke-linecap="round"><line x1="30" y1="20" x2="27" y2="28"/><line x1="44" y1="14" x2="41" y2="22"/><line x1="80" y1="14" x2="77" y2="22"/><line x1="94" y1="22" x2="91" y2="30"/></g>
    <line x1="60" y1="34" x2="60" y2="28" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>
    <path d="M22 64 A38 30 0 0 1 98 64 Q89 58 79 64 Q70 58 60 64 Q50 58 41 64 Q31 58 22 64 Z" fill="${sky}" ${line}/>
    <line x1="60" y1="64" x2="60" y2="92" stroke="${ink}" stroke-width="3"/>
    <path d="M60 92 Q60 100 53 100 Q48 100 48 95" fill="none" stroke="${red}" stroke-width="4" stroke-linecap="round"/>
    <rect x="68" y="84" width="22" height="7" rx="3" fill="${paper}" ${line}/>
    <rect x="68" y="77" width="22" height="7" rx="3" fill="${paper}" ${line}/>`,

  // Q · Taxes: a receipt with a percent sign and a red stamp.
  Q: `${blob}
    <path d="M32 18 L86 18 L86 96 L80 91 L74 96 L68 91 L62 96 L56 91 L50 96 L44 91 L38 96 L32 91 Z" fill="${paper}" ${line}/>
    <line x1="40" y1="30" x2="74" y2="30" stroke="${soft}" stroke-width="3" stroke-linecap="round"/>
    <line x1="40" y1="38" x2="64" y2="38" stroke="${soft}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="48" cy="54" r="5" fill="none" stroke="${sky}" stroke-width="3.5"/>
    <circle cx="68" cy="74" r="5" fill="none" stroke="${sky}" stroke-width="3.5"/>
    <line x1="70" y1="50" x2="46" y2="78" stroke="${sky}" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="86" cy="80" r="12" fill="none" stroke="${red}" stroke-width="3"/>
    <circle cx="86" cy="80" r="6" fill="none" stroke="${red}" stroke-width="2"/>`,

  // R · Regulation, Law & Ethics: balanced scales with a red pivot.
  R: `${blob}
    <line x1="60" y1="32" x2="60" y2="88" stroke="${ink}" stroke-width="3.5"/>
    <rect x="44" y="88" width="32" height="7" rx="2" fill="${sky}" ${line}/>
    <line x1="28" y1="40" x2="92" y2="40" stroke="${ink}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M28 40 L18 64 M28 40 L38 64 M92 40 L82 64 M92 40 L102 64" stroke="${ink}" stroke-width="2"/>
    <path d="M15 64 Q28 77 41 64 Z" fill="${sky}" ${line}/>
    <path d="M79 64 Q92 77 105 64 Z" fill="${paper}" ${line}/>
    <circle cx="60" cy="31" r="6" fill="${red}"/>`,

  // S · Stock Markets Around the World: a globe with pins; the red one is home (Austria).
  S: `${blob}
    <circle cx="60" cy="66" r="34" fill="${sky}" ${line}/>
    <path d="M28 56 Q60 48 92 56 M27 74 Q60 82 93 74 M60 32 Q44 66 60 100 M60 32 Q76 66 60 100" fill="none" stroke="${paper}" stroke-width="2" opacity=".85"/>
    ${pin(40, 74, paper)}
    ${pin(84, 82, paper)}
    ${pin(62, 52, red)}`,

  // T · Scams, Fraud & Safety: a shield with a check, and a hook with red bait to spot.
  T: `${blob}
    <path d="M46 30 L72 22 L96 30 L96 58 C96 78 82 92 72 98 C62 92 46 78 46 58 Z" fill="${sky}" ${line}/>
    <path d="M60 58 L69 67 L84 49" fill="none" stroke="${paper}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M30 14 L30 70 C30 82 44 82 44 72" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>
    <path d="M44 72 L40 66" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="30" cy="54" r="6" fill="${red}"/>`,

  // V · Corporate Actions & Company Events: a share split in two, red scissors.
  V: `${blob}
    <rect x="20" y="42" width="34" height="46" rx="5" fill="${paper}" ${line} transform="rotate(-6 37 65)"/>
    <rect x="66" y="42" width="34" height="46" rx="5" fill="${sky}" ${line} transform="rotate(6 83 65)"/>
    <line x1="60" y1="44" x2="60" y2="100" stroke="${ink}" stroke-width="2" stroke-dasharray="4 4"/>
    <line x1="53" y1="18" x2="63" y2="42" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>
    <line x1="67" y1="18" x2="57" y2="42" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="50" cy="13" r="6" fill="none" stroke="${red}" stroke-width="3.5"/>
    <circle cx="70" cy="13" r="6" fill="none" stroke="${red}" stroke-width="3.5"/>`,

  // W · Tools, Resources & Reading the News: a newspaper with a red headline and a small chart.
  W: `${blob}
    <rect x="30" y="20" width="70" height="64" rx="5" fill="${soft}" ${line}/>
    <rect x="22" y="28" width="72" height="66" rx="5" fill="${paper}" ${line}/>
    <rect x="30" y="37" width="46" height="7" rx="3.5" fill="${red}"/>
    <line x1="30" y1="54" x2="54" y2="54" stroke="${soft}" stroke-width="3" stroke-linecap="round"/>
    <line x1="30" y1="62" x2="54" y2="62" stroke="${soft}" stroke-width="3" stroke-linecap="round"/>
    <line x1="30" y1="70" x2="54" y2="70" stroke="${soft}" stroke-width="3" stroke-linecap="round"/>
    <line x1="30" y1="78" x2="48" y2="78" stroke="${soft}" stroke-width="3" stroke-linecap="round"/>
    <rect x="61" y="51" width="25" height="31" rx="3" fill="var(--ill-blob)"/>
    <polyline points="64,76 70,67 75,71 83,57" fill="none" stroke="${sky}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
};
