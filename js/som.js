/* Sons e música feitos na hora com WebAudio, sem nenhum arquivo de áudio. */
(() => {
const NP = globalThis.NP = globalThis.NP || {};
let ctx, geral, busMus, ruidoBuf, palmasBuf;
/* narra: null = automático (um aparelho só por sala); true ou false = a pessoa escolheu no menu */
const pref = { som: true, musica: true, voz: true, narra: null, luz: true, vibra: true };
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
    const sr = ctx.sampleRate;
    ruidoBuf = ctx.createBuffer(1, sr, sr);
    const d = ruidoBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    /* uma plateia inteira batendo palma, já misturada: sai bem mais barato que tocar palma por palma */
    palmasBuf = ctx.createBuffer(1, Math.round(sr * 2.6), sr);
    const p = palmasBuf.getChannelData(0), tam = Math.round(sr * .018);
    for (let k = 0; k < 230; k++) {
      const ini = Math.floor(Math.random() * (p.length - tam)), v = .12 + Math.random() * .3;
      for (let i = 0; i < tam; i++) p[ini + i] += (Math.random() * 2 - 1) * v * Math.exp(-i / (tam * .22));
    }
    setInterval(agenda, 60);
  }
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
}
for (const ev of ['pointerdown', 'keydown', 'touchend']) globalThis.addEventListener?.(ev, liga, { passive: true });

/* ---------- instrumentos ---------- */
/* segura: de 0 a 1, quanto da duração a nota fica cheia antes de sumir */
function envelope(g, t, dur, vol, segura = 0) {
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .008);
  if (segura) g.gain.setValueAtTime(vol, t + Math.max(.01, dur * segura));
  g.gain.exponentialRampToValueAtTime(.0008, t + dur);
}
function tom(f, em = 0, dur = .15, { tipo = 'triangle', vol = .25, ate = f, segura, treme, bus = geral, quando } = {}) {
  const t = quando ?? ctx.currentTime + em, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = tipo; o.frequency.setValueAtTime(f, t); if (ate !== f) o.frequency.exponentialRampToValueAtTime(ate, t + dur);
  if (treme) { const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = treme[0]; lg.gain.value = treme[1]; l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + dur + .03); }
  envelope(g, t, dur, vol, segura);
  o.connect(g).connect(bus); o.start(t); o.stop(t + dur + .03);
}
function ruido(em = 0, dur = .1, { vol = .2, f = 3000, ate = f, tipo = 'bandpass', q = 1, segura, bus = geral, quando } = {}) {
  const t = quando ?? ctx.currentTime + em, s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = ruidoBuf; s.loop = true; fl.type = tipo; fl.Q.value = q;
  fl.frequency.setValueAtTime(f, t); fl.frequency.exponentialRampToValueAtTime(ate, t + dur);
  envelope(g, t, dur, vol, segura);
  s.connect(fl).connect(g).connect(bus); s.start(t, Math.random() * .5); s.stop(t + dur + .03);
}
/* garganta de mentira: um dente de serra passando pelos dois formantes de cada vogal */
const VOGAIS = { a: [820, 1300], e: [480, 1900], i: [310, 2300], o: [480, 880], u: [330, 740] };
function canta(f, vogal, em = 0, dur = .2, { vol = .3, ate = f, para = vogal, segura = .6, treme } = {}) {
  const t = ctx.currentTime + em, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = 'sawtooth'; o.frequency.setValueAtTime(f, t); if (ate !== f) o.frequency.exponentialRampToValueAtTime(ate, t + dur);
  if (treme) { const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = treme[0]; lg.gain.value = treme[1]; l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + dur + .03); }
  envelope(g, t, dur, vol, segura);
  [0, 1].forEach(i => {
    const fl = ctx.createBiquadFilter(); fl.type = 'bandpass'; fl.Q.value = i ? 9 : 6;
    fl.frequency.setValueAtTime(VOGAIS[vogal][i], t); fl.frequency.linearRampToValueAtTime(VOGAIS[para][i], t + dur);
    o.connect(fl).connect(g);
  });
  g.connect(geral); o.start(t); o.stop(t + dur + .03);
}
/* várias gargantas desafinadas juntas viram torcida */
function coro(vogal, em, dur, { f = 190, ate = f, para, vol = .12, n = 7 } = {}) {
  for (let i = 0; i < n; i++) {
    const k = .72 + Math.random() * .75;
    canta(f * k, vogal, em + Math.random() * .12, dur * (.8 + Math.random() * .25), { ate: ate * k, para, vol, segura: .5 });
  }
  ruido(em, dur, { f: VOGAIS[vogal][0], vol: vol * .7, q: .8, segura: .4 });
}
function palmas(em, dur, vol = .5) {
  const t = ctx.currentTime + em, s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = palmasBuf; fl.type = 'bandpass'; fl.frequency.value = 1500; fl.Q.value = .5;
  envelope(g, t, dur, vol, .45);
  s.connect(fl).connect(g).connect(geral); s.start(t, Math.random() * Math.max(0, 2.5 - dur)); s.stop(t + dur + .03);
}
const apita = (em, dur, vol = .13) => tom(2350, em, dur, { tipo: 'sine', vol, segura: .85, treme: [30, 170] });
const tambor = (em, vol = .5) => { tom(150, em, .2, { tipo: 'sine', vol, ate: 52 }); ruido(em, .06, { f: 1800, vol: vol * .4 }); };

