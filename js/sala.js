/* A sala vista deste aparelho. Um dos aparelhos é o anfitrião (roda o Motor); os demais recebem visões.
   Se o anfitrião some, o vice, que guarda uma cópia do estado, assume sozinho e a partida continua. */
(() => {
const NP = globalThis.NP = globalThis.NP || {};
const SUMIU = 9000, SEM_HOST = 7500, FOLGA = 2200;

class Sala {
  /* eu: {id, name, av}; rede: null no treino solo */
  constructor({ codigo, eu, rede, plateia, aba }) {
    Object.assign(this, { codigo, eu, rede, plateia });
    /* identifica a aba: recarregar mantém, abrir outra aba muda (aí ela vira outro jogador) */
    this.cid = aba || Math.random().toString(36).slice(2, 9);
    this.motor = null; this.v = null; this.vistos = {}; this.bk = null;
    this.hb = Date.now(); this.epoca = 0; this.ultimoTick = Date.now();
    this.aoVer = this.aoReagir = this.aoStatus = this.aoSair = () => {};
    if (rede) {
      rede.aoReceber = (c, d) => { try { this.recebe(c, d); } catch (e) { console.error(e); } };
      rede.aoMudar = () => this.aoStatus();
      rede.ouve('c', 'p.' + eu.id);
    }
    this.relogio = setInterval(() => this.tick(), 200);
  }
  get anfitriao() { return !!this.motor; }

  cria(cfg = {}) {
    const m = NP.Motor.novo(this.codigo, this.eu.id);
    Object.assign(m.S.cfg, cfg);
    this.assume(m);
    m.act(this.eu.id, { a: 'join', name: this.eu.name, av: this.eu.av });
  }
  /* recarregou a página sendo anfitrião: escuta um pouco antes de retomar, vai que alguém assumiu */
  retoma(guardado) {
    this.epoca = guardado.S.e; this.bk = guardado; this.retomaEm = Date.now() + FOLGA;
    this.entra();
  }
  entra() { this.pedeEntrada(); }
  pedeEntrada() {
    this.pediu = Date.now();
    this.rede.manda('h', { t: 'j', p: this.eu.id, c: this.cid, name: this.eu.name, av: this.eu.av, plateia: this.plateia });
  }

  assume(motor) {
    this.motor = motor; motor.S.auth = this.eu.id; this.epoca = motor.S.e;
    this.robos = new NP.Robos(motor);
    this.vistos = {};
    for (const p of motor.S.players) if (!p.bot) this.vistos[p.id] = { at: Date.now() };
    motor.mudou = () => { this.sujo = true; };
    this.sujo = true;
    this.rede?.ouve('h');
  }
  /* pega a cópia do estado e continua de onde o anfitrião parou */
  herda() {
    const { S, em } = this.bk;
    if (S.turn?.endsAt) S.turn.endsAt = Date.now() + Math.max(1500, S.turn.endsAt - em);
    if (S.turn?.goAt) S.turn.goAt = Date.now() + 1500;
    if (S.turn?.buzz) S.turn.buzz.until = Date.now() + 8000;
    S.e = Math.max(S.e, this.epoca) + 1;
    this.assume(new NP.Motor(S));
    this.motor.act(this.eu.id, { a: 'join', name: this.eu.name, av: this.eu.av });
  }
  abdica() {
    this.motor = this.robos = null; this.v = null; this.epoca = 0; this.hb = Date.now();
    this.rede.larga('h');
    try { sessionStorage.removeItem('np:host:' + this.codigo); } catch {}
    this.pedeEntrada();
  }

  age(a) {
    if (this.motor) { if (!this.pausa) this.motor.act(this.eu.id, a); this.tick(); }
    else this.rede.manda('h', { t: 'a', p: this.eu.id, c: this.cid, a });
  }
  reage(e) {
    this.aoReagir(this.eu.id, e);
    this.rede?.manda('c', { t: 're', p: this.eu.id, r: e });
  }

  recebe(canal, d) {
    if (!d || typeof d !== 'object') return;
    if (d.t === 're') return this.aoReagir(d.p, d.r);
    if (d.t === 'hb') return this.pulsoDe(d);
    if (this.motor) return canal === 'h' && this.atende(d);
    if (canal !== 'p.' + this.eu.id) return;
    if (d.c && d.c !== this.cid) return;
    if (d.t === 'v') {
      const v = d.v;
      if (v.e < this.epoca || (v.e === this.epoca && this.v && v.s < this.v.s)) return;
      this.epoca = v.e; this.hb = Date.now(); this.retomaEm = 0; this.v = v; this.aoVer(v);
    } else if (d.t === 'bk') {
      if (d.bk.S.e < this.epoca) return;
      this.bk = d.bk;
      if (d.ja) this.herda();
    }
    else if (d.t === 'dup') this.aoSair('dup');
    else if (d.t === 'fora') this.aoSair('fora');
    else if (d.t === 'cheia') this.aoSair('cheia');
  }
  pulsoDe(d) {
    if (this.motor) {
      const e = this.motor.S.e;
      if (d.e > e || (d.e === e && d.auth < this.eu.id)) this.abdica();
      else if (d.auth !== this.eu.id) this.bate();
      return;
    }
    if (d.e < this.epoca) return;
    if (d.e > this.epoca && this.v) this.pedeEntrada();
    this.hb = Date.now(); this.retomaEm = 0;
    this.epoca = d.e;
  }

  /* anfitrião atendendo os outros */
  atende(d) {
    const id = String(d.p || ''), p = this.motor.p(id), eco = this.vistos[id];
    if (!/^[a-z0-9]{6,24}$/.test(id)) return;
    if (id === this.eu.id) { if (d.t === 'j' && d.c !== this.cid) this.rede.manda('p.' + id, { t: 'dup', c: d.c }); return; }
    const outro = p?.on && eco?.c && eco.c !== d.c;
    if (d.t === 'j') {
      if (outro) return this.rede.manda('p.' + id, { t: 'dup', c: d.c });
      if (!p && !this.motor.act(id, { a: 'join', name: d.name, av: d.av, plateia: d.plateia })) return this.rede.manda('p.' + id, { t: 'cheia', c: d.c });
      if (p) this.motor.act(id, { a: 'join', name: d.name, av: d.av });
      this.vistos[id] = { at: Date.now(), c: d.c };
      return this.envia(id);
    }
    if (outro) return;
    if (!p) return this.rede.manda('p.' + id, { t: 'fora', c: d.c });
    this.vistos[id] = { at: Date.now(), c: d.c };
    this.motor.presenca(id, true);
    if (d.t === 'a' && !this.pausa) {
      this.motor.act(id, d.a);
      if (d.a?.a === 'leave') delete this.vistos[id];
    }
    if (d.t === 'p' && d.s !== this.motor.S.s && !this.sujo) this.envia(id);
  }
  envia(id) { this.rede.manda('p.' + id, { t: 'v', v: this.motor.visao(id) }); }
  bate() { this.rede?.manda('c', { t: 'hb', e: this.motor.S.e, s: this.motor.S.s, auth: this.eu.id }); this.bateu = Date.now(); }

  publica() {
    this.sujo = false;
    const S = this.motor.S, vice = S.players.find(p => !p.bot && p.on && p.id !== this.eu.id);
    S.dep = vice?.id || null;
    if (this.rede) {
      for (const p of S.players) if (!p.bot && p.on && p.id !== this.eu.id) this.envia(p.id);
      const bk = { S, em: Date.now() };
      if (vice) this.rede.manda('p.' + vice.id, { t: 'bk', bk });
      try { sessionStorage.setItem('np:host:' + this.codigo, JSON.stringify(bk)); } catch {}
    }
    this.v = JSON.parse(JSON.stringify(this.motor.visao(this.eu.id)));
    this.aoVer(this.v);
  }

  tick() {
    const t = Date.now(), salto = t - this.ultimoTick;
    this.ultimoTick = t;
    if (this.motor) {
      /* o aparelho dormiu: devolve o tempo perdido e escuta se alguém assumiu a sala */
      if (salto > 4000) {
        const T = this.motor.S.turn;
        if (T) for (const k of ['endsAt', 'goAt']) if (T[k]) T[k] += salto;
        if (T?.buzz) T.buzz.until += salto;
        for (const v of Object.values(this.vistos)) v.at += salto;
        if (this.rede) this.pausa = t + FOLGA;
        this.bate();
      }
      if (this.pausa) {
        if (t < this.pausa) return;
        const T = this.motor.S.turn;
        if (T?.endsAt) T.endsAt += FOLGA;
        this.pausa = 0;
      }
      this.motor.tick(); this.robos.tick();
      if (this.rede) {
        for (const p of this.motor.S.players)
          if (!p.bot && p.id !== this.eu.id) this.motor.presenca(p.id, t - (this.vistos[p.id]?.at || 0) < SUMIU);
        if (t - (this.bateu || 0) > 2000) this.bate();
      }
      if (this.sujo) this.publica();
      return;
    }
    if (salto > 4000) this.hb = t;
    if (this.retomaEm && t > this.retomaEm && this.bk) { this.retomaEm = 0; return this.herda(); }
    if (!this.v) { if (t - this.pediu > 1500) this.pedeEntrada(); return; }
    if (t - (this.pingou || 0) > 2500) { this.pingou = t; this.rede.manda('h', { t: 'p', p: this.eu.id, c: this.cid, s: this.v.s }); }
    if (!this.rede.vivo()) this.hb = Math.max(this.hb, t - 2500);
    else if (t - this.hb > SEM_HOST && this.v.dep === this.eu.id && this.bk) return this.herda();
    const perdido = t - this.hb > 4500;
    if (perdido !== this.perdido) { this.perdido = perdido; this.aoStatus(); }
  }

  sai() {
    clearInterval(this.relogio);
    if (this.motor) {
      if (this.rede) {
        this.motor.act(this.eu.id, { a: 'leave' });
        const S = this.motor.S, vice = S.players.find(p => !p.bot && p.on);
        /* passa a chave da sala pro vice na hora, sem esperar ele notar a falta */
        if (vice) this.rede.manda('p.' + vice.id, { t: 'bk', ja: 1, bk: { S, em: Date.now() } });
      }
      try { sessionStorage.removeItem('np:host:' + this.codigo); } catch {}
    } else if (this.v) this.rede.manda('h', { t: 'a', p: this.eu.id, c: this.cid, a: { a: 'leave' } });
    this.rede?.fecha();
  }
}

NP.Sala = Sala;
})();
