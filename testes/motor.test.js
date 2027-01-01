/* node testes/motor.test.js — regras do jogo e robôs, com relógio de mentira */
for (const f of ['cartas', 'cartas-en', 'texto', 'motor', 'robos']) require('../js/' + f + '.js');
const { test } = require('node:test'), ok = require('node:assert');
const { Motor, Robos, texto } = NP;

function sala(cfg = {}) {
  let t = 1e6;
  const m = Motor.novo('TESTE', 'a', () => t);
  for (const id of ['a', 'b', 'c', 'd']) m.act(id, { a: 'join', name: id, av: [0, 0, 0, 0, 0] });
  Object.assign(m.S.cfg, cfg);
  return Object.assign(m, { anda(ms) { t += ms; return m.tick(); } });
}
function jogando(cfg) {
  const m = sala(cfg);
  m.act('a', { a: 'start' });
  m.act(m.S.turn.giver, { a: 'begin' });
  m.anda(3300);
  const T = m.S.turn;
  const fiscal = m.time(1 - T.team)[0].id, adivinha = m.time(T.team).find(p => p.id !== T.giver).id;
  return { m, T, fala: T.giver, fiscal, adivinha };
}

test('só fala e fiscal enxergam a carta', () => {
  const { m, fala, fiscal, adivinha } = jogando();
  ok.ok(m.visao(fala).turn.card.no.length === 4);
  ok.deepEqual(m.visao(fiscal).turn.card, m.visao(fala).turn.card);
  const v = m.visao(adivinha);
  ok.equal(v.turn.card, null);
  ok.ok(!JSON.stringify(v).includes(JSON.stringify(m.carta(m.S.turn.card).w)));
  ok.ok(!('dicas' in m.visao(fala).turn.card));
});

test('acerto pontua, pulo gasta, carta velha é ignorada', () => {
  const { m, T, fala, adivinha } = jogando({ skips: 1 });
  const c = T.card;
  ok.equal(m.act(adivinha, { a: 'ok', c }), false);
  ok.ok(m.act(fala, { a: 'ok', c }));
  ok.equal(m.S.score[T.team], 1);
  ok.equal(m.act(fala, { a: 'ok', c }), false, 'toque duplo não pontua duas vezes');
  ok.ok(m.act(fala, { a: 'skip', c: T.card }));
  ok.equal(m.act(fala, { a: 'skip', c: T.card }), false);
});

test('NÃO PODE congela o tempo, encerra o turno e dá ponto pro fiscal', () => {
  const { m, T, fala, fiscal, adivinha } = jogando();
  m.anda(10000);
  ok.equal(m.act(adivinha, { a: 'buzz' }), false);
  ok.equal(m.act(fala, { a: 'buzz' }), false);
  ok.ok(m.act(fiscal, { a: 'buzz' }));
  const antes = m.resta();
  m.anda(5000);
  ok.equal(m.resta(), antes);
  const palavra = m.carta(T.card).no[2];
  ok.ok(m.act(fiscal, { a: 'pick', i: 2 }));
  ok.equal(m.S.phase, 'sum');
  ok.equal(T.foul.said, palavra);
  ok.equal(m.S.score[1 - T.team], 1);
  ok.equal(m.S.score[T.team], 0);
});

test('alarme falso devolve o tempo; esquecer aberto também', () => {
  const { m, fiscal } = jogando();
  m.act(fiscal, { a: 'buzz' }); const r = m.resta();
  m.act(fiscal, { a: 'unbuzz' });
  ok.equal(m.S.phase, 'play'); ok.equal(m.resta(), r);
  m.act(fiscal, { a: 'buzz' }); m.anda(15001);
  ok.equal(m.S.phase, 'play');
});

test('flagra na carta anterior tira o ponto dado', () => {
  const { m, T, fala, fiscal } = jogando();
  m.act(fala, { a: 'ok', c: T.card });
  m.act(fiscal, { a: 'buzz' });
  ok.ok(m.act(fiscal, { a: 'pick', i: 0, prev: true }));
  ok.equal(m.S.score[T.team], 0);
  ok.equal(m.S.score[1 - T.team], 1);
  ok.equal(T.log.length, 1); ok.equal(T.log[0].r, 'foul');
});

test('opção "só perde a carta" continua o turno', () => {
  const { m, T, fiscal } = jogando({ foul: 'card' });
  const c = T.card;
  m.act(fiscal, { a: 'buzz' }); m.act(fiscal, { a: 'pick', i: 5 });
  ok.equal(m.S.phase, 'play'); ok.notEqual(T.card, c); ok.ok(T.endsAt);
});

