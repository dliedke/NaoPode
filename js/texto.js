/* Comparação de palavras: decide se uma frase contém palavra proibida e se um palpite acertou. */
(() => {
const NP = globalThis.NP = globalThis.NP || {};

const norm = s => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, ' ').trim();
const PARADAS = new Set(('a o as os um uma uns umas de do da dos das no na nos nas em e ou que se por pra para pro com sem ao aos ' +
  'eh ser foi era isso isto esse essa este esta aquele aquela aquilo ele ela eles elas voce vc eu tu me te seu sua meu minha ' +
  'mais muito mas nao sim quando quem qual onde como tem ter tipo assim sabe coisa gente faz fazer vai vem esta estao sao bem').split(' '));
const palavras = s => norm(s).split(' ').filter(Boolean);
const fortes = s => palavras(s).filter(p => p.length > 2 && !PARADAS.has(p));

/* "praias" → "praia"; "flores" → "flor"; "aviões" → "aviao" */
const singular = p => p.length < 4 ? p
  : p.replace(/(oes|aes)$/, 'ao').replace(/ns$/, 'm').replace(/([rz])es$/, '$1').replace(/([aeiou])is$/, '$1l').replace(/s$/, '');
/* radical curto pra pegar parentes: "pescar" ~ "pescaria", "gelado" ~ "gelada" */
const radical = p => singular(p).replace(/(ar|er|ir|or|a|e|o)$/, '');

function parente(dita, proibida) {
  if (dita === proibida || singular(dita) === singular(proibida)) return true;
  const r = radical(proibida);
  return r.length >= 4 && dita.startsWith(r) && dita.length - r.length <= 4;
}

/* a frase contém o termo (inteiro, plural ou derivado)? */
function contem(frase, termo) {
  const f = palavras(frase), t = palavras(termo);
  if (!t.length) return false;
  if (t.length === 1) return f.some(p => parente(p, t[0]));
  for (let i = 0; i + t.length <= f.length; i++)
    if (t.every((x, k) => singular(f[i + k]) === singular(x))) return true;
  return false;
}

/* devolve o índice da palavra proibida dita (0–4), 5 se falou a própria palavra da carta, ou -1 */
function flagra(frase, carta) {
  if (contem(frase, carta.w)) return 5;
  if (fortes(carta.w).some(p => p.length > 3 && contem(frase, p))) return 5;
  return carta.no.findIndex(n => contem(frase, n));
}

function distancia(a, b) {
  let ant = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++)
      cur[j] = Math.min(ant[j] + 1, cur[j - 1] + 1, ant[j - 1] + (a[i - 1] !== b[j - 1]));
    ant = cur;
  }
  return ant[b.length];
}

function acertou(palpite, alvo) {
  const p = palavras(palpite).filter(x => !PARADAS.has(x)).map(singular);
  const t = palavras(alvo).filter(x => !PARADAS.has(x)).map(singular);
  if (!t.length || !p.length) return norm(palpite) === norm(alvo);
  const junto = t.join('');
  const folga = junto.length >= 8 ? 2 : junto.length >= 5 ? 1 : 0;
  for (let i = 0; i < p.length; i++)
    for (let n = 1; n <= t.length + 1 && i + n <= p.length; n++) {
      const pedaco = p.slice(i, i + n).join('');
      if (pedaco === junto || (folga && pedaco[0] === junto[0] && distancia(pedaco, junto) <= folga)) return true;
    }
  return false;
}

const limpa = (s, max) => String(s ?? '').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);

NP.texto = { norm, palavras, fortes, contem, flagra, acertou, limpa };
})();
