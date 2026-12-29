/* node testes/cartas.test.js — confere os baralhos inteiros, em português e em inglês */
for (const f of ['cartas', 'cartas-en', 'texto']) require('../js/' + f + '.js');
const { CARTAS, BARALHOS, baralhosDe } = NP;
const erros = [], vistas = new Map(), ACHO = { pt: 'acho que é ', en: 'I think it is a ' };
for (const c of CARTAS) {
  const { lang } = BARALHOS[c.cat], texto = NP.texto.em(lang), diz = m => erros.push(`${lang} ${c.w}: ${m}`);
  if (CARTAS[c.id] !== c) diz('id fora do lugar');
  if (c.no.length !== 5) diz(`tem ${c.no.length} proibidas`);
  if (c.dicas.length !== 3) diz(`tem ${c.dicas.length} dicas`);
  if ([c.w, ...c.no].some(x => !x.trim() || x !== x.trim() || x.length > 26)) diz('palavra vazia, comprida ou com espaço sobrando');
  if (new Set(c.no.map(texto.norm)).size !== c.no.length) diz('proibida repetida');
  if (c.no.some(n => texto.norm(n) === texto.norm(c.w))) diz('a própria palavra está nas proibidas');
  for (const d of c.dicas) { const i = texto.flagra(d, c); if (i >= 0) diz(`dica "${d}" fala "${i === 5 ? c.w : c.no[i]}"`); }
  if (!texto.acertou(c.w, c.w) || !texto.acertou(ACHO[lang] + c.w.toLowerCase() + '?', c.w)) diz('palpite certo não é aceito');
  for (const n of c.no) if (texto.flagra(n.toLowerCase(), c) < 0) diz(`falar "${n}" não é flagrado`);
  if (lang === 'en') for (const o of CARTAS) if (o !== c && BARALHOS[o.cat].lang === lang && texto.acertou(o.w, c.w) && !texto.contem(o.w, c.w)) diz(`aceita "${o.w}" como palpite certo`);
  const k = lang + texto.norm(c.w); if (vistas.has(k)) diz('carta repetida'); vistas.set(k, 1);
}
if (baralhosDe('pt').length !== baralhosDe('en').length) erros.push('as línguas precisam ter o mesmo número de baralhos');
for (const b of Object.values(BARALHOS)) console.log(b.lang, b.nome.padEnd(22), b.cartas.length);
console.log(erros.length ? erros.join('\n') : `ok: ${CARTAS.length} cartas`);
process.exitCode = erros.length ? 1 : 0;
