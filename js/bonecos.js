/* Desenhos: os balões de fala com cara (avatares), ícones e o mascote da capa. Tudo SVG na hora. */
(() => {
const NP = globalThis.NP = globalThis.NP || {};
const T = '#20123a';

const CORES = ['#ff6b57', '#ff9f1c', '#ffe04d', '#8ede57', '#2fd1b5', '#4bb8ff', '#8f7bff', '#ff7ac6', '#f4ede0', '#c99a6b'];
const espeto = (() => {
  const p = [];
  for (let i = 0; i < 26; i++) {
    const a = i / 26 * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 33 : 44;
    p.push(`${(50 + Math.cos(a) * r * 1.03).toFixed(1)} ${(47 + Math.sin(a) * r * .93).toFixed(1)}`);
  }
  return 'M' + p.join('L') + 'Z M34 76L22 96L48 82';
})();
const FORMAS = [
  'M50 8C77 8 94 24 94 46S77 84 50 84c-5 0-10-.6-14-1.7L20 96l3-18C12 71 6 60 6 46 6 24 23 8 50 8Z',
  'M22 10h56a16 16 0 0 1 16 16v38a16 16 0 0 1-16 16H46L26 97V80h-4A16 16 0 0 1 6 64V26a16 16 0 0 1 16-16Z',
  'M29 20a20 20 0 0 1 38-5 18 18 0 0 1 23 22 18 18 0 0 1-4 33 18 18 0 0 1-26 11 20 20 0 0 1-24 0L18 96l4-19A18 18 0 0 1 9 46 18 18 0 0 1 29 20Z',
  espeto,
  'M50 5c25 0 37 24 37 45S73 85 50 85c-4 0-7-.4-10-1.3L27 97l-1-18C17 71 13 62 13 50 13 29 25 5 50 5Z',
  'M31 11h38q4 0 6 3l18 27q2 3 .5 7L79 78q-2 4-6 4H44L25 97l2-17L7 47q-1-3 1-6l17-27q2-3 6-3Z',
  'M18 18h64a8 8 0 0 1 8 8v48a8 8 0 0 1-8 8H44L26 97V82h-8a8 8 0 0 1-8-8V26a8 8 0 0 1 8-8Z'
];
const olho = (x, y, r = 8, px = 1, py = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${T}" stroke-width="3"/><circle class="pup" cx="${x + px}" cy="${y + py}" r="${r * .48}" fill="${T}"/>`;
const OLHOS = [
  olho(36, 38) + olho(63, 38),
  olho(37, 39, 9, 0, 3) + olho(63, 39, 9, 0, 3) + `<path d="M27 37h20M53 37h20" stroke="${T}" stroke-width="6" stroke-linecap="round"/>`,
  `<path d="M28 41q8-11 16 0M56 41q8-11 16 0" fill="none" stroke="${T}" stroke-width="5" stroke-linecap="round"/>`,
  olho(50, 36, 14, 2, 1),
  olho(36, 40, 8, 2, 0) + olho(64, 40, 8, -2, 0) + `<path d="M25 26l17 6M75 26l-17 6" stroke="${T}" stroke-width="5" stroke-linecap="round"/>`,
  `<path d="M22 32h24v8a11 11 0 0 1-24 0ZM54 32h24v8a11 11 0 0 1-24 0ZM46 35h8" fill="${T}" stroke="${T}" stroke-width="3" stroke-linejoin="round"/><path d="M27 37l6-2M59 37l6-2" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`
];
const BOCAS = [
  `<path d="M33 56q17 5 34 0-2 18-17 18T33 56Z" fill="#7a1230" stroke="${T}" stroke-width="3.5" stroke-linejoin="round"/><path d="M41 69q9-7 18 0-4 4-9 4t-9-4Z" fill="#ff7b8e"/>`,
  `<path d="M32 56h36q0 15-18 15T32 56Z" fill="#fff" stroke="${T}" stroke-width="3.5" stroke-linejoin="round"/><path d="M41 57v12M50 57v14M59 57v12" stroke="${T}" stroke-width="2"/>`,
  `<ellipse cx="50" cy="63" rx="8" ry="9" fill="#7a1230" stroke="${T}" stroke-width="3.5"/>`,
  `<path d="M30 55h40v4a20 16 0 0 1-40 0Z" fill="#7a1230" stroke="${T}" stroke-width="3.5" stroke-linejoin="round"/><path d="M34 56h32v5H34Z" fill="#fff"/>`,
  `<path d="M36 64q14 7 27-5" fill="none" stroke="${T}" stroke-width="5" stroke-linecap="round"/>`,
  `<path d="M34 58q16 6 32 0" fill="none" stroke="${T}" stroke-width="5" stroke-linecap="round"/><path d="M47 62h15v8a7.5 7.5 0 0 1-15 0Z" fill="#ff7b8e" stroke="${T}" stroke-width="3"/>`
];
const ENFEITES = [
  '',
  `<path d="M22 18Q26-2 50-2t29 17l13 3q3 5-2 7L22 21Z" fill="#ef2b41" stroke="${T}" stroke-width="4" stroke-linejoin="round"/><path d="M50-2q-7 9-5 21" stroke="${T}" stroke-width="3" fill="none"/>`,
  `<path d="M50 9L28-3v22ZM50 9l22-12v22Z" fill="#ff7ac6" stroke="${T}" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="8" r="6" fill="#fff" stroke="${T}" stroke-width="3.5"/>`,
  `<path d="M34 16L52-16 67 14Q50 21 34 16Z" fill="#4bb8ff" stroke="${T}" stroke-width="4" stroke-linejoin="round"/><path d="M40 6l22 0M46-5l12 0" stroke="#fff" stroke-width="4"/><circle cx="52" cy="-16" r="5" fill="#ffe04d" stroke="${T}" stroke-width="3"/>`,
  `<path d="M10 44Q8 2 50 2t40 42" fill="none" stroke="${T}" stroke-width="7"/><rect x="1" y="34" width="14" height="25" rx="6" fill="#8f7bff" stroke="${T}" stroke-width="4"/><rect x="85" y="34" width="14" height="25" rx="6" fill="#8f7bff" stroke="${T}" stroke-width="4"/>`,
  `<path d="M27 15L23-7l15 9L50-12 62 2l15-9-4 22Q50 21 27 15Z" fill="#ffd21f" stroke="${T}" stroke-width="4" stroke-linejoin="round"/>`,
  `<path d="M50 12q-4-9 1-18" stroke="#3f9b3f" stroke-width="5" fill="none"/><g fill="#fff" stroke="${T}" stroke-width="3"><circle cx="42" cy="-9" r="6"/><circle cx="60" cy="-9" r="6"/><circle cx="51" cy="-17" r="6"/><circle cx="51" cy="-2" r="6"/></g><circle cx="51" cy="-9" r="5" fill="#ffd21f" stroke="${T}" stroke-width="2.5"/>`,
  `<path d="M50 17V0" stroke="${T}" stroke-width="5"/><circle class="antena" cx="50" cy="-4" r="7" fill="#ef2b41" stroke="${T}" stroke-width="4"/><path d="M4 40v18M96 40v18" stroke="${T}" stroke-width="7" stroke-linecap="round"/>`
];
const FITA = `<g transform="translate(50 63)" stroke="${T}" stroke-width="3" fill="#fff"><rect x="-25" y="-7" width="50" height="14" rx="2" transform="rotate(22)"/><rect x="-25" y="-7" width="50" height="14" rx="2" transform="rotate(-22)"/></g>`;

const LIMITES = [6, 6, 6, 10, 7];
const num = (v, i) => { const n = v?.[i] | 0; return n >= 0 ? n : 0; };

/* av = [forma, olhos, boca, cor, enfeite] */
function boneco(av, { fita = false } = {}) {
  const f = FORMAS[num(av, 0) % FORMAS.length], cor = CORES[num(av, 3) % CORES.length];
  return `<svg class="boneco" viewBox="-4 -24 108 126" aria-hidden="true"><path d="${f}" fill="${cor}" stroke="${T}" stroke-width="5" stroke-linejoin="round"/>` +
    `<path d="M21 36q3-12 15-17" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-linecap="round"/>` +
    `<g class="olhos">${OLHOS[num(av, 1) % OLHOS.length]}</g><g class="boca">${fita ? FITA : BOCAS[num(av, 2) % BOCAS.length]}</g>${ENFEITES[num(av, 4) % ENFEITES.length]}</svg>`;
}
const sorteiaBoneco = () => LIMITES.map(n => Math.floor(Math.random() * n));

const I = {
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  check: '<path d="M4 13l5 5L20 6"/>',
  pula: '<path d="M4 6l8 6-8 6ZM13 6l7 6-7 6Z" fill="currentColor"/>',
  proibido: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.600l12.8 12.8"/>',
  copia: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  manda: '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4Z"/>',
  dado: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9h.01M15 15h.01M15 9h.01M9 15h.01M12 12h.01" stroke-width="3"/>',
  mais: '<path d="M12 5v14M5 12h14"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  regras: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  cartas: '<rect x="4" y="6" width="11" height="15" rx="2"/><path d="M9 6V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-4"/>',
  robo: '<rect x="5" y="8" width="14" height="11" rx="2"/><path d="M12 8V4M9 13h.01M15 13h.01M3 12v4M21 12v4" /><circle cx="12" cy="3.5" r="1"/>',
  mistura: '<path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"/>',
  som: '<path d="M4 10v4h4l5 4V6l-5 4Z" fill="currentColor"/><path d="M16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>',
  volta: '<path d="M15 5l-7 7 7 7"/>',
  sai: '<path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/>',
  celular: '<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18.500h2"/>',
  coroa: '<path d="M4 18L3 7l5 4 4-7 4 7 5-4-1 11Z" fill="currentColor"/>'
};
const icone = n => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;

/* o mascote da capa: boca lacrada com a fita que leva o nome do jogo */
const mascote = () => `<svg class="mascote" viewBox="0 0 640 560" role="img" aria-label="${NP.tr('Não Pode!')}">
  <ellipse cx="330" cy="528" rx="200" ry="20" fill="#7d0a1c" opacity=".45"/>
  <g class="corpo">
    <path d="M322 26c152 0 254 88 254 218S474 462 322 462c-30 0-58-3-84-10L128 532l18-108C78 380 40 318 40 244 40 114 170 26 322 26Z" fill="#ffc21a" stroke="${T}" stroke-width="13" stroke-linejoin="round"/>
    <path d="M568 250c-3 122-104 206-246 206-30 0-58-3-84-10l-94 68 14-84c40 20 90 32 144 32 150 0 246-84 266-212Z" fill="#e89a00" opacity=".75"/>
    <path d="M88 200q14-84 98-122" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="18" stroke-linecap="round"/>
    <path d="M150 118q34-34 84-22M494 118q-34-34-84-22" fill="none" stroke="${T}" stroke-width="16" stroke-linecap="round"/>
    <circle cx="214" cy="184" r="62" fill="#fff" stroke="${T}" stroke-width="12"/><circle cx="430" cy="184" r="62" fill="#fff" stroke="${T}" stroke-width="12"/>
    <g class="pupilas"><circle cx="220" cy="192" r="27" fill="${T}"/><circle cx="424" cy="192" r="27" fill="${T}"/><circle cx="230" cy="181" r="9" fill="#fff"/><circle cx="434" cy="181" r="9" fill="#fff"/></g>
    <ellipse cx="120" cy="268" rx="34" ry="20" fill="#ff7a59" opacity=".6"/><ellipse cx="524" cy="268" rx="34" ry="20" fill="#ff7a59" opacity=".6"/>
  </g>
  <g class="fita">
    <path d="M12 306l14 12-13 14 14 14-14 14 14 14-14 14 15 14L618 372l10-16-13-12 13-14-14-13 13-14-15-13 13-14-14-10Z" fill="${T}" transform="translate(5 9)" opacity=".3"/>
    <path d="M12 300l14 12-13 14 14 14-14 14 14 14-14 14 15 14L618 366l10-16-13-12 13-14-14-13 13-14-15-13 13-14-14-10Z" fill="#fff" stroke="${T}" stroke-width="8" stroke-linejoin="round"/>
    <text x="320" y="371" text-anchor="middle" transform="rotate(-3.2 320 340)" font-family="'Lilita One',Impact,sans-serif" font-size="112" letter-spacing="${NP.lingua.atual === 'pt' ? 1 : 12}" ${NP.lingua.atual === 'pt' ? '' : 'textLength="500" lengthAdjust="spacingAndGlyphs"'} fill="#ef2b41">${NP.tr('NÃO PODE!')}</text>
  </g></svg>`;

function qr(texto) {
  const q = qrcode(0, 'M'); q.addData(texto); q.make();
  const n = q.getModuleCount(); let d = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
  return `<svg class="qr" viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges" role="img" aria-label="${NP.tr('QR code da sala')}"><path d="M-2-2h${n + 4}v${n + 4}h-${n + 4}z" fill="#fff"/><path d="${d}" fill="${T}"/></svg>`;
}

Object.assign(NP, { boneco, sorteiaBoneco, icone, mascote, qr, LIMITES_BONECO: LIMITES });
})();
