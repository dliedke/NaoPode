/* Confete, fogos, brasas, cartas voando, carimbos e tremidas. */
(() => {
const NP = globalThis.NP = globalThis.NP || {};
const calmo = matchMedia('(prefers-reduced-motion: reduce)');
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
let cv, cx, pecas = [], rodando = false;

function prepara() {
  cv = $('#confete'); cx = cv.getContext('2d');
  const mede = () => { const d = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * d; cv.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); };
  addEventListener('resize', mede); mede();
}
const CORES = ['#ffc21a', '#18bfae', '#ef2b41', '#ffffff', '#ff7ac6', '#8f7bff'];
function confete(x = innerWidth / 2, y = innerHeight / 2, n = 60, forca = 11, cores = CORES) {
  if (calmo.matches) return;
  for (let i = 0; i < n && pecas.length < 420; i++) {
    const a = Math.random() * Math.PI * 2, v = forca * (.35 + Math.random() * .8);
    pecas.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - forca * .55, w: 6 + Math.random() * 8, h: 5 + Math.random() * 9, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: cores[i % cores.length], bola: i % 4 === 0, vida: 90 + Math.random() * 50 });
  }
  anima();
}
function anima() { if (!rodando) { rodando = true; ant = performance.now(); requestAnimationFrame(quadro); } }
/* faísca: risco de luz que segue a própria velocidade. peso < 0 sobe */
function faisca(x, y, vx, vy, c, vida, { w = 3, peso = .12 } = {}) { if (pecas.length < 620) pecas.push({ faisca: true, x, y, vx, vy, c, w, peso, vida, total: vida }); }
function estrelada(x, y, n = 26, forca = 6, cores = CORES) {
  if (!NP.luz.acesa()) return;
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + Math.random() * .2, v = forca * (.6 + Math.random() * .5); faisca(x, y, Math.cos(a) * v, Math.sin(a) * v, cores[i % cores.length], 34 + Math.random() * 22); }
  anima();
}
/* foguete que sobe e estoura */
function fogos(cores = CORES, som = true) {
  if (!NP.luz.acesa()) return;
  const x = innerWidth * (.12 + Math.random() * .76), alvo = innerHeight * (.1 + Math.random() * .32), voo = 32;
  pecas.push({ faisca: true, x, y: innerHeight, vx: (Math.random() - .5) * 1.5, vy: -(innerHeight - alvo) / voo, c: '#fff', w: 4, peso: 0, vida: voo, total: voo, fixa: true,
    fim(p) { const c = [cores[Math.floor(Math.random() * cores.length)], '#fff']; estrelada(p.x, p.y, 34, 8, c); estrelada(p.x, p.y, 18, 4, c); som && NP.som.toca('estoura'); } });
  som && NP.som.toca('foguete'); anima();
}
/* brasas subindo da beirada enquanto o time está embalado */
let fogueira;
function brasas(liga) {
  clearInterval(fogueira); fogueira = null;
  if (liga) fogueira = setInterval(() => {
    if (document.hidden) return;
    for (let i = 0; i < 2; i++) faisca(Math.random() * innerWidth, innerHeight + 4, (Math.random() - .5) * 1.6, -3 - Math.random() * 4, ['#ff5a1f', '#ef2b41', '#fff3b0'][Math.floor(Math.random() * 3)], 46 + Math.random() * 40, { w: 3 + Math.random() * 3, peso: -.02 });
    anima();
  }, 90);
}
let ant = 0;
function quadro(t) {
  const k = Math.min(3, (t - ant) / 16.7); ant = t;
  cx.clearRect(0, 0, innerWidth, innerHeight);
  const acabou = [];
  pecas = pecas.filter(p => { const vive = (p.vida -= k) > 0 && p.y < innerHeight + 30; if (!vive && p.fim) acabou.push(p); return vive; });
  for (const p of acabou) p.fim(p);
  for (const p of pecas) {
    if (p.faisca) {
      if (!p.fixa) { p.vx *= .96 ** k; p.vy = p.vy * .96 ** k + p.peso * k; }
      p.x += p.vx * k; p.y += p.vy * k;
      cx.globalAlpha = Math.min(1, p.vida / p.total * 1.6); cx.strokeStyle = p.c; cx.lineWidth = p.w; cx.lineCap = 'round';
      cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x - p.vx * 2.4, p.y - p.vy * 2.4); cx.stroke(); cx.globalAlpha = 1;
      continue;
    }
    p.vx *= .985 ** k; p.vy = p.vy * .985 ** k + .32 * k; p.x += p.vx * k; p.y += p.vy * k; p.r += p.vr * k;
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.globalAlpha = Math.min(1, p.vida / 25); cx.fillStyle = p.c;
    if (p.bola) { cx.beginPath(); cx.arc(0, 0, p.w / 2, 0, 7); cx.fill(); } else cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 1.7)) + 1);
    cx.restore();
  }
  if (pecas.length) requestAnimationFrame(quadro); else { rodando = false; cx.clearRect(0, 0, innerWidth, innerHeight); }
}

const camada = () => $('#fx');
function solta(html, cls, ms) {
  const d = document.createElement('div'); d.className = cls; d.innerHTML = html;
  camada().append(d); setTimeout(() => d.remove(), ms);
  return d;
}

