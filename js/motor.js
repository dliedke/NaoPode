/* Regras do jogo. Não toca em tela nem em rede: recebe ações, muda o estado e entrega a visão de cada jogador.
   Quem roda o motor é um dos aparelhos da sala (o "anfitrião"); os outros só mandam ações e recebem visões. */
(() => {
const NP = globalThis.NP = globalThis.NP || {};
const { limpa } = NP.texto;

const TIMES = ['Tagarelas', 'Fofoqueiros'];
const MAX_JOGADORES = 16, MAX_CARTAS_SALA = 80;
const NOMES_ROBO = {
  pt: ['Robô Juca', 'Robô Zefa', 'Robô Tonho', 'Robô Cida', 'Robô Nando', 'Robô Dirce', 'Robô Beto', 'Robô Lurdes'],
  en: ['Robot Gus', 'Robot Dot', 'Robot Hank', 'Robot Peg', 'Robot Walt', 'Robot Mabel', 'Robot Earl', 'Robot Trudy']
};
const ROBO = { pt: 'Robô ', en: 'Robot ' }, SEM_NOME = { pt: 'Sem nome', en: 'No name' };
const OPCOES = {
  lang: ['pt', 'en'],
  time: [30, 45, 60, 90, 120],
  turns: [1, 2, 3, 4, 6, 8],
  skips: [0, 1, 3, 5, 99],
  proib: [2, 3, 4, 5],
  foul: ['turn', 'card'],
  chat: [false, true]
};
const PADRAO = { lang: 'pt', time: 60, turns: 3, skips: 3, proib: 4, foul: 'turn', chat: false };
const sorteia = a => a[Math.floor(Math.random() * a.length)];
const lim = (n, a, b) => Math.max(a, Math.min(b, n));

class Motor {
  constructor(dados, agora = () => Date.now()) {
    this.agora = agora;
    this.S = dados || null;
    /* estado guardado por uma versão antiga pode não ter as regras mais novas */
    if (dados) dados.cfg = { ...PADRAO, ...dados.cfg };
    this.mudou = () => {};
  }

  static novo(sala, dono, agora, lang = PADRAO.lang) {
    const m = new Motor(null, agora);
    m.S = {
      e: 1, s: 0, room: sala, owner: dono, auth: dono, phase: 'lobby',
      cfg: { ...PADRAO, lang, cats: NP.baralhosDe(lang) },
      players: [], score: [0, 0], turnNo: 0, first: 0, turn: null, used: [], custom: [], cn: 0, ev: [], en: 0, bn: 0
    };
    return m;
  }

  /* ---------- consultas ---------- */
  p(id) { return this.S.players.find(p => p.id === id); }
  time(t) { return this.S.players.filter(p => p.team === t); }
  carta(id) { return typeof id === 'number' ? NP.CARTAS[id] : this.S.custom.find(c => c.id === id); }
  /* cada língua tem seu jeito de reconhecer plural, parente e palpite certo */
  get texto() { return NP.texto.em(this.S.cfg.lang); }
  /* a sala escolhe quantas proibidas valem em cada carta */
  proibidas(c) { return c.no.slice(0, this.S.cfg.proib); }
  dono(id) { return id === this.S.owner || !this.p(this.S.owner)?.on; }
  get chat() { return this.S.cfg.chat || this.S.players.some(p => p.bot); }
  papel(id) {
    const T = this.S.turn, p = this.p(id);
    if (!T || !p || p.team == null) return 'plateia';
    return id === T.giver ? 'fala' : p.team === T.team ? 'adivinha' : 'fiscal';
  }
  resta() {
    const T = this.S.turn;
    return !T ? 0 : T.endsAt ? Math.max(0, T.endsAt - this.agora()) : T.left;
  }

  /* ---------- ajuda interna ---------- */
  ev(k, d = {}) { this.S.ev.push({ n: ++this.S.en, k, ...d }); this.S.ev = this.S.ev.slice(-8); }
  toca() { this.S.s++; this.mudou(); return true; }

  compra() {
    const S = this.S, adivinham = new Set(this.time(S.turn.team).map(p => p.id));
    const fora = new Set(S.used);
    const daSala = S.custom.filter(c => !fora.has(c.id) && !(adivinham.has(c.by) && c.by !== S.turn.giver));
    let pool = NP.CARTAS.filter(c => S.cfg.cats.includes(c.cat) && !fora.has(c.id));
    if (!pool.length && !daSala.length) {
      S.used = [];
      pool = NP.CARTAS.filter(c => S.cfg.cats.includes(c.cat));
    }
    const c = daSala.length && (!pool.length || Math.random() < 0.3) ? sorteia(daSala) : sorteia(pool);
    S.used.push(c.id);
    S.turn.card = c.id;
    S.turn.cardAt = this.agora();
    S.turn.heard = null;
  }

  /* tira a carta da mesa; se passou palavra proibida sem ninguém apertar, anota pro resumo */
  registra(r, extra = {}) {
    const T = this.S.turn, c = this.carta(T.card);
    if (T.slip && T.slip.card === T.card && r !== 'foul') T.missed.push({ w: c.w, said: T.slip.said });
    if (T.slip?.card === T.card) T.prevSlip = T.slip;
    T.slip = null;
    const item = { id: c.id, w: c.w, r, ...extra };
    T.log.push(item);
    if (this.chat) this.fala(null, r === 'ok' ? 'ok' : r === 'skip' ? 'skip' : 'fim', c.w);
    T.prev = { id: c.id, at: this.agora(), i: T.log.length - 1 };
    return item;
  }

  fala(pid, k, t) {
    const T = this.S.turn;
    T.feed.push({ n: ++T.fn, p: pid, k, t });
    T.feed = T.feed.slice(-24);
  }

  para() { const T = this.S.turn; T.left = this.resta(); T.endsAt = null; }
  roda() { const T = this.S.turn; T.endsAt = this.agora() + T.left; }

  proximoFalante(team) {
    const gente = this.time(team);
    const vivos = gente.filter(p => p.on);
    return (vivos.length ? vivos : gente).slice().sort((a, b) => a.giv - b.giv)[0];
  }

  novoTurno() {
    const S = this.S, team = (S.first + S.turnNo) % 2;
    const g = this.proximoFalante(team);
    S.phase = 'ready';
    S.turn = {
      team, giver: g.id, left: S.cfg.time * 1000, endsAt: null, skips: S.cfg.skips, card: null, prev: null,
      log: [], feed: [], fn: 0, missed: [], buzz: null, heard: null, slip: null, why: null, foul: null, since: this.agora()
    };
    this.ev('ready', { t: team, p: g.id });
  }

  fimTurno(why) {
    const S = this.S, T = S.turn;
    this.para();
    if (why === 'time') { this.registra('time'); T.left = 0; }
    T.why = why; T.buzz = null; T.heard = null;
    S.phase = 'sum';
    const g = this.p(T.giver); if (g) g.giv++;
    if (why === 'time') this.ev('time');
  }

  acaba() {
    const S = this.S;
    return S.turnNo >= S.cfg.turns * 2 && S.turnNo % 2 === 0 && S.score[0] !== S.score[1];
  }

  /* ---------- ações ---------- */
  act(pid, a) {
    if (!a || typeof a !== 'object') return false;
    const fn = Object.hasOwn(ACOES, a.a) && ACOES[a.a];
    if (!fn) return false;
    if (a.a !== 'join' && !this.p(pid)) return false;
    const r = fn.call(this, pid, a, this.S, this.S.turn);
    if (r === false) return false;
    return this.toca();
  }

  presenca(pid, on) {
    const p = this.p(pid);
    if (!p || p.on === on) return false;
    p.on = on;
    return this.toca();
  }

  tick() {
    const S = this.S, T = S.turn, t = this.agora();
    if (S.phase === 'count' && t >= T.goAt) {
      S.phase = 'play'; this.compra(); this.roda(); this.ev('play'); return this.toca();
    }
    if (S.phase === 'play' && t >= T.endsAt) { this.fimTurno('time'); return this.toca(); }
    if (S.phase === 'freeze' && t >= T.buzz.until) { this.solta(); return this.toca(); }
    return false;
  }

  solta() {
    const S = this.S;
    S.turn.buzz = null; S.phase = 'play'; this.roda(); this.ev('unbuzz');
  }

  /* ---------- o que cada um enxerga ---------- */
  visao(pid) {
    const S = this.S, T = S.turn, papel = this.papel(pid);
    const aberta = c => c && { id: c.id, w: c.w, no: this.proibidas(c), cat: c.cat };
    const v = {
      e: S.e, s: S.s, room: S.room, owner: S.owner, auth: S.auth, dep: S.dep || null, phase: S.phase, cfg: S.cfg, chat: this.chat,
      players: S.players, score: S.score, turnNo: S.turnNo, first: S.first, ev: S.ev, papel, podeDono: this.dono(pid),
      custom: S.custom.length, minhas: S.custom.filter(c => c.by === pid).map(aberta), extra: S.turnNo >= S.cfg.turns * 2, turn: null
    };
    if (!T) return v;
    const ve = papel === 'fala' || papel === 'fiscal';
    v.turn = {
      team: T.team, giver: T.giver, left: this.resta(), run: !!T.endsAt, skips: T.skips, log: T.log, feed: T.feed,
      why: T.why, foul: T.foul, buzz: T.buzz && { by: T.buzz.by, prev: T.buzz.prev, left: Math.max(0, T.buzz.until - this.agora()) },
      count: S.phase === 'count' ? Math.max(0, T.goAt - this.agora()) : 0,
      missed: S.phase === 'sum' ? T.missed : [], since: T.since,
      cid: ve ? T.card : null,
      card: ve && (S.phase === 'play' || S.phase === 'freeze') ? aberta(this.carta(T.card)) : null,
      prev: papel === 'fiscal' && T.prev && this.agora() - T.prev.at < 20000 && T.log[T.prev.i].r !== 'foul' ? aberta(this.carta(T.prev.id)) : null,
      heard: papel === 'fiscal' ? T.heard : null
    };
    return v;
  }
}

const noTurno = (S, ...f) => f.includes(S.phase);

const ACOES = {
  join(pid, a, S) {
    let p = this.p(pid);
    const nome = limpa(a.name, 14) || SEM_NOME[S.cfg.lang];
    if (p) { p.on = true; p.name = nome; if (avOk(a.av)) p.av = a.av; return; }
    if (S.players.length >= MAX_JOGADORES) return false;
    const n = [0, 1].map(t => this.time(t).length);
    const team = a.plateia ? null : n[0] <= n[1] ? 0 : 1;
    S.players.push({ id: String(pid).slice(0, 24), name: nome, av: avOk(a.av) ? a.av : [0, 0, 0, 0, 0], team, bot: false, on: true, giv: 0, st: { ok: 0, hit: 0, buzz: 0, foul: 0 } });
    this.ev('join', { p: pid });
  },
  leave(pid, a, S) { this.tira(pid); },
  profile(pid, a) {
    const p = this.p(pid);
    if (a.name != null) p.name = limpa(a.name, 14) || p.name;
    if (avOk(a.av)) p.av = a.av;
  },
  team(pid, a, S) {
    const alvo = a.p && a.p !== pid ? (this.dono(pid) ? this.p(a.p) : null) : this.p(pid);
    if (!alvo || S.phase !== 'lobby' && alvo.team !== null) return false;
    if (![0, 1, null].includes(a.t) || alvo.bot && a.t === null) return false;
    alvo.team = a.t;
    alvo.giv = Math.min(alvo.giv, ...this.time(a.t).map(p => p.giv));
  },
  shuffle(pid, a, S) {
    if (S.phase !== 'lobby') return false;
    const g = S.players.filter(p => p.team !== null);
    for (let i = g.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [g[i], g[j]] = [g[j], g[i]]; }
    const ini = Math.random() < 0.5 ? 0 : 1;
    g.forEach((p, i) => p.team = (i + ini) % 2);
    this.ev('shuffle');
  },
  kick(pid, a, S) { if (!this.dono(pid) || a.p === pid || !this.p(a.p)) return false; this.tira(a.p); },
  bot(pid, a, S) {
    if (S.phase !== 'lobby' || ![0, 1].includes(a.t) || S.players.length >= MAX_JOGADORES) return false;
    this.poeRobo(a.t);
  },
  fill(pid, a, S) {
    if (S.phase !== 'lobby') return false;
    for (const t of [0, 1]) while (this.time(t).length < 2) this.poeRobo(t);
  },
  cfg(pid, a, S) {
    if (!this.dono(pid) || S.phase !== 'lobby') return false;
    if (a.k === 'lang') {
      if (!OPCOES.lang.includes(a.v) || a.v === S.cfg.lang) return false;
      this.trocaLingua(a.v);
    } else if (a.k === 'cats') {
      const ok = (Array.isArray(a.v) ? a.v : []).filter(c => NP.baralhosDe(S.cfg.lang).includes(c));
      if (!ok.length) return false;
      S.cfg.cats = [...new Set(ok)];
    } else if (Object.hasOwn(OPCOES, a.k) && OPCOES[a.k].includes(a.v)) S.cfg[a.k] = a.v;
    else return false;
  },
  addCard(pid, a, S) {
    const w = limpa(a.w, 26), no = (Array.isArray(a.no) ? a.no : []).slice(0, S.cfg.proib).map(x => limpa(x, 26)).filter(Boolean);
    if (!w || no.length < Math.min(3, S.cfg.proib) || S.custom.length >= MAX_CARTAS_SALA) return false;
    S.custom.push({ id: 'x' + (++S.cn), w, no, cat: 'sala', by: pid, dicas: [] });
  },
  rmCard(pid, a, S) {
    const c = this.carta(a.id);
    if (!c || c.by !== pid || S.phase !== 'lobby') return false;
    S.custom = S.custom.filter(x => x !== c);
  },
  start(pid, a, S) {
    if (S.phase !== 'lobby' || !this.dono(pid) || [0, 1].some(t => this.time(t).length < 2)) return false;
    S.score = [0, 0]; S.turnNo = 0; S.first = Math.random() < 0.5 ? 0 : 1;
    for (const p of S.players) { p.giv = 0; p.st = { ok: 0, hit: 0, buzz: 0, foul: 0 }; }
    this.ev('start');
    this.novoTurno();
  },
  begin(pid, a, S, T) {
    if (S.phase !== 'ready' || pid !== T.giver) return false;
    S.phase = 'count'; T.goAt = this.agora() + 3200;
    this.ev('count');
  },
  /* quem fala sumiu ou não quer: passa pra outra pessoa do mesmo time */
  pass(pid, a, S, T) {
    if (S.phase !== 'ready') return false;
    const g = this.time(T.team).filter(p => p.id !== T.giver && p.on).sort((x, y) => x.giv - y.giv)[0];
    if (!g) return false;
    T.giver = g.id; T.since = this.agora();
    this.ev('ready', { t: T.team, p: g.id });
  },
  ok(pid, a, S, T) {
    if (S.phase !== 'play' || pid !== T.giver || a.c !== T.card) return false;
    this.acerto(null);
  },
  skip(pid, a, S, T) {
    if (S.phase !== 'play' || pid !== T.giver || a.c !== T.card || T.skips <= 0) return false;
    if (T.skips < 99) T.skips--;
    const i = this.registra('skip');
    this.ev('skip', { w: i.w });
    this.compra();
  },
  clue(pid, a, S, T) {
    const t = limpa(a.t, 140);
    if (S.phase !== 'play' || pid !== T.giver || !t) return false;
    const c = this.carta(T.card), no = this.proibidas(c), i = this.texto.flagra(t, { w: c.w, no });
    if (this.chat || a.via === 'voz') this.fala(pid, a.via === 'voz' ? 'voz' : 'dica', t);
    if (i >= 0) {
      T.slip = { card: T.card, i, said: i === 5 ? c.w : no[i], at: this.agora() };
      if (a.via === 'voz') { T.heard = { i, t }; this.ev('heard'); }
    }
  },
  guess(pid, a, S, T) {
    const t = limpa(a.t, 60);
    if (S.phase !== 'play' || this.papel(pid) !== 'adivinha' || !t || !this.chat) return false;
    this.fala(pid, 'chute', t);
    if (this.texto.acertou(t, this.carta(T.card).w)) this.acerto(pid);
  },
  buzz(pid, a, S, T) {
    if (S.phase !== 'play' || this.papel(pid) !== 'fiscal') return false;
    this.para();
    S.phase = 'freeze';
    /* a carta acabou de trocar: a proibida deve ter sido na anterior, então a tela já mostra ela aberta */
    T.buzz = { by: pid, until: this.agora() + 15000, prev: !!T.prev && this.agora() - T.prev.at < 6000 };
    this.ev('buzz', { p: pid });
  },
  unbuzz(pid, a, S, T) {
    if (S.phase !== 'freeze' || T.buzz.by !== pid) return false;
    this.solta();
  },
  /* quem apertou diz qual palavra foi: i de 0 a 4 = proibidas, 5 = a própria palavra da carta */
  pick(pid, a, S, T) {
    if (S.phase !== 'freeze' || T.buzz.by !== pid) return false;
    const naPrev = !!a.prev && T.prev && T.log[T.prev.i].r !== 'foul';
    const c = this.carta(naPrev ? T.prev.id : T.card);
    const said = a.i === 5 ? c.w : this.proibidas(c)[a.i];
    if (!said) return false;
    if (naPrev) {
      const item = T.log[T.prev.i];
      if (item.r === 'ok') {
        S.score[T.team]--;
        const g = this.p(T.giver); if (g) g.st.ok--;
        const h = item.by && this.p(item.by); if (h) h.st.hit--;
      }
      T.missed = T.missed.filter(m => m.w !== c.w);
      item.r = 'foul'; item.said = said; item.by = pid;
    } else this.registra('foul', { said, by: pid });
    S.score[1 - T.team]++;
    const g = this.p(T.giver), j = this.p(pid);
    if (g) g.st.foul++;
    if (j) j.st.buzz++;
    T.foul = { said, w: c.w, by: pid, giver: T.giver };
    this.ev('foul', { ...T.foul, fim: S.cfg.foul === 'turn' });
    if (S.cfg.foul === 'turn') {
      if (naPrev) { const at = this.carta(T.card); S.used = S.used.filter(x => x !== at.id); }
      this.fimTurno('foul');
    } else {
      if (!naPrev) this.compra();
      T.buzz = null; S.phase = 'play'; this.roda();
    }
  },
  next(pid, a, S) {
    if (S.phase !== 'sum' || a.n !== S.turnNo) return false;
    S.turnNo++;
    if (this.acaba()) { S.phase = 'over'; this.ev('over', { t: S.score[0] > S.score[1] ? 0 : 1 }); return; }
    if ([0, 1].some(t => !this.time(t).length)) { S.phase = 'lobby'; S.turn = null; return; }
    this.novoTurno();
  },
  adj(pid, a, S) {
    if (!this.dono(pid) || !noTurno(S, 'sum', 'ready') || ![0, 1].includes(a.t) || ![1, -1].includes(a.d)) return false;
    S.score[a.t] = lim(S.score[a.t] + a.d, -99, 999);
  },
  again(pid, a, S) {
    if (S.phase !== 'over' && !this.dono(pid)) return false;
    S.phase = 'lobby'; S.turn = null; S.score = [0, 0]; S.turnNo = 0;
  }
};

const avOk = av => Array.isArray(av) && av.length === 5 && av.every(n => Number.isInteger(n) && n >= 0 && n < 40);

Object.assign(Motor.prototype, {
  acerto(por) {
    const S = this.S, T = S.turn;
    const i = this.registra('ok', { by: por });
    S.score[T.team]++;
    const g = this.p(T.giver); if (g) g.st.ok++;
    const h = por && this.p(por); if (h) h.st.hit++;
    this.ev('ok', { w: i.w, p: por, t: T.team });
    this.compra();
  },
  /* a sala inteira muda junto: baralhos pelos pares da outra língua e robôs com nome de lá */
  trocaLingua(lang) {
    const S = this.S, de = S.cfg.lang, antes = NP.baralhosDe(de), depois = NP.baralhosDe(lang);
    S.cfg.lang = lang;
    S.cfg.cats = S.cfg.cats.map(c => depois[antes.indexOf(c)]).filter(Boolean);
    if (!S.cfg.cats.length) S.cfg.cats = depois;
    for (const p of S.players) if (p.bot) p.name = NOMES_ROBO[lang][NOMES_ROBO[de].indexOf(p.name)] || p.name.replace(ROBO[de], ROBO[lang]);
  },
  poeRobo(t) {
    const S = this.S, lang = S.cfg.lang, livre = NOMES_ROBO[lang].filter(n => !S.players.some(p => p.name === n));
    const k = S.bn++;
    S.players.push({ id: 'bot' + k, name: livre[0] || ROBO[lang] + k, av: [6, k % 6, k % 6, (k * 3 + 1) % 10, 7], team: t, bot: true, on: true, giv: 0, st: { ok: 0, hit: 0, buzz: 0, foul: 0 } });
    this.ev('join', { p: 'bot' + k });
  },
  tira(pid) {
    const S = this.S, T = S.turn;
    S.players = S.players.filter(p => p.id !== pid);
    if (S.owner === pid) S.owner = S.players.find(p => !p.bot && p.on)?.id || S.owner;
    if (!T || S.phase === 'lobby' || S.phase === 'over') return;
    if (T.buzz?.by === pid) this.solta();
    if (T.giver !== pid) return;
    const g = this.proximoFalante(T.team);
    if (!g) { S.phase = 'lobby'; S.turn = null; return; }
    if (S.phase === 'ready' || S.phase === 'count') { T.giver = g.id; S.phase = 'ready'; }
    else if (S.phase !== 'sum') this.fimTurno('left');
  }
});

NP.Motor = Motor;
NP.TIMES = TIMES;
NP.OPCOES = OPCOES;
NP.PADRAO = PADRAO;
})();
