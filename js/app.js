/* Cola tudo: cliques, teclado, som e efeitos em cima da sala. */
(() => {
const { Sala, Rede, RedeMesa, som, fx } = NP;
const $ = s => document.querySelector(s);
const par = new URLSearchParams(location.search);
const LETRAS = 'ABCDEFGHJKLMNPRSTUVXZ';
const guarda = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const le = (k, sessao) => { try { return JSON.parse((sessao ? sessionStorage : localStorage).getItem(k)); } catch { return null; } };
const novoId = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), x => (x % 36).toString(36)).join('');
const limpaCod = s => String(s || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 5);

const ui = {
  eu: { id: null, name: '', av: NP.sorteiaBoneco(), ...le('np:eu') },
  convite: limpaCod(location.hash).length === 5 ? limpaCod(location.hash) : null,
  sala: null, codigo: '', solo: false, modal: null, aviso: null, qr: '', mic: false, demora: false, indo: false,
  temMic: !!(globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition), som: som.pref,
  semRede: !!$('meta[name="np-sem-rede"]')
};
if (ui.semRede) ui.temMic = false;
ui.eu.id = null;
let v = null, evVisto = -1, falado = 0, fimEm = 0, correndo = false, segAnt = -1;

/* ---------- desenhar ---------- */
let pedido = false;
function pinta() { if (!pedido) { pedido = true; queueMicrotask(() => { pedido = false; desenha(); }); } }
function desenha() {
  const antes = $('.fundo .folha')?.getAttribute('aria-label');
  NP.tela.morfa($('#app'), NP.tela.tela(v, ui));
  document.body.className = v?.turn && v.phase !== 'lobby' ? 't' + (v.phase === 'over' ? (v.score[0] > v.score[1] ? 0 : 1) : v.turn.team) : ui.sala && v ? 'nolobby' : '';
  const f = $('.fundo .folha');
  if (f && f.getAttribute('aria-label') !== antes) (f.querySelector('.opcao, [aria-pressed="true"], input') || f.querySelector('button'))?.focus({ preventScroll: true, focusVisible: false });
  relogio();
}

/* ---------- zíper do tempo ---------- */
function relogio() {
  const z = $('.tempo'); if (!z || !v?.turn) return;
  const total = v.cfg.time * 1000, resta = correndo ? Math.max(0, fimEm - performance.now()) : v.turn.left;
  const s = Math.ceil(resta / 1000), larg = z.firstElementChild.clientWidth, x = larg * (1 - resta / total);
  z.style.setProperty('--x', x.toFixed(1) + 'px');
  if (s !== segAnt) {
    z.querySelector('.seg').textContent = s;
    z.classList.toggle('acabando', s <= 10);
    if (correndo && s <= 10 && s > 0 && segAnt > s) { som.toca(s <= 5 ? 'tiqueForte' : 'tique'); if (s <= 5) som.vibra(25); }
    segAnt = s;
  }
  if (correndo && !relogio.on) { relogio.on = true; requestAnimationFrame(function q() { relogio.on = false; relogio(); }); }
}