/* ---------- a mesa de som ---------- */
const SONS = {
  clique: () => tom(520, 0, .06, { tipo: 'square', vol: .06, ate: 700 }),
  pop: () => tom(300 + Math.random() * 300, 0, .09, { tipo: 'sine', vol: .2, ate: 1100 }),
  boing: () => { tom(170, 0, .5, { tipo: 'sine', vol: .34, ate: 360, treme: [17, 70] }); tom(340, 0, .3, { vol: .09, ate: 720, treme: [17, 120] }); },
  entra: () => { tom(330, 0, .1, { ate: 500 }); tom(660, .07, .14, { ate: 880 }); tom(1320, .16, .2, { vol: .1 }); },
  abre: () => { [392, 523, 659, 784].forEach((f, i) => { tom(f, i * .11, .2, { tipo: 'square', vol: .1 }); tom(f / 2, i * .11, .2); }); tom(1047, .46, .6, { tipo: 'square', vol: .11, segura: .5 }); ruido(.46, .8, { f: 7500, vol: .12, tipo: 'highpass' }); palmas(.4, 1.3, .8); },
  /* cada acerto seguido sobe um semitom */
  ok: (n = 1) => {
    const k = 2 ** ((Math.min(n, 9) - 1) / 12);
    [523, 659, 784, 1047].forEach((f, i) => tom(f * k, i * .06, .22, { vol: .22 }));
    tom(1976 * k, .24, .07, { tipo: 'square', vol: .06 }); tom(2637 * k, .3, .3, { tipo: 'square', vol: .06 });
    ruido(.18, .25, { f: 7000, vol: .06 });
  },
  corneta: () => [[0, .13], [.17, .13], [.34, .62]].forEach(([t, d]) => { for (const f of [311, 392, 466, 470]) tom(f, t, d, { tipo: 'sawtooth', vol: .1, segura: .8, ate: d > .5 ? f * .97 : f }); }),
  torcida: () => { coro('e', 0, 1.5, { f: 210, ate: 270 }); palmas(.05, 2, 1.1); tom(900, .3, .5, { tipo: 'sine', vol: .07, ate: 2300, segura: .5 }); },
  palmas: () => palmas(0, 1.4, 1.5),
  risada: () => { const f = 200 + Math.random() * 120; [0, 1, 2, 3, 4, 5].forEach(i => { canta(f * (1.25 - i * .06), 'a', i * .13, .1, { vol: .42, ate: f * (1.1 - i * .06) }); ruido(i * .13 - (i ? .02 : 0), .05, { f: 1500, vol: .06 }); }); },
  grito: () => canta(520, 'a', 0, .9, { vol: .34, ate: 830, treme: [11, 45], segura: .7 }),
  trombone: () => [311, 294, 277, 262].forEach((f, i) => canta(f, 'o', i * .3, i > 2 ? .95 : .28, { vol: .42, para: i > 2 ? 'u' : 'a', ate: i > 2 ? f * .93 : f, treme: i > 2 ? [6, 9] : null })),
  fogo: () => { ruido(0, .7, { f: 300, ate: 2400, vol: 1, q: .7 }); for (let i = 0; i < 9; i++) ruido(.1 + Math.random() * .6, .02, { f: 3500 + Math.random() * 3000, vol: .5, q: 2 }); },
  /* cuíca de deboche */
  pula: () => { tom(310, 0, .13, { tipo: 'sawtooth', vol: .1, ate: 640 }); tom(600, .14, .24, { tipo: 'sawtooth', vol: .1, ate: 230 }); ruido(0, .22, { f: 800, ate: 4000, vol: .14, q: 2 }); },
  freia: () => { tom(980, 0, .5, { tipo: 'sawtooth', ate: 90, vol: .16 }); ruido(0, .35, { f: 2600, ate: 600, vol: .18, q: 4 }); for (let i = 0; i < 4; i++) tom(i % 2 ? 660 : 880, .4 + i * .24, .24, { vol: .13, segura: .85 }); },
  /* ba-dum-tss */
  badum: () => { tambor(0, .4); tambor(.15, .5); ruido(.32, .7, { f: 6500, vol: .22, tipo: 'highpass' }); },
  buzina: () => {
    for (const f of [116, 123, 174, 233]) { tom(f, 0, .5, { tipo: 'sawtooth', vol: .2 }); tom(f, .56, .95, { tipo: 'sawtooth', vol: .22, ate: f * .92 }); }
    ruido(0, .3, { f: 500, vol: .3 });
    tom(60, .56, .5, { tipo: 'sine', vol: .5, ate: 35 });
    ruido(.56, .5, { f: 2200, ate: 160, vol: .4, tipo: 'lowpass' });
    coro('u', .9, 1.1, { f: 200, ate: 140, vol: .1 });
  },
  tique: () => tom(1250, 0, .045, { tipo: 'square', vol: .07 }),
  tiqueForte: () => { tom(1500, 0, .07, { tipo: 'square', vol: .14 }); tom(750, .11, .06, { tipo: 'square', vol: .08 }); tom(64, 0, .16, { tipo: 'sine', vol: .5, ate: 44 }); tom(58, .22, .18, { tipo: 'sine', vol: .36, ate: 40 }); },
  gongo: () => { for (const [f, v] of [[98, .4], [147, .2], [233, .16], [311, .1]]) tom(f, 0, 1.8, { tipo: 'sine', vol: v, ate: f * .97 }); ruido(0, .5, { f: 1500, ate: 300, vol: .2 }); apita(.1, .2); apita(.36, .55); },
  /* 3, 2, 1: falta = quantos ainda vêm */
  conta: (falta = 1) => { const f = 330 * 2 ** ((3 - falta) * 3 / 12); tom(f, 0, .22, { tipo: 'square', vol: .13 }); tambor(0, .5); },
  vai: () => { tom(880, 0, .5, { tipo: 'square', vol: .13 }); tom(1318, 0, .5, { vol: .14 }); apita(0, .1); apita(.15, .4); tambor(0, .5); },
  vez: () => { [392, 523, 659].forEach((f, i) => tom(f, i * .09, .2, { vol: .2 })); tom(784, .27, .35, { vol: .2 }); tambor(.27, .3); },
  rufo: (dur = 1.8) => { for (let t = 0; t < dur; t += .042) ruido(t, .06, { f: 1500 + Math.random() * 500, vol: .07 + .22 * t / dur, q: .8 }); tom(55, 0, dur, { tipo: 'sine', vol: .25, ate: 85, segura: .9 }); },
  fanfarra: () => {
    [[523, 0], [523, .14], [523, .28], [698, .42], [659, .7], [698, .84], [784, .98], [1047, 1.2]].forEach(([f, t], i) => { tom(f, t, i > 6 ? 1 : .26, { tipo: 'square', vol: .13 }); tom(f / 2, t, .3, { vol: .2 }); });
    ruido(0, 1.1, { f: 6000, vol: .24, tipo: 'highpass' }); tambor(0, .6); tambor(1.2, .6); ruido(1.2, 1.2, { f: 6000, vol: .2, tipo: 'highpass' });
  },
  foguete: () => tom(420, 0, .5, { tipo: 'sine', vol: .05, ate: 1700, segura: .6 }),
  estoura: () => { ruido(0, .5, { f: 900, ate: 90, vol: .9, tipo: 'lowpass' }); for (let i = 0; i < 6; i++) ruido(.1 + Math.random() * .4, .025, { f: 5000 + Math.random() * 2500, vol: .25, q: 3 }); },
  alerta: () => { tom(700, 0, .12, { vol: .2 }); tom(930, .1, .16, { vol: .2 }); }
};
function toca(n, ...x) {
  if (!pref.som || mudo || !ctx || !Object.hasOwn(SONS, n)) return;
  const vai = () => { try { SONS[n](...x); } catch {} };
  if (ctx.state === 'running') return vai();
  /* o primeiro toque na tela acabou de acordar o áudio: espera um tiquinho em vez de engolir o som */
  const em = performance.now();
  ctx.resume().then(() => performance.now() - em < 300 && vai()).catch(() => {});
}
/* fala enrolada, uma sílaba por vogal: quebra o galho onde o navegador não tem voz em português. Devolve a duração em ms */
function balbucia(txt, altura = 1) {
  if (!pref.som || mudo || !ctx || ctx.state !== 'running') return 0;
  const v = (NP.texto.norm(txt).match(/[aeiou]/g) || ['a']).slice(0, 16), f = 100 + altura * 110;
  v.forEach((x, i) => { const k = f * (.9 + Math.random() * .3); canta(k, x, i * .1, .1, { vol: .4, ate: k * (.92 + Math.random() * .16), para: v[i + 1] || x }); });
  return v.length * 100 + 80;
}

