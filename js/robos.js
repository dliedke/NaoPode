/* Robôs: dão dicas, chutam palpites e fiscalizam. Rodam só no aparelho anfitrião.
   Pra adivinhar de verdade, eles procuram em qual carta do baralho as palavras digitadas mais aparecem. */
(() => {
const NP = globalThis.NP = globalThis.NP || {};
const { fortes, contem, norm, flagra } = NP.texto;
const sorteia = a => a[Math.floor(Math.random() * a.length)];
const entre = (a, b) => a + Math.random() * (b - a);

const ESCORREGA = ['é aquilo de {x}, sabe?', 'tem a ver com {x}!', 'pensa em {x}... ops', 'lembra {x}, vai!', 'quase um {x}, entende?'];
const DUVIDA = ['hmm... fala mais!', 'não faço ideia', 'dá outra dica!', 'tá difícil essa', 'é de comer?', 'é um bicho?', 'eu sabia essa...', 'repete, por favor?', 'tá na ponta da língua'];

/* saiu uma proibida e tem gente fiscalizando: os robôs ficam quietos esse tempo, pra dar pra ler e apertar o botão */
const CHANCE_FLAGRA = 6000;

let indice = null;
const raiz = p => p.length > 5 ? p.slice(0, 5) : p;
function montaIndice() {
  const df = new Map();
  const docs = NP.CARTAS.map(c => {
    const s = new Set(fortes([c.w, ...c.no, ...c.dicas].join(' ')).map(raiz));
    s.forEach(t => df.set(t, (df.get(t) || 0) + 1));
    return s;
  });
  indice = { docs, idf: t => df.has(t) ? Math.log(NP.CARTAS.length / df.get(t)) : 0 };
}

/* melhor palpite pras dicas dadas; a carta certa ganha um empurrãozinho a cada palavra nova */
function palpite(alvo, dicas, tentados, cats) {
  if (!indice) montaIndice();
  const termos = [...new Set(fortes(dicas.join(' ')).map(raiz))];
  if (!termos.length) return null;
  let melhor = null, nota = 0;
  NP.CARTAS.forEach((c, i) => {
    if (c === alvo || !cats.includes(c.cat) || tentados.has(c.id)) return;
    const n = termos.reduce((s, t) => s + (indice.docs[i].has(t) ? indice.idf(t) : 0), 0);
    if (n > nota) { nota = n; melhor = c; }
  });
  const doc = typeof alvo.id === 'number' ? indice.docs[alvo.id] : new Set(fortes(alvo.no.join(' ')).map(raiz));
  const certa = termos.reduce((s, t) => s + 1.15 + (doc.has(t) ? 3 : 0), 0);
  if (certa >= 3.2 && certa >= nota * 0.8) return alvo.w;
  return melhor && nota > 3 ? melhor.w : null;
}

class Robos {
  constructor(motor) { this.m = motor; this.zera(); }
  zera() { this.chave = null; this.carta = null; this.fila = []; }
  depois(ms, fn) { this.fila.push({ at: this.m.agora() + ms, fn }); }

  tick() {
    const m = this.m, S = m.S, T = S.turn, t = m.agora();
    if (!T || !S.players.some(p => p.bot)) return;
    const chave = S.turnNo + S.phase + T.giver;
    if (chave !== this.chave) {
      const mesmoTurno = this.chave && this.turno === S.turnNo;
      this.chave = chave; this.turno = S.turnNo; this.fila = [];
      if (!mesmoTurno) { this.carta = null; this.visto = 0; }
      this.fase(S, T);
    }
    if (S.phase === 'play') this.jogo(S, T, t);
    const agora = this.fila.filter(f => f.at <= t);
    this.fila = this.fila.filter(f => f.at > t);
    for (const f of agora) f.fn();
  }

  fase(S, T) {
    const m = this.m, g = m.p(T.giver);
    if (S.phase === 'ready' && g?.bot) this.depois(3500, () => m.act(g.id, { a: 'begin' }));
    if (S.phase === 'freeze' && m.p(T.buzz.by)?.bot) this.depois(1400, () => {
      const s = T.slip || T.prevSlip;
      s ? m.act(T.buzz.by, { a: 'pick', i: s.i, prev: s.card !== T.card }) : m.act(T.buzz.by, { a: 'unbuzz' });
    });
    if (S.phase === 'play') this.proxDica = m.agora() + 1500;
  }

  jogo(S, T, t) {
    const m = this.m, g = m.p(T.giver), alvo = m.carta(T.card);
    if (T.card !== this.carta) {
      this.carta = T.card; this.dadas = []; this.tentados = new Set(); this.escorregou = false;
      this.roteiro = this.montaDicas(alvo); this.proxDica = t + 1700; this.vazias = 0;
      this.fila = this.fila.filter(f => f.fica);
    }
    if (g?.bot && t >= this.proxDica) this.dica(S, T, g, alvo, t);

    for (const f of T.feed) if (f.n > this.visto) {
      this.visto = f.n;
      if (f.p === T.giver && (f.k === 'dica' || f.k === 'voz')) { this.dadas.push(f.t); this.reage(S, T, g, alvo); }
    }
  }

  montaDicas(c) {
    const letras = norm(c.w).replace(/ /g, '');
    const extra = [
      `começa com a letra ${letras[0].toUpperCase()}`,
      c.w.includes(' ') ? `são ${c.w.split(' ').length} palavras` : `tem ${letras.length} letras`,
      `termina com ${letras.slice(-2).toUpperCase()}`
    ].filter(d => flagra(d, c) < 0); /* tem carta que proíbe "letra" ou "começar" */
    if (!c.dicas.length && !extra.length) extra.push('hmm... essa é difícil!');
    return [...c.dicas].sort(() => Math.random() - 0.5).concat(extra);
  }

  dica(S, T, g, alvo, t) {
    const m = this.m, n = this.dadas.length;
    let txt;
    /* no fim do turno não escorrega: o tempo acabaria antes de alguém conseguir flagrar */
    if (!this.escorregou && n >= 1 && m.resta() > CHANCE_FLAGRA + 1000 && Math.random() < 0.2) {
      this.escorregou = true;
      txt = sorteia(ESCORREGA).replace('{x}', sorteia(m.proibidas(alvo)).toLowerCase());
    } else txt = this.roteiro.shift();
    if (!txt) {
      if (T.skips > 0) return void m.act(g.id, { a: 'skip', c: T.card });
      this.roteiro = this.montaDicas(alvo); txt = this.roteiro.shift();
    }
    this.proxDica = t + entre(4200, 5600) + txt.length * 25;
    m.act(g.id, { a: 'clue', t: txt });
    this.proxDica = Math.max(this.proxDica, t + this.espera(S, T));
  }

  /* quanto falta pra acabar a chance de a gente do outro time flagrar a proibida que saiu nesta carta */
  espera(S, T) {
    if (T.slip?.card !== T.card || !this.m.time(1 - T.team).some(p => !p.bot)) return 0;
    return Math.max(0, T.slip.at + CHANCE_FLAGRA - this.m.agora());
  }

  reage(S, T, g, alvo) {
    const m = this.m, carta = T.card;
    /* fiscais: só entram em ação se não houver gente de verdade no time deles */
    const fiscais = m.time(1 - T.team);
    if (T.slip && T.slip.card === carta && fiscais.length && fiscais.every(p => p.bot)) {
      const f = { at: m.agora() + entre(700, 1500), fica: true, fn: () => S.phase === 'play' && m.act(sorteia(fiscais).id, { a: 'buzz' }) };
      this.fila.push(f);
      return;
    }
    const espera = this.espera(S, T);
    if (espera) this.fila = this.fila.filter(f => f.fica); /* esquece até o palpite que já vinha da dica anterior */
    const colegas = m.time(T.team).filter(p => p.id !== T.giver);
    const bots = colegas.filter(p => p.bot), gente = colegas.length > bots.length;
    if (!bots.length) return;
    const quem = sorteia(bots), n = this.dadas.length;
    let txt;
    if (g.bot) {
      const chance = [0, 0.12, 0.4, 0.65, 0.8][Math.min(n, 4)] * (gente ? 0.3 : 1);
      const r = Math.random();
      txt = r < chance ? alvo.w : r < chance + 0.45 ? this.errado(S, alvo) : null;
      if (!txt) return;
    } else txt = palpite(alvo, this.dadas, this.tentados, S.cfg.cats) || (++this.vazias % 2 ? sorteia(DUVIDA) : this.errado(S, alvo));
    this.depois(espera + entre(900, 2100), () => {
      if (S.phase !== 'play' || T.card !== carta) return;
      const c = NP.CARTAS.find(x => x.w === txt); if (c) this.tentados.add(c.id);
      m.act(quem.id, { a: 'guess', t: txt.endsWith('?') || txt.endsWith('!') || txt.includes('...') ? txt : txt + sorteia(['?', '!', '']) });
    });
  }

  errado(S, alvo) {
    const c = sorteia(NP.CARTAS.filter(c => c !== alvo && !this.tentados.has(c.id) && (c.cat === alvo.cat || !NP.BARALHOS[alvo.cat]) && !contem(c.w, alvo.w)));
    return c ? c.w : sorteia(DUVIDA);
  }
}

NP.Robos = Robos;
NP._palpite = palpite;
})();
