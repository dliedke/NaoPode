/* Luzes do show: clarão, chamas, moldura de neon e a batida nos raios do fundo.
   Tudo pisca devagar (menos de 3 vezes por segundo), pra não fazer mal a quem tem fotossensibilidade. */
(() => {
const NP = globalThis.NP = globalThis.NP || {};
const calmo = matchMedia('(prefers-reduced-motion: reduce)');
const caixa = () => document.querySelector('#luz');
const acesa = () => NP.som.pref.luz && !calmo.matches;

function aplica() { document.documentElement.classList.toggle('sem-luz', !NP.som.pref.luz); if (!acesa()) clima(''); }

/* '' = nada; 'fogo' = time embalado; 'perigo' = tempo acabando. A sirene do flagra mora no CSS, atrás da janela */
function clima(k) {
  if (!acesa()) k = '';
  const c = caixa(); if (!c || c.dataset.clima === k) return;
  c.dataset.clima = k;
  NP.fx.brasas(k === 'fogo');
}
let ultimo = 0;
function clarao(cor = '#fff', ms = 520, forca = .8) {
  const t = performance.now();
  if (!acesa() || t - ultimo < 350) return;
  ultimo = t;
  const c = caixa().querySelector('.clarao');
  c.style.setProperty('--cor', cor);
  c.animate([{ opacity: forca, transform: 'scale(.7)' }, { opacity: 0, transform: 'scale(1.5)' }], { duration: ms, easing: 'ease-out' });
}
/* os raios respiram com o surdo da música */
function batida(forte) {
  if (!acesa() || document.hidden) return;
  document.querySelector('.raios .pulso')?.animate([{ opacity: forte ? .6 : .28 }, { opacity: 0 }], { duration: 420, easing: 'ease-out' });
}
NP.luz = { aplica, clima, clarao, batida, acesa };
})();