/* ---------- chegou visão nova ---------- */
function recebe(n) {
  const velha = v, novos = evVisto < 0 ? [] : n.ev.filter(e => e.n > evVisto);
  evVisto = Math.max(evVisto, n.ev.at(-1)?.n ?? 0);
  for (const e of novos) { try { acontece(e, n); } catch (x) { console.error(x); } }
  v = n;
  if (n.turn) {
    correndo = n.turn.run && n.phase === 'play'; fimEm = performance.now() + n.turn.left;
    if (velha?.phase !== n.phase) segAnt = -1;
    /* voz dos robôs */
    const ult = n.turn.feed.at(-1)?.n || 0;
    if (velha?.turnNo !== n.turnNo || ult < falado) falado = velha ? 0 : ult;
    for (const m of n.turn.feed) if (m.n > falado) {
      falado = m.n;
      const p = n.players.find(p => p.id === m.p);
      if (n.phase === 'play' && p?.bot && m.k === 'dica' && !ui.mic) som.diz(m.t, .8 + (p.av[3] % 5) * .15);
      if (m.k === 'chute' && m.p !== ui.eu.id || m.k === 'dica' && m.p !== ui.eu.id) som.toca('pop');
    }
  } else correndo = false;
  som.musica({ lobby: 'festa', ready: 'festa', sum: 'festa', over: 'festa', play: n.turn && n.turn.left < 12000 ? 'fim' : 'tensa' }[n.phase] || null);
  if (n.phase !== 'play' && n.phase !== 'freeze' || n.papel !== 'fala' && n.papel !== 'adivinha') mic(false);
  if (n.phase !== 'play') som.cala();
  if (velha && velha.phase !== n.phase) { if (n.phase !== 'over') fx.paraFesta(); if (ui.modal && n.phase !== 'lobby') ui.modal = null; }
  if (ui.mesa) parent.postMessage({ np: 2, i: +par.get('i'), nome: ui.eu.name, papel: n.phase === 'play' || n.phase === 'freeze' ? n.papel : n.phase, time: n.players.find(p => p.id === ui.eu.id)?.team ?? null }, '*');
  acordado();
  pinta();
}
const nome = (n, id) => n.players.find(p => p.id === id)?.name || v?.players.find(p => p.id === id)?.name || 'Alguém';
function acontece(e, n) {
  const meuTime = n.players.find(p => p.id === ui.eu.id)?.team;
  switch (e.k) {
    case 'join': som.toca('entra'); break;
    case 'shuffle': som.toca('pula'); break;
    case 'start': fx.confete(innerWidth / 2, innerHeight / 2, 80); break;
    case 'ready': som.toca('vez'); if (e.p === ui.eu.id) som.vibra([60, 60, 60]); break;
    case 'count': fx.contagem(3000); break;
    case 'play': som.toca('vai'); som.vibra(90); break;
    case 'ok': fx.cartaVoa(1); fx.acerto(e.w, meuTime === e.t); som.toca('ok'); if (meuTime === e.t) som.vibra(60); break;
    case 'skip': fx.cartaVoa(-1); som.toca('pula'); break;
    case 'buzz': som.toca('freia'); som.vibra(120); fx.treme(false); break;
    case 'heard': if (n.papel === 'fiscal') { som.toca('alerta'); som.vibra([40, 40, 40]); } break;
    case 'time': som.toca('gongo'); som.vibra(300); fx.aviso('Tempo!', 'tempo-acabou'); break;
    case 'foul': fx.naoPode({ said: e.said, w: e.w, acusador: nome(n, e.by), culpado: nome(n, e.giver), boneco: NP.boneco((n.players.find(p => p.id === e.giver) || { av: [0, 0, 0, 8, 0] }).av, { fita: true }) }); break;
    case 'over': som.toca('fanfarra'); som.vibra([80, 60, 80, 60, 200]); fx.festa(e.t ? ['#18bfae', '#fff', '#ffc21a', '#0a7d73'] : ['#ffc21a', '#fff', '#ef2b41', '#ff9f1c']); break;
  }
}

let tAviso;
function avisa(t, ms = 3200) { ui.aviso = t; pinta(); clearTimeout(tAviso); tAviso = ms && setTimeout(() => { ui.aviso = null; pinta(); }, ms); }