test('tempo acaba, times alternam, todo mundo fala, desempate e fim', () => {
  const m = sala({ turns: 2 });
  m.act('b', { a: 'start' }); ok.equal(m.S.phase, 'lobby', 'só o dono começa');
  m.act('a', { a: 'start' });
  const falaram = [], times = [];
  for (let i = 0; i < 4; i++) {
    const T = m.S.turn; falaram.push(T.giver); times.push(T.team);
    m.act(T.giver, { a: 'begin' }); m.anda(3300); m.anda(60001);
    ok.equal(m.S.phase, 'sum'); ok.equal(T.why, 'time');
    m.act('a', { a: 'next', n: m.S.turnNo });
  }
  ok.equal(new Set(falaram).size, 4);
  ok.ok(times[0] !== times[1] && times[0] === times[2]);
  ok.equal(m.S.phase, 'ready', 'empate continua');
  for (let i = 0; i < 2; i++) {
    const T = m.S.turn; m.act(T.giver, { a: 'begin' }); m.anda(3300);
    if (!i) m.act(T.giver, { a: 'ok', c: T.card });
    m.anda(60001); m.act('a', { a: 'next', n: m.S.turnNo });
  }
  ok.equal(m.S.phase, 'over');
  ok.ok(m.act('b', { a: 'again' })); ok.equal(m.S.phase, 'lobby');
});

test('modo digitado: palpite certo pontua e registra quem acertou', () => {
  const { m, T, fala, adivinha } = jogando({ chat: true });
  const w = m.carta(T.card).w;
  m.act(adivinha, { a: 'guess', t: 'xurumelas' }); ok.equal(m.S.score[T.team], 0);
  m.act(adivinha, { a: 'guess', t: 'é ' + w.toLowerCase() + '?' });
  ok.equal(m.S.score[T.team], 1); ok.equal(m.p(adivinha).st.hit, 1); ok.equal(m.p(fala).st.ok, 1);
});

test('flagra que ninguém viu aparece no resumo', () => {
  const { m, T, fala } = jogando({ chat: true });
  const c = m.carta(T.card);
  m.act(fala, { a: 'clue', t: 'tipo ' + c.no[1] });
  m.act(fala, { a: 'ok', c: T.card }); m.anda(60001);
  ok.deepEqual(m.visao('a').turn.missed, [{ w: c.w, said: c.no[1] }]);
});

test('quem sai no meio não trava a partida', () => {
  const { m, fala } = jogando();
  m.act(fala, { a: 'leave' });
  ok.equal(m.S.phase, 'sum');
  m.act(m.S.players[0].id, { a: 'next', n: m.S.turnNo });
  ok.equal(m.S.phase, 'ready');
});

test('a sala escolhe quantas proibidas valem em cada carta', () => {
  ok.equal(sala().S.cfg.proib, 4, 'padrão');
  for (const n of NP.OPCOES.proib) {
    const { m, T, fala, fiscal } = jogando({ proib: n, chat: true });
    const c = m.carta(T.card), vista = m.visao(fiscal).turn.card.no;
    ok.deepEqual(vista, c.no.slice(0, n));
    c.no.forEach((p, i) => {
      T.slip = null; m.act(fala, { a: 'clue', t: 'tipo ' + p });
      const vale = texto.flagra('tipo ' + p, { w: c.w, no: vista });
      ok.equal(T.slip ? T.slip.i : -1, vale); if (i < n) ok.ok(vale >= 0);
    });
    m.act(fiscal, { a: 'buzz' });
    if (n < 5) ok.equal(m.act(fiscal, { a: 'pick', i: n }), false, 'fora da regra não dá pra apontar');
    ok.ok(m.act(fiscal, { a: 'pick', i: n - 1 })); ok.equal(T.foul.said, c.no[n - 1]);
  }
});

test('só o dono muda quantas proibidas, e só antes de começar', () => {
  const m = sala();
  ok.equal(m.act('b', { a: 'cfg', k: 'proib', v: 5 }), false);
  for (const v of [0, 1, 6, '5', null]) ok.equal(m.act('a', { a: 'cfg', k: 'proib', v }), false);
  ok.ok(m.act('a', { a: 'cfg', k: 'proib', v: 5 })); ok.equal(m.visao('b').cfg.proib, 5);
  m.act('a', { a: 'start' }); ok.equal(m.act('a', { a: 'cfg', k: 'proib', v: 3 }), false);
});

