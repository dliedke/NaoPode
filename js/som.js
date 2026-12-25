/* Sons e música feitos na hora com WebAudio, sem nenhum arquivo de áudio. */
(() => {
const NP = globalThis.NP = globalThis.NP || {};
let ctx, geral, busMus, ruidoBuf;
const pref = { som: true, musica: true, voz: true, vibra: true };
try { Object.assign(pref, JSON.parse(localStorage.getItem('np:som') || '{}')); } catch {}
let mudo = false;

function liga() {
  if (mudo) return;
  if (!ctx) {
    const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    const comp = ctx.createDynamicsCompressor(); comp.connect(ctx.destination);
    geral = ctx.createGain(); geral.gain.value = 0.8; geral.connect(comp);
    busMus = ctx.createGain(); busMus.gain.value = 0; busMus.connect(comp);
    ruidoBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = ruidoBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    setInterval(agenda, 60);
  }
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
}
for (const ev of ['pointerdown', 'keydown', 'touchend']) globalThis.addEventListener?.(ev, liga, { passive: true });

function tom(f, em = 0, dur = .15, { tipo = 'triangle', vol = .25, ate = f, bus = geral, quando } = {}) {
  const t = quando ?? ctx.currentTime + em, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = tipo; o.frequency.setValueAtTime(f, t); if (ate !== f) o.frequency.exponentialRampToValueAtTime(ate, t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.0008, t + dur);
  o.connect(g).connect(bus); o.start(t); o.stop(t + dur + .03);
}
function ruido(em = 0, dur = .1, { vol = .2, f = 3000, ate = f, tipo = 'bandpass', q = 1, bus = geral, quando } = {}) {
  const t = quando ?? ctx.currentTime + em, s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = ruidoBuf; s.loop = true; fl.type = tipo; fl.Q.value = q;
  fl.frequency.setValueAtTime(f, t); fl.frequency.exponentialRampToValueAtTime(ate, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur);
  s.connect(fl).connect(g).connect(bus); s.start(t, Math.random() * .5); s.stop(t + dur + .03);
}

const SONS = {
  clique: () => tom(520, 0, .06, { tipo: 'square', vol: .06, ate: 700 }),
  entra: () => { tom(330, 0, .1, { ate: 500 }); tom(660, .07, .14, { ate: 880 }); },
  ok: () => { [523, 659, 784, 1047].forEach((f, i) => tom(f, i * .06, .22, { vol: .22 })); ruido(.18, .25, { f: 7000, vol: .06 }); },
  pula: () => { ruido(0, .22, { f: 800, ate: 4000, vol: .22, q: 2 }); tom(420, 0, .18, { ate: 180, vol: .12 }); },
  freia: () => { tom(980, 0, .5, { tipo: 'sawtooth', ate: 90, vol: .16 }); ruido(0, .35, { f: 2600, ate: 600, vol: .18, q: 4 }); },
  buzina: () => {
    for (const f of [116, 123, 174, 233]) { tom(f, 0, .5, { tipo: 'sawtooth', vol: .2 }); tom(f, .56, .95, { tipo: 'sawtooth', vol: .22, ate: f * .92 }); }
    ruido(0, .3, { f: 500, vol: .3 });
    tom(60, .56, .5, { tipo: 'sine', vol: .5, ate: 35 });
  },
  tique: () => tom(1250, 0, .045, { tipo: 'square', vol: .07 }),
  tiqueForte: () => { tom(1500, 0, .07, { tipo: 'square', vol: .14 }); tom(750, .11, .06, { tipo: 'square', vol: .08 }); },
  gongo: () => { for (const [f, v] of [[98, .4], [147, .2], [233, .16], [311, .1]]) tom(f, 0, 1.8, { tipo: 'sine', vol: v, ate: f * .97 }); ruido(0, .5, { f: 1500, ate: 300, vol: .2 }); },
  conta: () => tom(440, 0, .18, { tipo: 'square', vol: .13 }),
  vai: () => { tom(880, 0, .5, { tipo: 'square', vol: .16 }); tom(1318, 0, .5, { vol: .16 }); },
  vez: () => [392, 523, 659].forEach((f, i) => tom(f, i * .09, .2, { vol: .2 })),
  fanfarra: () => { [[523, 0], [523, .14], [523, .28], [698, .42], [659, .7], [698, .84], [784, .98], [1047, 1.2]].forEach(([f, t], i) => { tom(f, t, i > 6 ? 1 : .26, { tipo: 'square', vol: .13 }); tom(f / 2, t, .3, { vol: .2 }); }); },
  pop: () => tom(300 + Math.random() * 300, 0, .09, { tipo: 'sine', vol: .2, ate: 1100 }),
  alerta: () => { tom(700, 0, .12, { vol: .2 }); tom(930, .1, .16, { vol: .2 }); }
};
function toca(n) {
  if (!pref.som || mudo || !ctx || ctx.state !== 'running') return;
  try { SONS[n]?.(); } catch {}
}

/* batucada: surdo, tamborim, agogô e um baixo. O clima muda com a tela. */
let clima = null, passo = 0, prox = 0;
const BAIXO = [[110, 0, 0, 110, 0, 0, 165, 0, 0, 0, 110, 0, 131, 0, 147, 0], [98, 0, 0, 98, 0, 0, 147, 0, 0, 0, 98, 0, 123, 0, 131, 0]];
const TAMB = [1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 0], AGOGO = [880, 0, 0, 880, 0, 660, 0, 0, 880, 0, 660, 0, 660, 0, 0, 0];
const MELO = [[440, 0, 0, 523, 0, 0, 659, 0, 587, 0, 523, 0, 0, 440, 0, 0], [392, 0, 0, 494, 0, 0, 587, 0, 659, 0, 587, 0, 494, 0, 0, 0]];
function agenda() {
  if (!clima || !pref.musica || mudo || ctx.state !== 'running') { prox = 0; return; }
  if (!prox) { prox = ctx.currentTime + .1; passo = 0; }
  const d = 60 / clima.bpm / 4;
  while (prox < ctx.currentTime + .22) {
    const i = passo % 16, comp = Math.floor(passo / 16), q = prox, b = { bus: busMus, quando: q };
    if (i === 4 || i === 12) tom(62, 0, .3, { ...b, tipo: 'sine', vol: i === 12 ? .75 : .45, ate: 46 });
    if (TAMB[i]) ruido(0, .045, { ...b, f: 5200, vol: i % 4 ? .1 : .17, q: 3 });
    if (clima.cheia) {
      ruido(0, .03, { ...b, f: 9000, vol: .045, tipo: 'highpass' });
      const bx = BAIXO[Math.floor(comp / 2) % 2][i]; if (bx) tom(bx, 0, .2, { ...b, vol: .34 });
      if (comp % 4 > 1 && AGOGO[i]) tom(AGOGO[i], 0, .09, { ...b, tipo: 'square', vol: .035 });
      const ml = MELO[Math.floor(comp / 2) % 2][i]; if (comp % 8 > 3 && ml) tom(ml, 0, .16, { ...b, tipo: 'square', vol: .045 });
    }
    prox += d; passo++;
  }
}
/* 'festa' nos intervalos; 'tensa' durante o turno (baixinha, pra dar pra conversar); null = silêncio */
function musica(tipo) {
  const c = { festa: { bpm: 104, cheia: true, vol: .34 }, tensa: { bpm: 118, cheia: false, vol: .12 }, fim: { bpm: 150, cheia: false, vol: .22 } }[tipo] || null;
  if (c?.bpm === clima?.bpm) return;
  clima = c;
  if (busMus) busMus.gain.setTargetAtTime(c ? c.vol : 0, ctx.currentTime, .15);
  else if (c) { const t = setInterval(() => { if (busMus) { clearInterval(t); busMus.gain.setTargetAtTime(clima ? clima.vol : 0, ctx.currentTime, .2); } }, 200); }
}

let vozPt;
function achaVoz() {
  const vs = globalThis.speechSynthesis?.getVoices() || [];
  vozPt = vs.find(v => v.lang === 'pt-BR') || vs.find(v => v.lang?.startsWith('pt'));
}
if (globalThis.speechSynthesis) { achaVoz(); speechSynthesis.addEventListener?.('voiceschanged', achaVoz); }
function diz(txt, tomVoz = 1) {
  if (!pref.som || !pref.voz || mudo || !globalThis.speechSynthesis || !vozPt) return;
  const u = new SpeechSynthesisUtterance(txt);
  u.voice = vozPt; u.lang = vozPt.lang; u.rate = 1.12; u.pitch = tomVoz; u.volume = .9;
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}
const cala = () => globalThis.speechSynthesis?.cancel();
function vibra(p) { if (pref.vibra && !mudo) try { navigator.vibrate?.(p); } catch {} }
function muda(k) {
  pref[k] = !pref[k];
  if (!pref.som || !pref.voz) cala();
  try { localStorage.setItem('np:som', JSON.stringify(pref)); } catch {}
}

NP.som = { toca, musica, diz, cala, vibra, muda, pref, liga, emudece() { mudo = true; } };
})();