/* ---------- entrar e sair de salas ---------- */
const link = () => location.href.split(/[?#]/)[0] + '#' + ui.codigo;
function minhaAba(cod) {
  if (ui.mesa) return 'aba' + par.get('i');
  const k = 'np:aba:' + cod, a = le(k, true) || novoId();
  try { sessionStorage.setItem(k, JSON.stringify(a)); } catch {}
  return a;
}
function minhaId(cod) {
  let id = le('np:pid:' + cod, true);
  if (!id) { const u = le('np:ultima'); id = u && u.cod === cod && Date.now() - u.em < 4 * 3600e3 ? u.id : novoId(); }
  return usaId(cod, id);
}
function usaId(cod, id) {
  if (ui.mesa) return 'mesa00' + par.get('i');
  try { sessionStorage.setItem('np:pid:' + cod, JSON.stringify(id)); } catch {}
  guarda('np:ultima', { cod, id, em: Date.now() });
  return id;
}
function pronta(s) {
  ui.sala = s; v = null; evVisto = -1; falado = 0; ui.demora = false; ui.modal = null;
  s.aoVer = recebe;
  s.aoReagir = (id, e) => { if (['😂', '👏', '🔥', '😱', '🤦'].includes(e)) { fx.emoji(e); som.toca('pop'); } };
  s.aoStatus = () => {
    const semNet = s.rede && !s.rede.ligados, semDono = s.perdido;
    if (semNet && s.v) avisa('Sem conexão. Tentando voltar...', 0);
    else if (semDono) avisa('Esperando o dono da sala voltar...', 0);
    else if (ui.aviso?.endsWith('...')) avisa(null, 1);
  };
  s.aoSair = async m => {
    if (m === 'dup') { const c = ui.codigo; s.sai(); usaId(c, novoId()); return entra(c); }
    sai(false); avisa(m === 'cheia' ? 'Essa sala está cheia.' : 'Você saiu da sala.');
  };
}
async function rede(cod) {
  if (ui.mesa) return new RedeMesa();
  return Rede.abre(cod);
}
async function comRede(fn) {
  if (ui.indo) return;
  ui.indo = true; pinta();
  try { await fn(); }
  catch (e) { console.error(e); avisa(e.message === 'inseguro' ? 'O navegador só libera salas online em endereço https.' : 'Não deu pra conectar. Tenta de novo?'); }
  ui.indo = false; pinta();
}
function firmaNome() { ui.eu.name = NP.texto.limpa(ui.eu.name, 14) || 'Fulano ' + (10 + Math.floor(Math.random() * 90)); if (!ui.mesa) guarda('np:eu', { name: ui.eu.name, av: ui.eu.av }); }
const cria = () => comRede(async () => {
  firmaNome();
  const cod = ui.mesa || Array.from(crypto.getRandomValues(new Uint8Array(5)), x => LETRAS[x % LETRAS.length]).join('');
  ui.codigo = cod; ui.solo = false; ui.eu.id = usaId(cod, novoId());
  const s = new Sala({ codigo: cod, eu: ui.eu, aba: minhaAba(cod), rede: await rede(cod) });
  pronta(s); marca();
  s.cria();
});
const entra = cod => comRede(async () => {
  firmaNome();
  ui.codigo = cod; ui.solo = false; ui.eu.id = minhaId(cod);
  const g = !ui.mesa && le('np:host:' + cod, true);
  const s = new Sala({ codigo: cod, eu: ui.eu, aba: minhaAba(cod), rede: await rede(cod) });
  pronta(s); marca();
  g && Date.now() - g.em < 15 * 60e3 && g.S.auth === ui.eu.id ? s.retoma(g) : s.entra();
  setTimeout(() => { if (ui.sala === s && !v) { ui.demora = true; pinta(); } }, 9000);
});
function solo() {
  firmaNome();
  ui.codigo = 'TREINO'; ui.solo = true; ui.eu.id = novoId();
  const s = new Sala({ codigo: 'TREINO', eu: ui.eu, rede: null });
  pronta(s); s.cria(); s.age({ a: 'fill' });
}
function marca() {
  if (ui.mesa) return;
  history.replaceState(null, '', '#' + ui.codigo);
  try { ui.qr = NP.qr(link()); } catch { ui.qr = ''; }
}
function sai(avisar = true) {
  ui.sala?.sai();
  ui.sala = null; v = null; ui.modal = null; ui.convite = null; ui.aviso = null; correndo = false;
  mic(false); som.cala(); fx.paraFesta(); som.musica(null);
  try { history.replaceState(null, '', location.pathname + location.search); } catch {}
  pinta();
}

/* ---------- tela acesa ---------- */
let trava;
async function acordado() {
  if (trava || !navigator.wakeLock || document.hidden) return;
  try { trava = await navigator.wakeLock.request('screen'); trava.addEventListener('release', () => { trava = null; }); } catch { trava = null; }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && ui.sala) { trava = null; acordado(); } });