test('sala guardada por versão antiga ganha o padrão das regras novas', () => {
  const S = JSON.parse(JSON.stringify(sala({ time: 90 }).S)); delete S.cfg.proib;
  const m = new Motor(S);
  ok.equal(m.S.cfg.proib, 4); ok.equal(m.S.cfg.time, 90);
});

test('carta da galera segue a regra da sala', () => {
  const no = ['corda', 'música', 'tocar', 'madeira', 'roda', 'braço'];
  for (const [proib, min] of [[2, 2], [3, 3], [4, 3], [5, 3]]) {
    const m = sala({ proib });
    ok.equal(m.act('a', { a: 'addCard', w: 'Violão', no: no.slice(0, min - 1) }), false);
    ok.ok(m.act('a', { a: 'addCard', w: 'Violão', no }));
    ok.deepEqual(m.S.custom[0].no, no.slice(0, proib));
  }
});

test('entrada maluca não derruba o motor', () => {
  const { m } = jogando();
  for (const a of [null, 1, {}, { a: 'constructor' }, { a: 'cfg', k: '__proto__', v: 1 }, { a: 'pick', i: 99 }, { a: 'team', t: 7 }, { a: 'clue', t: { x: 1 } }, { a: 'addCard', w: '<b>', no: 'x' }])
    for (const p of ['a', 'b', 'c', 'zz']) m.act(p, a);
  ok.ok(JSON.stringify(m.visao('a')));
});

test('texto: flagra e acerto', () => {
  const praia = { w: 'Praia', no: ['areia', 'mar', 'biquíni', 'onda'] };
  ok.equal(texto.flagra('pega umas ONDAS lá', praia), 3);
  ok.equal(texto.flagra('de biquini', praia), 2);
  ok.equal(texto.flagra('marcar um encontro', praia), -1);
  ok.equal(texto.flagra('as praias do sul', praia), 5);
  ok.ok(texto.acertou('mico leao dourado', 'Mico-leão-dourado'));
  ok.ok(texto.acertou('brigadero', 'Brigadeiro'));
  ok.ok(!texto.acertou('gato', 'Pato'));
  ok.ok(!texto.acertou('bolo', 'Bolo de cenoura'));
});

test('robôs jogam partidas inteiras sozinhos e os fiscais pegam os escorregões', () => {
  let acertos = 0, faltas = 0;
  for (let jogo = 0; jogo < 20; jogo++) {
    let t = 1e6, voltas = 0; const m = Motor.novo('ROBOS', 'a', () => t), r = new Robos(m);
    m.act('a', { a: 'join', name: 'a' }); m.act('a', { a: 'fill' }); m.act('a', { a: 'bot', t: 0 }); m.act('a', { a: 'bot', t: 0 });
    m.act('a', { a: 'team', t: null });
    m.act('a', { a: 'start' });
    while (m.S.phase !== 'over' && voltas++ < 40000) {
      t += 200; m.tick(); r.tick();
      if (m.S.phase === 'sum') {
        acertos += m.S.turn.log.filter(l => l.r === 'ok').length; faltas += m.S.turn.log.filter(l => l.r === 'foul').length;
        ok.deepEqual(m.S.turn.missed, []);
        m.act('a', { a: 'next', n: m.S.turnNo });
      }
    }
    ok.equal(m.S.phase, 'over');
  }
  console.log(`   20 partidas · ${acertos} acertos · ${faltas} flagras`);
  ok.ok(acertos > 80 && faltas > 10);
});

test('dicas prontas dos robôs nunca usam palavra proibida da carta', () => {
  const semPista = { pt: { w: 'Alfabeto', no: ['letra', 'começar', 'terminar'], dicas: [] }, en: { w: 'Alphabet', no: ['letter', 'start', 'end'], dicas: [] } };
  for (const lang of ['pt', 'en']) {
    const r = new Robos(sala({ lang }));
    for (const c of [...NP.CARTAS.filter(c => NP.BARALHOS[c.cat].lang === lang), semPista[lang]]) {
      const dicas = r.montaDicas(c);
      ok.ok(dicas.length);
      for (const d of dicas) ok.equal(texto.em(lang).flagra(d, c), -1, `${c.w}: ${d}`);
    }
  }
});

