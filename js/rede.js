/* Rede sem servidor próprio: as mensagens passam por brokers MQTT públicos (via WebSocket).
   Todo mundo se conecta a todos ao mesmo tempo e manda tudo em dobro; vale a primeira cópia que chegar.
   Assim a sala continua de pé se um broker cair ou se a operadora bloquear alguma porta.
   O conteúdo vai criptografado (AES-GCM) com chave tirada do código da sala. */
(() => {
const NP = globalThis.NP = globalThis.NP || {};

const BROKERS = [
  { url: 'wss://broker.emqx.io:8084/mqtt' },
  { url: 'wss://broker.hivemq.com:8884/mqtt' },
  { url: 'wss://public.cloud.shiftr.io', user: 'public', pass: 'public' },
  { url: 'wss://test.mosquitto.org:8081/mqtt' }
];

const enc = new TextEncoder(), dec = new TextDecoder();
const junta = (...ps) => {
  const r = new Uint8Array(ps.reduce((n, p) => n + p.length, 0));
  let o = 0; for (const p of ps) { r.set(p, o); o += p.length; }
  return r;
};
const str = s => { const b = enc.encode(s); return junta([b.length >> 8, b.length & 255], b); };
const pacote = (tipo, ...corpo) => {
  const c = junta(...corpo), n = [];
  let l = c.length;
  do { let b = l % 128; l = l >> 7; if (l) b |= 128; n.push(b); } while (l);
  return junta([tipo], n, c);
};

/* MQTT 3.1.1, só QoS 0: conectar, assinar, publicar e ping */
class Mqtt {
  constructor(b, aoReceber, aoMudar) {
    this.b = b; this.aoReceber = aoReceber; this.aoMudar = aoMudar;
    this.temas = new Set(); this.pronto = false; this.tent = 0; this.ultimo = 0;
    this.liga();
    this.pulso = setInterval(() => this.bate(), 4000);
  }
  liga() {
    if (this.fim) return;
    clearTimeout(this.volta);
    let ws;
    try { ws = new WebSocket(this.b.url, 'mqtt'); } catch { return this.cai(); }
    this.ws = ws; ws.binaryType = 'arraybuffer';
    let resto = new Uint8Array(0);
    const guarda = setTimeout(() => ws === this.ws && !this.pronto && this.cai(), 9000);
    ws.onopen = () => {
      const { user, pass } = this.b;
      const id = 'np' + Array.from(crypto.getRandomValues(new Uint8Array(9)), x => (x % 36).toString(36)).join('');
      ws.send(pacote(0x10, str('MQTT'), [4, 2 | (user ? 0xc0 : 0), 0, 30], str(id), ...(user ? [str(user), str(pass)] : [])));
    };
    ws.onmessage = e => {
      if (ws !== this.ws) return;
      this.ultimo = Date.now();
      let d = junta(resto, new Uint8Array(e.data)), i = 0;
      for (;;) {
        let n = 0, m = 1, j = i + 1, b;
        if (j >= d.length) break;
        do { b = d[j++]; n += (b & 127) * m; m *= 128; } while (b & 128 && j < d.length);
        if (b & 128 || j + n > d.length) break;
        this.trata(d[i] >> 4, d.subarray(j, j + n), guarda);
        i = j + n;
      }
      resto = d.slice(i);
    };
    ws.onclose = ws.onerror = () => { clearTimeout(guarda); if (ws === this.ws) this.cai(); };
  }
  trata(tipo, c, guarda) {
    if (tipo === 2) {
      clearTimeout(guarda);
      if (c[1] !== 0) return this.cai();
      this.pronto = true; this.tent = 0;
      if (this.temas.size) this.assina([...this.temas]);
      this.aoMudar();
    } else if (tipo === 3) {
      const l = c[0] << 8 | c[1];
      this.aoReceber(dec.decode(c.subarray(2, 2 + l)), c.slice(2 + l));
    }
  }
  assina(ts) {
    ts.forEach(t => this.temas.add(t));
    if (this.pronto) this.ws.send(pacote(0x82, [0, 1], ...ts.flatMap(t => [str(t), [0]])));
  }
  larga(t) { this.temas.delete(t); if (this.pronto) this.ws.send(pacote(0xa2, [0, 2], str(t))); }
  publica(t, dados) { if (this.pronto && this.ws.readyState === 1) this.ws.send(pacote(0x30, str(t), dados)); }
  bate() {
    if (!this.pronto) return;
    if (Date.now() - this.ultimo > 14000) return this.cai();
    try { this.ws.send(new Uint8Array([0xc0, 0])); } catch { this.cai(); }
  }
  cai() {
    const era = this.pronto;
    this.pronto = false;
    const ws = this.ws; this.ws = null;
    if (ws) { ws.onopen = ws.onmessage = ws.onclose = ws.onerror = null; try { ws.close(); } catch {} }
    if (this.fim) return;
    clearTimeout(this.volta);
    this.volta = setTimeout(() => this.liga(), Math.min(15000, 800 * 2 ** this.tent++) + Math.random() * 500);
    if (era) this.aoMudar();
  }
  fecha() { this.fim = true; clearInterval(this.pulso); clearTimeout(this.volta); this.cai(); }
}

/* Canal da sala. Canais: 'h' (pro anfitrião), 'c' (pra todos), 'p.<id>' (só pra um jogador) */
class Rede {
  static async abre(codigo, brokers = BROKERS) {
    if (!globalThis.crypto?.subtle) throw new Error('inseguro');
    const r = new Rede();
    const base = await crypto.subtle.importKey('raw', enc.encode('naopode:' + codigo), 'PBKDF2', false, ['deriveBits']);
    const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('nao-pode-v1'), iterations: 120000 }, base, 384));
    r.chave = await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']);
    r.raiz = 'naopode1/' + Array.from(bits.slice(32), b => b.toString(16).padStart(2, '0')).join('') + '/';
    r.eu = Math.random().toString(36).slice(2, 10); r.n = 0; r.vistos = new Set();
    r.saida = r.entrada = Promise.resolve();
    r.aoReceber = () => {}; r.aoMudar = () => {};
    r.cs = brokers.map(b => new Mqtt(b, (t, d) => r.chega(t, d), () => r.aoMudar()));
    return r;
  }
  get ligados() { return this.cs.filter(c => c.pronto).length; }
  /* minha conexão está mesmo respondendo? (pra não culpar o anfitrião por queda minha) */
  vivo() { return this.cs.some(c => c.pronto && Date.now() - c.ultimo < 6000); }
  ouve(...canais) { for (const c of this.cs) c.assina(canais.map(x => this.raiz + x)); }
  larga(canal) { for (const c of this.cs) c.larga(this.raiz + canal); }
  manda(canal, d) {
    const txt = enc.encode(JSON.stringify({ i: this.eu + ':' + ++this.n, d }));
    this.saida = this.saida.then(async () => {
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, this.chave, txt));
      const pac = junta(iv, c);
      for (const m of this.cs) m.publica(this.raiz + canal, pac);
    }).catch(() => {});
  }
  chega(tema, dados) {
    if (!tema.startsWith(this.raiz) || dados.length < 29) return;
    this.entrada = this.entrada.then(async () => {
      const txt = dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: dados.subarray(0, 12) }, this.chave, dados.subarray(12)));
      const { i, d } = JSON.parse(txt);
      if (typeof i !== 'string' || i.startsWith(this.eu + ':') || this.vistos.has(i)) return;
      this.vistos.add(i);
      if (this.vistos.size > 800) this.vistos = new Set([...this.vistos].slice(-400));
      this.aoReceber(tema.slice(this.raiz.length), d);
    }).catch(() => {});
  }
  fecha() { this.saida.then(() => setTimeout(() => this.cs.forEach(c => c.fecha()), 60)); }
}

/* Mesma interface, mas entre os celulares da mesa de teste (iframes), usando a página-mãe como carteiro */
class RedeMesa {
  constructor() {
    this.canais = new Set(); this.aoReceber = () => {}; this.aoMudar = () => {}; this.ligados = 1;
    this.fn = e => { const m = e.data; if (e.source === parent && m?.np === 1 && this.canais.has(m.canal)) this.aoReceber(m.canal, m.d); };
    addEventListener('message', this.fn);
  }
  vivo() { return true; }
  ouve(...c) { c.forEach(x => this.canais.add(x)); }
  larga(c) { this.canais.delete(c); }
  manda(canal, d) { parent.postMessage({ np: 1, canal, d: JSON.parse(JSON.stringify(d)) }, '*'); }
  fecha() { removeEventListener('message', this.fn); }
}

Object.assign(NP, { Rede, RedeMesa, Mqtt, BROKERS });
})();
