/* Robôs: dão dicas, chutam palpites e fiscalizam. Rodam só no aparelho anfitrião.
   Pra adivinhar de verdade, eles procuram em qual carta do baralho as palavras digitadas mais aparecem. */
(() => {
const NP = globalThis.NP = globalThis.NP || {};
const sorteia = a => a[Math.floor(Math.random() * a.length)];
const entre = (a, b) => a + Math.random() * (b - a);

/* o que eles dizem em cada língua */
const FALAS = {
pt: {
  escorrega: ['é aquilo de {x}, sabe?', 'tem a ver com {x}!', 'pensa em {x}... ops', 'lembra {x}, vai!', 'quase um {x}, entende?'],
  duvida: ['hmm... fala mais!', 'não faço ideia', 'dá outra dica!', 'tá difícil essa', 'é de comer?', 'é um bicho?', 'eu sabia essa...', 'repete, por favor?', 'tá na ponta da língua'],
  letra: l => `começa com a letra ${l}`, palavras: n => `são ${n} palavras`, letras: n => `tem ${n} letras`, final: x => `termina com ${x}`,
  semDica: 'hmm... essa é difícil!'
},
en: {
  escorrega: ['it\'s that {x} thing, you know?', 'it has to do with {x}!', 'think {x}... oops', 'remember {x}, come on!', 'kind of like {x}, get it?'],
  duvida: ['hmm... tell me more!', 'I have no idea', 'give me another clue!', 'this one is tough', 'can you eat it?', 'is it an animal?', 'I used to know this...', 'say that again, please?', 'it\'s on the tip of my tongue'],
  letra: l => `it starts with the letter ${l}`, palavras: n => `it's ${n} words`, letras: n => `it has ${n} letters`, final: x => `it ends with ${x}`,
  semDica: 'hmm... this is a hard one!'
}
};

/* saiu uma proibida e tem gente fiscalizando: os robôs ficam quietos esse tempo, pra dar pra ler e apertar o botão */
const CHANCE_FLAGRA = 6000;

const indices = {};
const raizes = (lang, s) => { const { fortes, comeco } = NP.texto.em(lang); return fortes(s).map(comeco); };
function montaIndice(lang) {
  const df = new Map(), docs = new Map(), cartas = NP.CARTAS.filter(c => NP.BARALHOS[c.cat].lang === lang);
  for (const c of cartas) {
    const s = new Set(raizes(lang, [c.w, ...c.no, ...c.dicas].join(' ')));
    s.forEach(t => df.set(t, (df.get(t) || 0) + 1));
    docs.set(c.id, s);
  }
  return { cartas, docs, idf: t => df.has(t) ? Math.log(cartas.length / df.get(t)) : 0 };
}

/* melhor palpite pras dicas dadas; a carta certa ganha um empurrãozinho a cada palavra nova */
function palpite(alvo, dicas, tentados, cats, lang = 'pt') {
  const indice = indices[lang] ||= montaIndice(lang);
  const termos = [...new Set(raizes(lang, dicas.join(' ')))];
  if (!termos.length) return null;
  let melhor = null, nota = 0;
  for (const c of indice.cartas) {
    if (c === alvo || !cats.includes(c.cat) || tentados.has(c.id)) continue;
    const n = termos.reduce((s, t) => s + (indice.docs.get(c.id).has(t) ? indice.idf(t) : 0), 0);
    if (n > nota) { nota = n; melhor = c; }
  }
  const doc = indice.docs.get(alvo.id) || new Set(raizes(lang, alvo.no.join(' ')));
  const certa = termos.reduce((s, t) => s + 1.15 + (doc.has(t) ? 3 : 0), 0);
  if (certa >= 3.2 && certa >= nota * 0.8) return alvo.w;
  return melhor && nota > 3 ? melhor.w : null;
}

class Robos {
  constructor(motor) { this.m = motor; this.zera(); }
  get falas() { return FALAS[this.m.S.cfg.lang]; }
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
    const { norm, flagra } = this.m.texto, F = this.falas, letras = norm(c.w).replace(/ /g, '');
    const extra = [
      F.letra(letras[0].toUpperCase()),
      c.w.includes(' ') ? F.palavras(c.w.split(' ').length) : F.letras(letras.length),
      F.final(letras.slice(-2).toUpperCase())
    ].filter(d => flagra(d, c) < 0); /* tem carta que proíbe "letra" ou "começar" */
    if (!c.dicas.length && !extra.length) extra.push(F.semDica);
    return [...c.dicas].sort(() => Math.random() - 0.5).concat(extra);
  }

  dica(S, T, g, alvo, t) {
    const m = this.m, n = this.dadas.length;
    let txt;
    /* no fim do turno não escorrega: o tempo acabaria antes de alguém conseguir flagrar */
    if (!this.escorregou && n >= 1 && m.resta() > CHANCE_FLAGRA + 1000 && Math.random() < 0.2) {
      this.escorregou = true;
      txt = sorteia(this.falas.escorrega).replace('{x}', sorteia(m.proibidas(alvo)).toLowerCase());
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
    } else txt = palpite(alvo, this.dadas, this.tentados, S.cfg.cats, S.cfg.lang) || (++this.vazias % 2 ? sorteia(this.falas.duvida) : this.errado(S, alvo));
    this.depois(espera + entre(900, 2100), () => {
      if (S.phase !== 'play' || T.card !== carta) return;
      const c = NP.CARTAS.find(x => x.w === txt && S.cfg.cats.includes(x.cat)); if (c) this.tentados.add(c.id);
      m.act(quem.id, { a: 'guess', t: txt.endsWith('?') || txt.endsWith('!') || txt.includes('...') ? txt : txt + sorteia(['?', '!', '']) });
    });
  }

  errado(S, alvo) {
    const c = sorteia(NP.CARTAS.filter(c => c !== alvo && !this.tentados.has(c.id) && (NP.BARALHOS[alvo.cat] ? c.cat === alvo.cat : S.cfg.cats.includes(c.cat)) && !this.m.texto.contem(c.w, alvo.w)));
    return c ? c.w : sorteia(this.falas.duvida);
  }
}

NP.Robos = Robos;
NP._palpite = palpite;
NP._falasRobo = FALAS;
})();