test('robô escorregou: gente tem 6 segundos pra flagrar antes de qualquer robô agir', () => {
  let t = 1e6, escorregoes = 0, acertos = 0;
  for (let jogo = 0; jogo < 40; jogo++) {
    const m = Motor.novo('CALMA', 'a', () => t), r = new Robos(m);
    for (const id of ['a', 'b']) { m.act(id, { a: 'join', name: id }); m.act(id, { a: 'team', t: 0 }); }
    m.act('a', { a: 'bot', t: 1 }); m.act('a', { a: 'bot', t: 1 });
    m.act('a', { a: 'start' });
    let slip = null, fn = 0;
    while (m.S.phase !== 'over' && m.S.turnNo < 6) {
      t += 200; m.tick(); r.tick();
      const T = m.S.turn;
      if (m.S.phase === 'ready' && T.team === 0) m.act(T.giver, { a: 'begin' });
      if (slip && t - slip.at < 6000) {
        ok.equal(m.S.phase, 'play'); ok.equal(T.card, slip.card); ok.equal(T.fn, fn, 'nenhum robô fala nada');
      } else slip = null;
      if (T.team === 1 && T.slip && T.slip.at === t) { slip = T.slip; fn = T.fn; escorregoes++; }
      if (m.S.phase === 'sum') { acertos += T.team === 1 ? T.log.filter(l => l.r === 'ok').length : 0; slip = null; m.act('a', { a: 'next', n: m.S.turnNo }); }
    }
  }
  console.log(`   ${escorregoes} escorregões, ${acertos} acertos dos robôs`);
  ok.ok(escorregoes > 20 && acertos > 20);
});

test('apertou logo depois da troca: a carta anterior já vem aberta', () => {
  const { m, T, fala, fiscal } = jogando();
  m.act(fiscal, { a: 'buzz' }); ok.equal(m.visao(fiscal).turn.buzz.prev, false);
  m.act(fiscal, { a: 'unbuzz' });
  m.act(fala, { a: 'ok', c: T.card }); m.anda(3000);
  m.act(fiscal, { a: 'buzz' }); ok.equal(m.visao(fiscal).turn.buzz.prev, true);
  m.act(fiscal, { a: 'unbuzz' }); m.anda(6000);
  m.act(fiscal, { a: 'buzz' }); ok.equal(m.visao(fiscal).turn.buzz.prev, false);
});

test('robô adivinha a partir de dicas de gente', () => {
  const alvo = NP.CARTAS.find(c => c.w === 'Girafa');
  const cats = Object.keys(NP.BARALHOS);
  const p = NP._palpite(alvo, ['bicho comprido da savana', 'come lá no topo das árvores'], new Set(), cats);
  console.log('   palpite pra girafa:', p);
  ok.equal(NP._palpite(alvo, ['é'], new Set(), cats), null);
});

/* ---------- línguas ---------- */
const langDe = c => NP.BARALHOS[c.cat].lang;

test('o dono troca a língua e a sala inteira vai junto, com os baralhos em par', () => {
  const m = sala();
  m.act('a', { a: 'bot', t: 0 });
  const [pt, en] = [NP.baralhosDe('pt'), NP.baralhosDe('en')], robo = () => m.S.players.find(p => p.bot).name;
  ok.equal(m.visao('b').cfg.lang, 'pt');
  ok.deepEqual(m.S.cfg.cats, pt);
  m.act('a', { a: 'cfg', k: 'cats', v: [pt[1], pt[4]] });
  ok.equal(m.act('b', { a: 'cfg', k: 'lang', v: 'en' }), false, 'só o dono troca');
  ok.equal(m.act('a', { a: 'cfg', k: 'lang', v: 'xx' }), false);
  ok.ok(m.act('a', { a: 'cfg', k: 'lang', v: 'en' }));
  ok.equal(m.visao('b').cfg.lang, 'en');
  ok.deepEqual(m.S.cfg.cats, [en[1], en[4]]);
  ok.match(robo(), /^Robot /);
  ok.equal(m.act('a', { a: 'cfg', k: 'cats', v: [pt[0]] }), false, 'baralho de outra língua não entra');
  m.act('a', { a: 'cfg', k: 'lang', v: 'pt' });
  ok.deepEqual(m.S.cfg.cats, [pt[1], pt[4]]);
  ok.match(robo(), /^Robô /);
});

