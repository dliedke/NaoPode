/* node --test testes/lingua.test.js — tradução completa e língua no convite */
const { readFileSync, readdirSync } = require('node:fs'), { join } = require('node:path');
for (const f of ['lingua', 'cartas', 'cartas-en', 'texto', 'motor']) require('../js/' + f + '.js');
const { test } = require('node:test'), ok = require('node:assert');
const { lingua, tr } = NP, raiz = join(__dirname, '..'), le = f => readFileSync(join(raiz, f), 'utf8');

const arquivos = [...readdirSync(join(raiz, 'js')).filter(f => f !== 'lingua.js').map(f => 'js/' + f), 'mesa.html'];
const usados = new Set(NP.TIMES);
for (const f of arquivos) for (const [, txt] of le(f).matchAll(/\btrh?\('((?:[^'\\]|\\.)*)'/g)) usados.add(txt.replace(/\\(.)/g, '$1'));
const campos = s => [...s.matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort();

test('todo texto de tela tem tradução, e nenhuma tradução sobrou', () => {
  ok.ok(usados.size > 150);
  for (const [l, dic] of Object.entries(lingua.TRADUCOES)) if (dic) {
    ok.deepEqual([...usados].filter(x => !Object.hasOwn(dic, x)), [], `falta em ${l}`);
    ok.deepEqual(Object.keys(dic).filter(x => !usados.has(x)), [], `sobra em ${l}`);
    for (const [a, b] of Object.entries(dic)) { ok.ok(b.trim(), a); ok.deepEqual(campos(b), campos(a), a); }
  }
});

test('nenhuma tela escapou da tradução', () => {
  const soltos = [];
  for (const f of ['js/tela.js', 'js/app.js', 'js/efeitos.js', 'js/bonecos.js', 'mesa.html']) {
    const corpo = le(f).replace(/\/\*[\s\S]*?\*\//g, '').replace(/<!--[\s\S]*?-->/g, '').replace(/^[\s\S]*<body>/, '').replace(/\btrh?\('(?:[^'\\]|\\.)*'/g, 'tr(');
    corpo.split('\n').forEach((linha, i) => { if (/[ãõçáéêíóúâôà]/i.test(linha)) soltos.push(`${f}: ${linha.trim().slice(0, 120)}`); });
  }
  ok.deepEqual(soltos, []);
});

test('troca os campos sem interpretar o que veio de fora', () => {
  lingua.usa('en');
  ok.equal(tr('Tirar {nome}', { nome: '$& {n}' }), 'Remove $& {n}');
  lingua.usa('pt');
  ok.equal(tr('Tirar {nome}', { nome: 'Zé' }), 'Tirar Zé');
  ok.equal(lingua.usa('constructor'), 'pt', 'língua que não existe é ignorada');
});

test('a língua vem no link', () => {
  ok.deepEqual(lingua.doLink('#ABCDE-en'), { cod: 'ABCDE', lingua: 'en' });
  ok.deepEqual(lingua.doLink('#ABCDE'), { cod: 'ABCDE', lingua: 'pt' }, 'convite antigo é em português');
  ok.deepEqual(lingua.doLink('#-en'), { cod: '', lingua: 'en' });
  ok.deepEqual(lingua.doLink('#ABCDE-xx'), { cod: 'ABCDE', lingua: 'pt' });
  ok.equal(lingua.doLink('').lingua, null);
});

test('sem link nem escolha, vale a língua do aparelho', () => {
  ok.equal(lingua.doAparelho(['pt-BR', 'en-US']), 'pt');
  ok.equal(lingua.doAparelho(['en-US', 'pt-PT']), 'pt');
  ok.equal(lingua.doAparelho(['en-GB']), 'en');
  ok.equal(lingua.doAparelho([]), 'pt');
});

test('cada língua de fora tem sua porta de entrada, e as regras aceitam todas', () => {
  ok.deepEqual(NP.OPCOES.lang, Object.keys(lingua.LINGUAS));
  for (const [l, { pasta }] of Object.entries(lingua.LINGUAS)) if (pasta) {
    const html = le(pasta + 'index.html');
    ok.match(html, new RegExp(`'-${l}'`));
    ok.ok(html.includes('property="og:title"'));
  }
});
