/* Vozes: a fala do próprio navegador, em fila, com uma voz pra cada boneco e outra pro narrador. */
(() => {
const NP = globalThis.NP = globalThis.NP || {};
const { som } = NP, synth = globalThis.speechSynthesis;
/* quem fala mais alto: palpite < dica < narrador no meio do show */
const PALPITE = 1, DICA = 2, SHOW = 3;
let vozes = [], doShow = null, fila = [], atual = null, vigia;

const PIADA = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|pipe organ|superstar|trinoids|whisper|wobble|zarvox)\b/i;
function acha() {
  const lingua = v => String(v.lang).replace('_', '-').toLowerCase();
  const quero = NP.lingua.LINGUAS[NP.lingua.atual].fala.toLowerCase();
  const tem = (synth?.getVoices() || []).filter(v => lingua(v).startsWith(quero.slice(0, 2)));
  /* de preferência do país certo, e nunca as de brincadeira do Mac, que cantam ou cochicham e ninguém entende */
  const boas = [v => lingua(v) === quero && !PIADA.test(v.name), v => !PIADA.test(v.name), () => true];
  vozes = boas.map(f => tem.filter(f)).find(l => l.length) || [];
  doShow = vozes.find(v => /natural|premium|enhanced|aprimorad|google/i.test(v.name)) || vozes.find(v => v.default) || vozes[0];
}
if (synth) {
  acha(); synth.addEventListener?.('voiceschanged', acha);
  /* o iPhone só solta a voz depois de uma fala pedida dentro de um toque */
  globalThis.addEventListener('pointerup', () => { if (!som.mudo && !atual) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); } }, { once: true });
}

/* a cor dá o tom, a boca dá a pressa, o formato e o enfeite escolhem a voz */
const jeito = av => ({ qual: av[0] + av[2] * 2 + av[4], tom: .55 + av[3] % 10 * .14, pressa: 1 + av[2] % 6 * .08 });
const limpaFala = t => String(t).replace(/\p{Extended_Pictographic}|\uFE0F/gu, '').replace(/\s+/g, ' ').trim().slice(0, 160);

function fala(f) {
  f.txt = limpaFala(f.txt);
  /* sem voz da língua da sala no aparelho, fica quieto */
  if (!som.pref.som || som.mudo || !f.txt || !vozes.length) return;
  f.em = performance.now();
  if (f.peso >= DICA) fila = fila.filter(x => x.peso > f.peso);
  const corta = atual && f.peso >= DICA && f.peso >= atual.peso;
  if (corta) para();
  fila.push(f);
  if (fila.length > 2) fila.splice(fila.findIndex(x => x.peso === Math.min(...fila.map(y => y.peso))), 1);
  corta ? setTimeout(anda, 60) : anda();
}
function anda() {
  if (atual) return;
  let f;
  /* o que passou da hora perdeu a graça */
  do f = fila.shift(); while (f && performance.now() - f.em > 2600);
  som.abaixa(!!f);
  if (!f) return;
  atual = f;
  const fim = () => { if (atual === f) { clearTimeout(vigia); atual = null; anda(); } };
  const j = f.av ? jeito(f.av) : null, u = f.u = new SpeechSynthesisUtterance(f.txt);
  u.voice = j ? vozes[j.qual % vozes.length] : doShow; u.lang = u.voice.lang;
  u.pitch = j ? j.tom : .95; u.rate = j ? j.pressa : 1.18; u.volume = 1;
  u.onend = u.onerror = fim;
  /* tem navegador que esquece de avisar que terminou */
  vigia = setTimeout(() => { if (atual === f) { synth.cancel(); fim(); } }, 2500 + f.txt.length * 130);
  synth.speak(u);
}
function para() { if (atual) { atual = null; clearTimeout(vigia); synth?.cancel(); } }
function cala() { fila = []; para(); som.abaixa(false); }

NP.voz = {
  PALPITE, DICA, SHOW, cala, acha, get tem() { return !!vozes.length; },
  boneco: (txt, av, peso = DICA) => fala({ txt, av, peso }),
  narrador: (txt, peso = SHOW) => fala({ txt, peso })
};
})();