/* ---------- batucada: surdo, tamborim, agogô, cavaquinho e um baixo. O clima muda com a tela ---------- */
let clima = null, passo = 0, prox = 0, baixa = false;
const BAIXO = [[110, 0, 0, 110, 0, 0, 165, 0, 0, 0, 110, 0, 131, 0, 147, 0], [98, 0, 0, 98, 0, 0, 147, 0, 0, 0, 98, 0, 123, 0, 131, 0]];
const TAMB = [1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 0], AGOGO = [880, 0, 0, 880, 0, 660, 0, 0, 880, 0, 660, 0, 660, 0, 0, 0];
const MELO = [[440, 0, 0, 523, 0, 0, 659, 0, 587, 0, 523, 0, 0, 440, 0, 0], [392, 0, 0, 494, 0, 0, 587, 0, 659, 0, 587, 0, 494, 0, 0, 0]];
const CAVACO = [1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0], ACORDE = [[440, 523, 659], [392, 494, 587]];
function agenda() {
  if (!clima || !pref.musica || mudo || ctx.state !== 'running') { prox = 0; return; }
  if (!prox) { prox = ctx.currentTime + .1; passo = 0; }
  const d = 60 / clima.bpm / 4;
  while (prox < ctx.currentTime + .22) {
    const i = passo % 16, comp = Math.floor(passo / 16), q = prox, b = { bus: busMus, quando: q }, h = Math.floor(comp / 2) % 2;
    if (i === 4 || i === 12) tom(62, 0, .3, { ...b, tipo: 'sine', vol: i === 12 ? .75 : .45, ate: 46 });
    if (TAMB[i]) ruido(0, .045, { ...b, f: 5200, vol: i % 4 ? .1 : .17, q: 3 });
    if (clima.cheia) {
      ruido(0, .03, { ...b, f: 9000, vol: .045, tipo: 'highpass' });
      const bx = BAIXO[h][i]; if (bx) tom(bx, 0, .2, { ...b, vol: .34 });
      if (CAVACO[i]) for (const f of ACORDE[h]) tom(f, 0, .1, { ...b, vol: .05 });
      if (comp % 4 > 1 && AGOGO[i]) tom(AGOGO[i], 0, .09, { ...b, tipo: 'square', vol: .035 });
      const ml = MELO[h][i]; if (comp % 8 > 3 && ml) tom(ml, 0, .16, { ...b, tipo: 'square', vol: .045 });
      /* virada com cuíca a cada oito compassos */
      if (comp % 8 === 7 && i > 7 && i % 2 === 0) tom(i % 4 ? 330 : 560, 0, .12, { ...b, tipo: 'sawtooth', vol: .05, ate: i % 4 ? 600 : 300 });
    }
    if (i % 4 === 0) { const forte = i % 8 === 4; setTimeout(() => clima && NP.som.aoBater(forte), Math.max(0, (q - ctx.currentTime) * 1000)); }
    prox += d; passo++;
  }
}
const volume = (em = .15) => busMus?.gain.setTargetAtTime(clima ? clima.vol * (baixa ? .3 : 1) : 0, ctx.currentTime, em);
/* 'festa' nos intervalos; 'tensa' durante o turno (baixinha, pra dar pra conversar); 'campeao' no fim; null = silêncio */
function musica(tipo) {
  const c = { festa: { bpm: 104, cheia: true, vol: .34 }, tensa: { bpm: 118, cheia: false, vol: .12 }, fim: { bpm: 150, cheia: false, vol: .22 }, campeao: { bpm: 128, cheia: true, vol: .42 } }[tipo] || null;
  if (c?.bpm === clima?.bpm) return;
  clima = c;
  if (busMus) volume();
  else if (c) { const t = setInterval(() => { if (busMus) { clearInterval(t); volume(.2); } }, 200); }
}
/* alguém está falando: a música dá passagem */
function abaixa(sim) { if (baixa !== sim) { baixa = sim; volume(sim ? .05 : .3); } }

function vibra(p) { if (pref.vibra && !mudo) try { navigator.vibrate?.(p); } catch {} }
function poe(k, v) { pref[k] = v; try { localStorage.setItem('np:som', JSON.stringify(pref)); } catch {} }

NP.som = {
  toca, musica, balbucia, abaixa, vibra, poe, pref, liga, SONS: Object.keys(SONS),
  aoBater() {}, emudece() { mudo = true; }, get mudo() { return mudo; }
};
})();
