/* node testes/cartas.test.js — confere o baralho inteiro */
for (const f of ['cartas', 'texto']) require('../js/' + f + '.js');
const { CARTAS, BARALHOS, texto } = NP;
const erros = [], vistas = new Map();
for (const c of CARTAS) {
  const diz = m => erros.push(`${c.w}: ${m}`);
  if (c.no.length !== 5) diz(`tem ${c.no.length} proibidas`);
  if (c.dicas.length !== 3) diz(`tem ${c.dicas.length} dicas`);
  if (new Set(c.no.map(texto.norm)).size !== c.no.length) diz('proibida repetida');
  if (c.no.some(n => texto.norm(n) === texto.norm(c.w))) diz('a própria palavra está nas proibidas');
  for (const d of c.dicas) { const i = texto.flagra(d, c); if (i >= 0) diz(`dica "${d}" fala "${i === 5 ? c.w : c.no[i]}"`); }
  if (!texto.acertou(c.w, c.w) || !texto.acertou('acho que é ' + c.w.toLowerCase() + '?', c.w)) diz('palpite certo não é aceito');
  const k = texto.norm(c.w); if (vistas.has(k)) diz('carta repetida'); vistas.set(k, 1);
}
for (const [k, b] of Object.entries(BARALHOS)) console.log(b.nome.padEnd(22), b.cartas.length);
console.log(erros.length ? erros.join('\n') : `ok: ${CARTAS.length} cartas`);
process.exitCode = erros.length ? 1 : 0;