test('sala criada em inglês só sorteia carta em inglês; em português, só em português', () => {
  for (const lang of ['pt', 'en']) {
    let t = 1e6;
    const m = Motor.novo('TESTE', 'a', () => t, lang);
    for (const id of ['a', 'b', 'c', 'd']) m.act(id, { a: 'join', name: id });
    m.S.cfg.skips = 99;
    m.act('a', { a: 'start' }); m.act(m.S.turn.giver, { a: 'begin' }); t += 3300; m.tick();
    for (let i = 0; i < 400; i++) { ok.equal(langDe(m.carta(m.S.turn.card)), lang); ok.ok(m.act(m.S.turn.giver, { a: 'skip', c: m.S.turn.card })); }
  }
});

test('sala guardada antes de existir inglês volta em português', () => {
  const m = sala();
  const velha = JSON.parse(JSON.stringify(m.S)); delete velha.cfg.lang;
  ok.equal(new Motor(velha).visao('a').cfg.lang, 'pt');
});

test('inglês: pega plural, passado e parente, mas não palavra que só parece', () => {
  const en = texto.em('en'), sim = 'swimming swim,swam swim,bakery bake,sunny sun,mice mouse,flies fly,cheesy cheese,driver driving,cleaner cleaning,hopping hop,witches witch,cookies cookie,teacher taught';
  for (const par of sim.split(',')) { const [a, b] = par.split(' '); ok.ok(en.contem(a, b), par); }
  for (const par of 'corner corn,party part,shower show,caring car,hoping hop,plane plan,beer bee,store story,business bus,being bee,many mane,ready read,hunger hung,movie moves,Andy and'.split(',')) { const [a, b] = par.split(' '); ok.ok(!en.contem(a, b), par); }
  ok.equal(en.flagra("it's what a baker makes", { w: 'Cake', no: ['bake', 'sweet'] }), 0);
  ok.ok(en.acertou('is it a hot-dog?', 'Hot dog'));
  ok.ok(en.acertou("valentines day", "Valentine's Day"));
  ok.ok(en.acertou('kangeroo', 'Kangaroo'), 'erro de digitação passa');
  ok.ok(!en.acertou('house', 'Horse'));
});

test('inglês: pega o parente que nenhuma regra de terminação acha', () => {
  const en = NP.texto.em('en');
  for (const par of 'hungry hunger,angry anger,curious curiosity,bored boredom,lazy laziness,patient patience,allergic allergy,married marry'.split(',')) { const [a, b] = par.split(' '); ok.ok(en.contem(a, b), par); }
});

test('português: palavra comum que só começa igual não acusa', () => {
  for (const par of 'dentro dente,contra conta,sobre sobrar,precisa preço,terceiro terça'.split(',')) { const [a, b] = par.split(' '); ok.ok(!NP.texto.contem(a, b), par); }
  for (const par of 'pescador pescar,dentes dente,contas conta,tímidos tímido'.split(',')) { const [a, b] = par.split(' '); ok.ok(NP.texto.contem(a, b), par); }
});

test('robôs jogam uma partida inteira em inglês, sem palavra em português', () => {
  let t = 1e6;
  const m = Motor.novo('TESTE', 'a', () => t, 'en'), r = new Robos(m);
  m.act('a', { a: 'join', name: 'Ann' }); m.act('a', { a: 'fill' }); m.act('a', { a: 'cfg', k: 'turns', v: 4 }); m.act('a', { a: 'start' });
  const ditas = [];
  let visto = 0, turno = -1, acertos = 0;
  for (let i = 0; i < 20000 && m.S.phase !== 'over'; i++) {
    t += 200; m.tick(); r.tick();
    const T = m.S.turn;
    if (m.S.turnNo !== turno) { turno = m.S.turnNo; visto = 0; }
    for (const f of T?.feed || []) if (f.n > visto) { visto = f.n; if (f.k === 'dica' || f.k === 'chute') ditas.push(f.t); if (f.k === 'ok') acertos++; }
    if (m.S.phase === 'ready' && T.giver === 'a') m.act('a', { a: 'begin' });
    if (m.S.phase === 'sum') m.act('a', { a: 'next', n: m.S.turnNo });
  }
  ok.equal(m.S.phase, 'over');
  ok.ok(ditas.length > 40 && acertos > 3, `${ditas.length} falas, ${acertos} acertos`);
  for (const d of ditas) ok.doesNotMatch(d, /[ãõç]|\b(letra|palavras|termina|tem|dica)\b/i);
});

test('conversa fiada de robô nunca vale como palpite certo', () => {
  for (const lang of ['pt', 'en']) for (const f of NP._falasRobo[lang].duvida) for (const c of NP.CARTAS) if (langDe(c) === lang) ok.ok(!texto.em(lang).acertou(f, c.w), `${f} / ${c.w}`);
});
