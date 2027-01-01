/* node --test testes/sala.test.js — a partida sobrevive quando a página some */
const guardado = new Map();
globalThis.localStorage = new Proxy({
  getItem: k => guardado.get(k) ?? null, setItem: (k, x) => void guardado.set(k, String(x)), removeItem: k => void guardado.delete(k)
}, { ownKeys: () => [...guardado.keys()], getOwnPropertyDescriptor: (_, k) => guardado.has(k) ? { enumerable: true, configurable: true, value: guardado.get(k) } : undefined });
globalThis.document = { hidden: false };
for (const f of ['lingua', 'cartas', 'cartas-en', 'texto', 'motor', 'robos', 'sala']) require('../js/' + f + '.js');
const { test, beforeEach, afterEach, mock } = require('node:test'), ok = require('node:assert');
const { Sala, cofre, VALE } = NP;

/* rede de mentira: todo mundo no mesmo processo; "cai" tira o aparelho do ar */
let fios = new Set(), abertas = [];
function rede() {
  const canais = new Set(), r = { ligados: 1, aoReceber() {}, aoMudar() {}, vivo: () => !r.caiu, ouve: (...c) => c.forEach(x => canais.add(x)), larga: c => canais.delete(c),
    manda(c, d) { if (!r.caiu) for (const o of fios) if (o !== r && !o.caiu && o.canais.has(c)) o.aoReceber(c, JSON.parse(JSON.stringify(d))); }, fecha() { fios.delete(r); }, canais };
  fios.add(r); return r;
}
const aparelho = (id, name, mais) => { const s = new Sala({ codigo: 'ABCDE', eu: { id, name, av: [0, 0, 0, 0, 0] }, rede: rede(), aba: 'aba' + id, ...mais }); abertas.push(s); return s; };
const treino = () => { const s = new Sala({ codigo: 'TREINO', eu: { id: 'euzinho', name: 'Ana', av: [0, 0, 0, 0, 0] }, rede: null }); abertas.push(s); return s; };
/* a página morreu sem avisar ninguém */
const morre = s => { clearInterval(s.relogio); s.rede?.fecha(); };
const passa = ms => { for (; ms > 0; ms -= 200) mock.timers.tick(200); };
/* ninguém com o jogo aberto: o tempo só passa */
const depois = ms => mock.timers.setTime(Date.now() + ms);

beforeEach(() => { guardado.clear(); fios = new Set(); abertas = []; document.hidden = false; mock.timers.enable({ apis: ['setInterval', 'Date'], now: 1e12 }); });
afterEach(() => { abertas.forEach(s => clearInterval(s.relogio)); mock.timers.reset(); });

function treinando() {
  const s = treino(); s.cria('pt'); s.age({ a: 'fill' }); s.age({ a: 'start' });
  s.motor.S.turn.giver = 'euzinho'; s.age({ a: 'begin' }); passa(4000);
  ok.equal(s.v.phase, 'play');
  return s;
}

test('treino continua de onde parou, com o tempo que faltava', () => {
  const s = treinando(); s.age({ a: 'clue', t: 'hum' }); passa(10000); s.salva();
  const falta = s.motor.resta(), carta = s.motor.S.turn.card; morre(s);
  depois(20 * 60e3);
  const n = treino(); n.retoma(cofre.pega('TREINO'));
  ok.equal(n.v.phase, 'play'); ok.equal(n.motor.S.turn.card, carta);
  ok.ok(Math.abs(n.motor.resta() - falta) < 500, `${n.motor.resta()} / ${falta}`);
});

test('treino fica parado enquanto a pessoa está em outra aba', () => {
  const s = treinando(), falta = s.motor.resta(), falas = s.motor.S.turn.fn;
  document.hidden = true; passa(5 * 60e3); document.hidden = false; passa(200);
  ok.equal(s.motor.S.phase, 'play'); ok.equal(s.motor.S.turn.fn, falas);
  ok.ok(falta - s.motor.resta() < 500); ok.ok(Math.abs(s.v.turn.left - falta) < 500, 'a tela mostra o tempo certo');
});

test('treino fechado enquanto estava escondido também não perde tempo', () => {
  const s = treinando(), falta = s.motor.resta();
  document.hidden = true; passa(5 * 60e3); s.salva(); morre(s); document.hidden = false;
  const n = treino(); n.retoma(cofre.pega('TREINO'));
  ok.ok(Math.abs(n.motor.resta() - falta) < 500, `${n.motor.resta()} / ${falta}`);
});

test('dono sozinho na sala volta pra ela', () => {
  const s = aparelho('donoooo', 'Ana'); s.cria('en'); s.age({ a: 'fill' }); passa(400); morre(s);
  depois(60 * 60e3);
  const n = aparelho('donoooo', 'Ana'); n.retoma(cofre.pega('ABCDE')); passa(3000);
  ok.ok(n.anfitriao); ok.equal(n.v.cfg.lang, 'en'); ok.equal(n.v.players.length, 4); ok.equal(n.v.players[0].name, 'Ana');
});

test('dono que volta com a rede lenta não atropela quem assumiu', () => {
  const a = aparelho('donoooo', 'Ana'); a.cria('pt');
  const b = aparelho('zbiazinha', 'Bia'); b.entra(); passa(1000); ok.equal(b.v.players.length, 2);
  morre(a); passa(20000); ok.ok(b.anfitriao, 'Bia assumiu');
  b.age({ a: 'cfg', k: 'turns', v: 6 }); passa(400);
  const n = aparelho('donoooo', 'Ana'); n.rede.caiu = true; n.retoma(cofre.pega('ABCDE')); passa(5000);
  ok.ok(!n.anfitriao, 'sem rede, espera'); n.rede.caiu = false; passa(4000);
  ok.ok(!n.anfitriao); ok.ok(b.anfitriao); ok.equal(n.v.cfg.turns, 6); ok.equal(n.v.players.length, 2); ok.ok(n.v.players.every(p => p.on));
});

test('convidada que volta com a mesma aba é a mesma pessoa', () => {
  const a = aparelho('donoooo', 'Ana'); a.cria('pt');
  const b = aparelho('zbiazinha', 'Bia'); b.entra(); passa(1000); morre(b);
  const n = aparelho('zbiazinha', 'Bia'); n.entra(); passa(1000);
  ok.equal(n.v.players.length, 2); ok.equal(a.v.players.length, 2);
});

test('sair de propósito, passar do prazo ou ser mesa de teste não deixa partida guardada', () => {
  const s = treinando(); ok.ok(cofre.pega('TREINO')); s.sai(); ok.equal(guardado.size, 0);
  const t = treinando(); morre(t); depois(VALE + 1000); ok.equal(cofre.pega('TREINO'), null);
  guardado.set('np:som', '{}'); cofre.limpa(); ok.deepEqual([...guardado.keys()], ['np:som']);
  const m = aparelho('mesa000', 'Ana', { guarda: false }); m.cria('pt'); passa(400); ok.deepEqual([...guardado.keys()], ['np:som']);
});