/* ---------- microfone: ouve a dica (ou o palpite) e manda como texto ---------- */
let rec;
function mic(liga) {
  if (!liga) { if (ui.mic) { ui.mic = false; pinta(); } try { rec?.abort(); } catch {} rec = null; return; }
  const R = globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition;
  if (!R || rec) return;
  som.cala();
  const r = rec = new R();
  r.lang = 'pt-BR'; r.continuous = true; r.interimResults = false;
  r.onresult = e => {
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const t = e.results[i][0].transcript.trim();
      if (e.results[i].isFinal && t) ui.sala?.age(v?.papel === 'fala' ? { a: 'clue', t, via: 'voz' } : { a: 'guess', t });
    }
  };
  r.onerror = e => {
    if (e.error === 'no-speech' || e.error === 'aborted') return;
    mic(false); avisa(e.error === 'not-allowed' ? 'O navegador não liberou o microfone.' : 'O microfone não funcionou aqui.');
  };
  r.onend = () => { if (rec === r && ui.mic) setTimeout(() => { try { if (rec === r) r.start(); } catch {} }, 250); };
  try { r.start(); ui.mic = true; } catch { rec = null; }
  pinta();
}

/* ---------- ações dos botões ---------- */
const age = a => ui.sala?.age(a);
let ultRe = 0;
const ACAO = {
  criar: cria, solo, entrar: () => entra(ui.convite), sair: () => sai(),
  semconvite: () => { ui.convite = null; },
  sorteia: () => { ui.eu.av = NP.sorteiaBoneco(); salvaPerfil(); },
  peca: d => { const i = +d.i; ui.eu.av = ui.eu.av.map((x, k) => k === i ? (x + 1) % NP.LIMITES_BONECO[i] : x); salvaPerfil(); },
  modal: d => { ui.modal = d.m; }, fecha: () => { ui.modal = null; },
  time: d => age({ a: 'team', t: d.t === '' ? null : +d.t }),
  bot: d => age({ a: 'bot', t: +d.t }), tira: d => age({ a: 'kick', p: d.p }),
  embaralha: () => age({ a: 'shuffle' }), completa: () => age({ a: 'fill' }), comeca: () => age({ a: 'start' }),
  cfg: d => age({ a: 'cfg', k: d.c, v: JSON.parse(d.v) }),
  baralho: d => { const c = v.cfg.cats, n = c.includes(d.b) ? c.filter(x => x !== d.b) : [...c, d.b]; n.length ? age({ a: 'cfg', k: 'cats', v: n }) : avisa('Deixa pelo menos um baralho.'); },
  rasga: d => age({ a: 'rmCard', id: d.id }),
  convidar: async () => {
    const url = link(), texto = `Bora jogar Não Pode! Sala ${ui.codigo}`;
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ title: 'Não Pode!', text: texto, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(url); avisa('Link copiado! É só colar no grupo.'); } catch { ui.modal = 'qr'; pinta(); }
  },
  valendo: () => age({ a: 'begin' }), passa: () => age({ a: 'pass' }),
  acertou: () => v?.turn?.card && age({ a: 'ok', c: v.turn.card.id }),
  pula: () => v?.turn?.card && age({ a: 'skip', c: v.turn.card.id }),
  flagra: () => age({ a: 'buzz' }), alarme: () => age({ a: 'unbuzz' }),
  foi: d => age({ a: 'pick', i: +d.i, prev: !!d.prev }),
  proximo: () => age({ a: 'next', n: v.turnNo }), denovo: () => age({ a: 'again' }), lobby: () => { ui.modal = null; age({ a: 'again' }); },
  ajusta: d => age({ a: 'adj', t: +d.t, d: +d.d }),
  som: d => som.muda(d.s), mic: () => mic(!ui.mic),
  re: d => { const t = Date.now(); if (t - ultRe < 220) return; ultRe = t; ui.sala?.reage(d.e); }
};
const SEM_CLIQUE = new Set(['flagra', 'acertou', 'pula', 're', 'foi']);
function salvaPerfil() {
  if (!ui.mesa) guarda('np:eu', { name: ui.eu.name, av: ui.eu.av });
  if (ui.sala && v) age({ a: 'profile', name: ui.eu.name, av: ui.eu.av });
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]');
  if (!b || b.disabled || b.classList.contains('fundo') && e.target !== b) return;
  if (!SEM_CLIQUE.has(b.dataset.a)) som.toca('clique');
  ACAO[b.dataset.a]?.(b.dataset); pinta();
});
document.addEventListener('input', e => {
  if (e.target.dataset.i === 'nome') { ui.eu.name = e.target.value; clearTimeout(salvaPerfil.t); salvaPerfil.t = setTimeout(salvaPerfil, 500); }
  if (e.target.id === 'cod') e.target.value = limpaCod(e.target.value);
});
document.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, q = f.dataset.f;
  if (q === 'codigo') { const c = limpaCod(f.c.value); c.length === 5 ? entra(c) : avisa('O código tem 5 letras.'); }
  if (q === 'fala') { const t = f.t.value.trim(); if (t) { age(v.papel === 'fala' ? { a: 'clue', t, via: 'txt' } : { a: 'guess', t }); f.t.value = ''; } f.t.focus(); }
  if (q === 'carta') {
    const w = f.w.value.trim(), no = [...f.querySelectorAll('[name=n]')].map(x => x.value.trim()).filter(Boolean);
    if (w && no.length >= 3) { age({ a: 'addCard', w, no }); f.reset(); f.w.focus(); som.toca('ok'); avisa('Carta no baralho!'); }
  }
});
/* atalhos no computador */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && ui.modal) { ui.modal = null; return pinta(); }
  if (!v?.turn || ui.modal || e.repeat || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
  const esp = e.code === 'Space' || e.key === 'Enter';
  if (v.phase === 'freeze' && v.turn.buzz.by === ui.eu.id) {
    if (/^[1-6]$/.test(e.key)) { const b = document.querySelectorAll('.picker > .opcoes .opcao')[e.key - 1]; b?.click(); e.preventDefault(); }
    return;
  }
  if (e.target.closest?.('button') && esp && !e.target.matches('.naopode-btn, .acertou, .pular')) return;
  if (v.phase === 'play' && v.papel === 'fiscal' && esp) { e.preventDefault(); ACAO.flagra(); }
  if (v.phase === 'play' && v.papel === 'fala' && esp) { e.preventDefault(); ACAO.acertou(); }
  if (v.phase === 'play' && v.papel === 'fala' && e.key === 'ArrowRight') { e.preventDefault(); ACAO.pula(); }
});
/* os olhos do mascote seguem o dedo */
addEventListener('pointermove', e => {
  const p = $('.pupilas'); if (!p) return;
  const r = p.closest('svg').getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height * .34, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 200);
  p.style.transform = `translate(${dx / d * 24 * k}px,${dy / d * 22 * k}px)`;
}, { passive: true });
addEventListener('hashchange', () => {
  const c = limpaCod(location.hash);
  if (c.length === 5 && c !== ui.codigo && !ui.sala) { ui.convite = c; pinta(); }
});