/* a carta da mesa sai voando: 1 = acertou (direita), -1 = pulou (esquerda) */
function cartaVoa(lado) {
  const c = $('.carta:not(.verso)'); if (!c || calmo.matches) return;
  const r = c.getBoundingClientRect(), k = c.cloneNode(true);
  Object.assign(k.style, { position: 'fixed', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', margin: 0, animation: 'none' });
  camada().append(k);
  k.animate([
    { transform: 'none', opacity: 1 },
    { transform: `translate(${lado * 30}px,-26px) rotate(${lado * -4}deg) scale(1.04)`, opacity: 1, offset: .25 },
    { transform: `translate(${lado * innerWidth * .9}px,${lado > 0 ? -innerHeight * .5 : 60}px) rotate(${lado * 32}deg) scale(.7)`, opacity: 1 }
  ], { duration: 520, easing: 'cubic-bezier(.5,0,.8,.6)' }).onfinish = () => k.remove();
}
/* seguidas: quantos acertos o time emendou; embalo: o que gritar quando passa de um */
function acerto(palavra, meu, time, seguidas = 1, embalo = '') {
  const quente = Math.min(seguidas, 6);
  confete(innerWidth / 2, innerHeight * .42, (meu ? 80 : 40) + quente * 12, (meu ? 12 : 9) + quente * .6);
  solta(`<b>${esc(palavra)}</b>${embalo ? `<em>${esc(embalo)}</em>` : ''}`, 'grita ok', 1300);
  NP.luz.clarao(quente > 2 ? '#ff9f1c' : '#eaffd0', 560, meu ? .85 : .5);
  if (quente > 2) estrelada(innerWidth / 2, innerHeight * .42, 20 + quente * 5, 9, ['#ef2b41', '#ff5a1f', '#fff', '#8f7bff']);
  ponto(time);
}
/* o pontinho sai do meio da tela e cai no placar */
function ponto(time) {
  const alvo = $('.pt.t' + time + ' b'); if (!alvo || calmo.matches) return;
  const r = alvo.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, d = solta('+1', 'maisum', 1100);
  d.animate([
    { transform: `translate(${innerWidth / 2}px,${innerHeight * .74}px) translate(-50%,-50%) scale(.3)`, opacity: 0 },
    { transform: `translate(${innerWidth / 2}px,${innerHeight * .74}px) translate(-50%,-50%) scale(1.5)`, opacity: 1, offset: .3 },
    { transform: `translate(${x}px,${y}px) translate(-50%,-50%) scale(.6)`, opacity: 1 }
  ], { duration: 780, easing: 'cubic-bezier(.4,0,.6,1)', fill: 'forwards' }).onfinish = () => { d.remove(); estrelada(x, y, 14, 4, ['#fff', '#ef2b41', '#8f7bff']); };
}
function aviso(txt, cls = '') { solta(`<b>${esc(txt)}</b>`, 'grita ' + cls, 1500); }

function treme(forte) {
  if (calmo.matches) return;
  const a = forte ? 14 : 6;
  $('#app').animate([0, 1, -1, .8, -.7, .4, -.2, 0].map((k, i) => ({ transform: `translate(${k * a}px,${(i % 2 ? -k : k) * a * .6}px)` })), { duration: forte ? 520 : 260 });
}

function contagem(ms = 3000) {
  let n = Math.ceil(ms / 1000);
  const vai = () => {
    if (n > 0) { solta(`<b>${n}</b>`, 'conta', 900); NP.som.toca('conta', n); NP.som.vibra(30); NP.luz.clarao('#fff', 600, .55); n--; setTimeout(vai, 1000); }
  };
  vai();
}

function naoPode({ said, w, acusador, culpado, boneco }) {
  const d = solta(`<div class="raios"></div><div class="np-cena">
    <div class="np-boneco">${boneco}</div>
    <div class="np-carimbo">${NP.tr('NÃO PODE!')}</div>
    <p class="np-dita">“${esc(said)}”</p>
    <p class="np-quem">${esc(NP.tr('{a} flagrou {b} na carta {w}', { a: acusador, b: culpado, w }))}</p></div>`, 'naopode', 3400);
  d.onclick = () => d.remove();
  treme(true); NP.som.toca('buzina'); NP.som.vibra([180, 60, 380]);
}

/* apaga a luz, rufa o tambor e só então conta quem ganhou */
let segredo = null;
function suspense(ms, revela) {
  largaSuspense();
  const d = solta('<i class="canhao"></i><i class="canhao"></i><i class="canhao"></i><b>' + NP.tr('E deu...') + '</b>', 'suspense', ms + 400);
  segredo = { d, t: setTimeout(() => { segredo = null; d.remove(); NP.luz.clarao('#fff', 900, 1); revela(); }, ms) };
}
function largaSuspense() { if (segredo) { clearTimeout(segredo.t); segredo.d.remove(); segredo = null; } }

let reagindo = 0;
function emoji(e, x) {
  if (reagindo > 24) return;
  reagindo++;
  const d = solta(esc(e), 'emoji', 2300);
  d.style.left = (x ?? 8 + Math.random() * 84) + '%';
  d.style.setProperty('--v', (Math.random() * 60 - 30) + 'px');
  setTimeout(() => reagindo--, 2300);
}
/* a plateia se manifesta sozinha: alguns emojis de uma vez */
function torcida(emojis, n = 4) { for (let i = 0; i < n; i++) setTimeout(() => emoji(emojis[i % emojis.length]), i * 140); }

let chuva, fimFesta;
function festa(cores) {
  paraFesta();
  let n = 0;
  const b = () => { confete(Math.random() * innerWidth, innerHeight * (.15 + Math.random() * .3), 40, 9, cores); if (n++ % 2 === 0 && !document.hidden) fogos(cores, n < 10); };
  b(); chuva = setInterval(b, 650); fimFesta = setTimeout(paraFesta, 11000);
}
function paraFesta() { clearInterval(chuva); clearTimeout(fimFesta); largaSuspense(); }

NP.fx = { prepara, confete, estrelada, brasas, cartaVoa, acerto, aviso, treme, contagem, naoPode, suspense, emSuspense: () => !!segredo, emoji, torcida, festa, paraFesta };
})();
