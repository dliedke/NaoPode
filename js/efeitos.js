/* Confete, cartas voando, carimbos e tremidas. */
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
  if (!rodando) { rodando = true; ant = performance.now(); requestAnimationFrame(quadro); }
}
let ant = 0;
function quadro(t) {
  const k = Math.min(3, (t - ant) / 16.7); ant = t;
  cx.clearRect(0, 0, innerWidth, innerHeight);
  pecas = pecas.filter(p => (p.vida -= k) > 0 && p.y < innerHeight + 30);
  for (const p of pecas) {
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
function acerto(palavra, meu) {
  confete(innerWidth / 2, innerHeight * .42, meu ? 90 : 45, meu ? 13 : 9);
  solta(`<b>${esc(palavra)}</b>`, 'grita ok', 1100);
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
    if (n > 0) { solta(`<b>${n}</b>`, 'conta', 900); NP.som.toca('conta'); NP.som.vibra(30); n--; setTimeout(vai, 1000); }
  };
  vai();
}

function naoPode({ said, w, acusador, culpado, boneco }) {
  const d = solta(`<div class="raios"></div><div class="np-cena">
    <div class="np-boneco">${boneco}</div>
    <div class="np-carimbo">NÃO PODE!</div>
    <p class="np-dita">“${esc(said)}”</p>
    <p class="np-quem">${esc(acusador)} flagrou ${esc(culpado)} na carta ${esc(w)}</p></div>`, 'naopode', 3400);
  d.onclick = () => d.remove();
  treme(true); NP.som.toca('buzina'); NP.som.vibra([180, 60, 380]);
}

let reagindo = 0;
function emoji(e, x) {
  if (reagindo > 24) return;
  reagindo++;
  const d = solta(esc(e), 'emoji', 2300);
  d.style.left = (x ?? 8 + Math.random() * 84) + '%';
  d.style.setProperty('--v', (Math.random() * 60 - 30) + 'px');
  setTimeout(() => reagindo--, 2300);
}
let chuva;
function festa(cores) {
  paraFesta();
  const b = () => { confete(Math.random() * innerWidth, innerHeight * (.15 + Math.random() * .3), 46, 9, cores); };
  b(); chuva = setInterval(b, 650); setTimeout(paraFesta, 9000);
}
function paraFesta() { clearInterval(chuva); }

NP.fx = { prepara, confete, cartaVoa, acerto, aviso, treme, contagem, naoPode, emoji, festa, paraFesta };
})();