/* teclado virtual: encolhe o jogo pra caber no que sobrou da tela (o iPhone não faz isso sozinho) */
const vv = globalThis.visualViewport;
function altura() {
  const a = vv && vv.scale < 1.05 ? vv.height : innerHeight, digitando = /INPUT/.test(document.activeElement?.tagName);
  document.documentElement.style.setProperty('--alt', Math.round(a) + 'px');
  $('#app').classList.toggle('baixinho', a < 560 && innerWidth < 700);
  if (digitando && v?.turn) scrollTo(0, 0);
}
vv?.addEventListener('resize', altura); vv?.addEventListener('scroll', altura); addEventListener('resize', altura);

/* ---------- começo ---------- */
altura();
fx.prepara();
if (par.has('mesa')) {
  ui.mesa = limpaCod(par.get('mesa')) || 'MESAA';
  ui.eu.name = par.get('nome') || 'Teste'; ui.eu.av = [+par.get('i') % 6, (+par.get('i') + 2) % 6, +par.get('i') % 6, (+par.get('i') * 3 + 1) % 10, (+par.get('i') + 1) % 7];
  if (par.has('mudo')) som.emudece();
  par.has('dono') ? cria() : entra(ui.mesa);
} else if (ui.convite && le('np:pid:' + ui.convite, true) && ui.eu.name) entra(ui.convite);
desenha();
document.fonts?.ready.then(() => document.body.classList.add('pronto-fonte'));
NP.depura = { ui, get v() { return v; } };
})();
