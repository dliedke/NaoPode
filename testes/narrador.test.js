/* node --test testes/narrador.test.js — o que o narrador fala */
for (const f of ['lingua', 'narrador']) require('../js/' + f + '.js');
const { test: roda } = require('node:test'), ok = require('node:assert');
const { CURTAS, frase, seguidas, embalo, pontos } = NP.narrador;
/* cada teste passa pelas duas línguas */
let FRASES;
const test = (nome, fn) => { for (const l of ['pt', 'en']) roda(`${l}: ${nome}`, () => { NP.lingua.usa(l); FRASES = NP.narrador.FRASES[l]; fn(l); }); };

const DADOS = { nome: 'Dona Cotinha', time: 'Tagarelas', palavra: 'geladeira', pontos: '3 pontos', premio: 'Matraca de ouro', n: 7, a: 5, b: 3 };

test('toda frase sai com os dados no lugar', () => {
  for (const [tipo, fs] of Object.entries(FRASES)) {
    ok.ok(fs.length, tipo);
    for (const f of fs) for (const [, k] of f.matchAll(/\{(\w+)\}/g)) ok.ok(k in DADOS, `${tipo}: {${k}}`);
    for (let i = 0; i < 40; i++) ok.doesNotMatch(frase(tipo, DADOS), /[{}]|undefined/);
  }
  ok.match(frase('flagra', { nome: '$& $1', palavra: '$$' }), /\$& \$1/);
});

test('não repete a mesma frase duas vezes seguidas', () => {
  for (const [tipo, fs] of Object.entries(FRASES)) {
    let ant = null;
    for (let i = 0; i < 60; i++) { const f = frase(tipo, DADOS); if (fs.length > 1) ok.notEqual(f, ant, tipo); ant = f; }
  }
});

test('com o turno rolando ele fala rapidinho e não cita nome nem palavra', () => {
  for (const tipo of CURTAS) for (const f of FRASES[tipo]) {
    ok.ok(f.length <= 40, `${tipo} comprida: ${f}`);
    ok.doesNotMatch(f, /\{(nome|palavra|time)\}/);
  }
});

test('conta os acertos seguidos', l => {
  const log = s => [...s].map(r => ({ r: { o: 'ok', p: 'skip', f: 'foul' }[r] }));
  ok.equal(seguidas([]), 0);
  ok.equal(seguidas(log('ooo')), 3);
  ok.equal(seguidas(log('oopo')), 1);
  ok.equal(seguidas(log('oof')), 0);
  ok.equal(embalo(1), ''); ok.ok(embalo(2)); ok.equal(embalo(9), embalo(6));
  for (let n = 2; n <= 6; n++) ok.ok(FRASES['seguidas' + n], 'seguidas' + n);
  ok.deepEqual([pontos(1), pontos(2)], { pt: ['1 ponto', '2 pontos'], en: ['1 point', '2 points'] }[l]);
});

roda('as duas línguas têm os mesmos tipos de frase', () => {
  ok.deepEqual(Object.keys(NP.narrador.FRASES.en), Object.keys(NP.narrador.FRASES.pt));
});
