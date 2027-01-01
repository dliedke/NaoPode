/* Cola tudo: cliques, teclado, som, vozes, luzes e efeitos em cima da sala. */
(() => {
const { Sala, Rede, RedeMesa, cofre, som, voz, luz, fx, narrador, lingua, tr } = NP;
const $ = s => document.querySelector(s);
const par = new URLSearchParams(location.search);
const LETRAS = 'ABCDEFGHJKLMNPRSTUVXZ';
const guarda = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const le = (k, sessao) => { try { return JSON.parse((sessao ? sessionStorage : localStorage).getItem(k)); } catch { return null; } };
const novoId = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), x => (x % 36).toString(36)).join('');
const limpaCod = s => String(s || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 5);

/* o endereço diz onde a aba estava: "#ABCDE" é uma sala, "#treino" é o treino com robôs */
const TREINO = 'TREINO';
function endereco() {
  const { cod, lingua: l } = lingua.doLink(location.hash), treino = cod === 'treino', c = limpaCod(cod);
  return { cod: !treino && c.length === 5 ? c : null, treino, lingua: l };
}
const chegou = endereco();
const ui = {
  eu: { id: null, name: '', av: NP.sorteiaBoneco(), ...le('np:eu') },
  convite: chegou.cod, volta: null,
  sala: null, codigo: '', solo: false, modal: null, aviso: null, qr: '', mic: false, demora: false, indo: false,
  temMic: !!(globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition), som: som.pref, narra: som.pref.narra ?? true,
  semRede: !!$('meta[name="np-sem-rede"]')
};
if (ui.semRede) ui.temMic = false;
ui.eu.id = null;
let v = null, evVisto = -1, falado = 0, fimEm = 0, correndo = false, segAnt = -1, cena = 0;

/* ---------- língua ---------- */
/* na capa vale a do convite, a última escolhida aqui ou a do aparelho; dentro da sala, a da sala */
function falaEm(l) {
  lingua.usa(l);
  document.documentElement.lang = lingua.LINGUAS[lingua.atual].fala;
  document.title = tr('Não Pode!');
  voz.cala(); voz.acha();
  if (ui.sala) marca();
}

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
    if (correndo && s === 10 && segAnt === 11) { som.musica('fim'); narra('dez', {}, voz.PALPITE); }
    segAnt = s;
    ambiente();
  }
  if (correndo && !relogio.on) { relogio.on = true; requestAnimationFrame(function q() { relogio.on = false; relogio(); }); }
}

/* a luz da sala segue o jogo: vermelho no fim do tempo, fogo pra quem embalou */
function ambiente() {
  const T = v?.turn, p = v?.phase;
  luz.clima(p !== 'play' || !T ? '' : correndo && fimEm - performance.now() <= 10000 ? 'perigo' : narrador.seguidas(T.log) > 2 ? 'fogo' : '');
}

/* ---------- narrador ---------- */
/* numa sala com todo mundo junto, vários celulares narrando fora de sincronia viram bagunça:
   no automático só um narra, o primeiro da plateia (a TV) ou, sem plateia, o anfitrião */
function narraAqui(n) {
  if (som.pref.narra !== null) return som.pref.narra;
  if (ui.mesa) return !som.mudo;
  if (!n || ui.solo) return true;
  const tv = n.players.find(p => p.team === null && p.on);
  return (tv ? tv.id : n.auth) === ui.eu.id;
}
/* quem dá as dicas está com o microfone ligado? Então nenhum aparelho fala durante o turno: a voz do jogo cairia na escuta como se fosse dica */
const escutando = x => ui.mic || !!x?.turn?.feed.some(m => m.k === 'voz');
function narra(tipo, dados, peso) { if (ui.narra && !ui.mic && !(peso === voz.PALPITE && escutando(v))) voz.narrador(narrador.frase(tipo, dados), peso); }
/* só acontece se a tela ainda for a mesma */
function logo(ms, fn) { const c = cena; setTimeout(() => { if (c === cena) fn(); }, ms); }

/* ---------- chegou visão nova ---------- */
function recebe(n) {
  n.cfg = { ...NP.PADRAO, ...n.cfg }; /* o anfitrião pode estar com o jogo antigo aberto */
  if (n.cfg.lang !== lingua.atual) falaEm(n.cfg.lang);
  const velha = v, novos = evVisto < 0 ? [] : n.ev.filter(e => e.n > evVisto);
  evVisto = Math.max(evVisto, n.ev.at(-1)?.n ?? 0);
  ui.narra = narraAqui(n);
  if (velha?.phase !== n.phase || velha.turnNo !== n.turnNo) cena++;
  if (velha?.phase === 'play' && n.phase !== 'play') voz.cala();
  if (n.turn) {
    correndo = n.turn.run && n.phase === 'play'; fimEm = performance.now() + n.turn.left;
    if (velha?.phase !== n.phase) segAnt = -1;
    /* cada boneco lê com a própria voz o que foi digitado */
    const ult = n.turn.feed.at(-1)?.n || 0;
    if (velha?.turnNo !== n.turnNo || ult < falado) falado = velha ? 0 : ult;
    for (const m of n.turn.feed) if (m.n > falado) {
      falado = m.n;
      const p = n.players.find(p => p.id === m.p);
      if (n.phase === 'play' && p && p.id !== ui.eu.id && som.pref.voz && !escutando(n) && (m.k === 'dica' || m.k === 'chute')) voz.boneco(m.t, p.av, m.k === 'dica' ? voz.DICA : voz.PALPITE);
      if (m.k === 'chute' && m.p !== ui.eu.id || m.k === 'dica' && m.p !== ui.eu.id) som.toca('pop');
    }
  } else correndo = false;
  for (const e of novos) { try { acontece(e, n, novos); } catch (x) { console.error(x); } }
  v = n;
  if (!velha) lembra();
  if (!velha && n.phase === 'lobby') narra('chegada');
  som.musica({ lobby: 'festa', ready: 'festa', sum: 'festa', over: fx.emSuspense() ? null : 'campeao', play: n.turn && n.turn.left < 12000 ? 'fim' : 'tensa' }[n.phase] || null);
  if (n.phase !== 'play' && n.phase !== 'freeze' || n.papel !== 'fala' && n.papel !== 'adivinha') mic(false);
  if (velha && velha.phase !== n.phase) { if (n.phase !== 'over') fx.paraFesta(); if (ui.modal && n.phase !== 'lobby') ui.modal = null; }
  if (ui.mesa) parent.postMessage({ np: 2, i: +par.get('i'), nome: ui.eu.name, papel: n.phase === 'play' || n.phase === 'freeze' ? n.papel : n.phase, time: n.players.find(p => p.id === ui.eu.id)?.team ?? null, lang: lingua.atual }, '*');
  acordado();
  ambiente();
  pinta();
}
const nome = (n, id) => n.players.find(p => p.id === id)?.name || v?.players.find(p => p.id === id)?.name || tr('Alguém');
const CORES_TIME = [['#ffc21a', '#fff', '#ef2b41', '#ff9f1c'], ['#18bfae', '#fff', '#ffc21a', '#8f7bff']];
function acontece(e, n, novos) {
  const eu = n.players.find(p => p.id === ui.eu.id), quem = e.p && n.players.find(p => p.id === e.p), T = n.turn, time = tr(NP.TIMES[e.t]);
  switch (e.k) {
    case 'join':
      som.toca('entra');
      if (e !== novos.findLast(x => x.k === 'join') || !quem || e.p === ui.eu.id || n.phase !== 'lobby') break;
      if (!quem.bot) narra('entrou', { nome: quem.name });
      else if (som.pref.voz) voz.boneco(narrador.frase('robo', { nome: quem.name }), quem.av);
      break;
    case 'shuffle': som.toca('pula'); som.toca('badum'); narra('sorteio'); break;
    case 'start': som.toca('abre'); luz.clarao('#fff', 800, 1); fx.confete(innerWidth / 2, innerHeight / 2, 120, 14); break;
    case 'ready': {
      const abre = novos.some(x => x.k === 'start'), d = { nome: nome(n, e.p), time };
      if (!abre) som.toca('vez');
      if (e.p === ui.eu.id) som.vibra([60, 60, 60]);
      logo(abre ? 700 : 350, () => narra(abre ? 'abertura' : n.extra ? 'desempate' : e.p === ui.eu.id && ui.solo ? 'minhavez' : 'vez', d));
      break;
    }
    case 'count': fx.contagem(3000); break;
    case 'play': som.toca('vai'); som.vibra(90); luz.clarao('#fff', 700, .9); narra('valendo'); break;
    case 'ok': {
      const q = narrador.seguidas(T.log), meu = eu?.team === e.t;
      fx.cartaVoa(1); fx.acerto(e.w, meu, e.t, q, narrador.embalo(q));
      som.toca('ok', q); if (meu) som.vibra(q > 2 ? [60, 40, 60, 40, 90] : 60);
      if (q > 2) { logo(260, () => som.toca(q > 4 ? 'torcida' : 'corneta')); fx.torcida(['🔥', '👏'], Math.min(q, 6)); }
      /* com dica falada, o narrador só se mete quando o time embala, pra não atrapalhar quem fala */
      if (n.chat || q > 2) narra(q > 1 ? 'seguidas' + Math.min(q, 6) : 'acerto', { n: q }, voz.PALPITE);
      break;
    }
    case 'skip': fx.cartaVoa(-1); som.toca('pula'); if (n.chat) narra('pulou', {}, voz.PALPITE); break;
    case 'buzz': som.toca('freia'); som.vibra(120); fx.treme(false); luz.clarao('#ef2b41', 600, .9); narra('apertou', { nome: nome(n, e.p) }); break;
    case 'unbuzz': som.toca('badum'); narra('alarme', {}, voz.PALPITE); break;
    case 'heard': if (n.papel === 'fiscal') { som.toca('alerta'); som.vibra([40, 40, 40]); } break;
    case 'time': {
      const q = T.log.filter(l => l.r === 'ok').length, d = { time: tr(NP.TIMES[T.team]), pontos: narrador.pontos(q) };
      som.toca('gongo'); som.vibra(300); fx.aviso(tr('Tempo!'), 'tempo-acabou'); luz.clarao('#fff', 800, .9);
      logo(900, () => {
        som.toca(q ? q > 2 ? 'torcida' : 'palmas' : 'trombone');
        if (ui.narra) voz.narrador(narrador.frase(q ? 'tempo' : 'tempoZero', d) + (T.missed.length ? ' ' + narrador.frase('mosca') : ''));
      });
      break;
    }
    case 'foul':
      fx.naoPode({ said: e.said, w: e.w, acusador: nome(n, e.by), culpado: nome(n, e.giver), boneco: NP.boneco((n.players.find(p => p.id === e.giver) || { av: [0, 0, 0, 8, 0] }).av, { fita: true }) });
      fx.torcida(['😱', '🤦', '😂'], 5);
      logo(1100, () => narra('flagra', { nome: nome(n, e.giver), palavra: e.said }));
      break;
    case 'over': {
      const g = NP.tela.premios(n)[0], d = { time, a: n.score[e.t], b: n.score[1 - e.t] };
      som.toca('rufo', 2); narra('suspense');
      fx.suspense(2200, () => {
        som.musica('campeao'); som.toca('fanfarra'); som.toca('torcida'); som.vibra([80, 60, 80, 60, 200]); fx.festa(CORES_TIME[e.t]);
        logo(500, () => { if (ui.narra) voz.narrador(narrador.frase('fim', d) + (g ? ' ' + narrador.frase('premio', { premio: g[0], nome: g[1].name }) : '')); });
      });
      break;
    }
  }
}
/* cada emoji tem seu barulho; quem dispara em rajada ganha só estalinhos */
const BARULHO = { '😂': 'risada', '👏': 'palmas', '🔥': 'fogo', '😱': 'grito', '🤦': 'trombone', '📢': 'corneta' }, tocou = {};
function reagiu(e) {
  if (!NP.tela.EMOJIS.includes(e)) return;
  const t = performance.now(), pode = t - (tocou[e] || -1e4) > 1200;
  if (pode) tocou[e] = t;
  fx.emoji(e); som.toca(pode ? BARULHO[e] : 'pop');
}

let tAviso;
function avisa(t, ms = 3200) { ui.aviso = t; pinta(); clearTimeout(tAviso); tAviso = ms && setTimeout(() => { ui.aviso = null; pinta(); }, ms); }

/* ---------- entrar e sair de salas ---------- */
/* o convite leva a língua da sala: quem abre já cai nela, e a prévia no grupo sai nela também */
const link = () => new URL(lingua.LINGUAS[lingua.atual].pasta + '#' + ui.codigo, location.href.split(/[?#]/)[0]).href;
/* Quem eu sou na sala fica na aba e também no aparelho, pra dar pra voltar mesmo que o Chrome tenha jogado a aba fora.
   A trava mostra pras outras abas que este lugar está em uso; o navegador a solta quando a aba morre. */
const trancaDe = u => `np:${u.cod}:${u.id}`;
let destranca = () => {};
function tranca(u) {
  destranca();
  const fim = new Promise(r => { destranca = r; });
  navigator.locks?.request(trancaDe(u), () => fim).catch(() => {});
}
/* null quando o navegador não sabe dizer */
async function livre(u) { try { return !(await navigator.locks.query()).held.some(l => l.name === trancaDe(u)); } catch { return null; } }
function ultima() { const u = le('np:ultima'); return u?.aba && Date.now() - u.em < NP.VALE ? u : null; }
let lugar = null;
function souEu(u) {
  if (ui.mesa) return { id: 'mesa00' + par.get('i'), aba: 'aba' + par.get('i') };
  try { sessionStorage.setItem('np:pid:' + u.cod, JSON.stringify(u.id)); sessionStorage.setItem('np:aba:' + u.cod, JSON.stringify(u.aba)); } catch {}
  tranca(lugar = u);
  return u;
}
/* só depois de entrar de verdade: código errado não vira sala pra voltar */
function lembra() { if (lugar && v) guarda('np:ultima', { ...lugar, em: Date.now() }); }
async function quemSou(cod) {
  let id = le('np:pid:' + cod, true), aba = le('np:aba:' + cod, true);
  const u = ultima();
  /* com a outra aba ainda aberta, a "aba" nova é que avisa o anfitrião que somos dois */
  if (!id && u?.cod === cod) { id = u.id; if (await livre(u)) aba = u.aba; }
  return souEu({ cod, id: id || novoId(), aba: aba || novoId() });
}
function pronta(s) {
  ui.sala = s; v = null; evVisto = -1; falado = 0; ui.demora = false; ui.modal = null; ui.volta = null;
  s.aoVer = recebe;
  s.aoReagir = (id, e) => reagiu(e);
  s.aoStatus = () => {
    const semNet = s.rede && !s.rede.ligados, semDono = s.perdido;
    if (semNet && s.v) avisa(tr('Sem conexão. Tentando voltar...'), 0);
    else if (semDono) avisa(tr('Esperando o dono da sala voltar...'), 0);
    else if (ui.aviso?.endsWith('...')) avisa(null, 1);
  };
  s.aoSair = async m => {
    if (m === 'dup') { const c = ui.codigo; s.sai(); souEu({ cod: c, id: novoId(), aba: novoId() }); return entra(c); }
    sai(false); avisa(m === 'cheia' ? tr('Essa sala está cheia.') : tr('Você saiu da sala.'));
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
  catch (e) { console.error(e); avisa(e.message === 'inseguro' ? tr('O navegador só libera salas online em endereço https.') : tr('Não deu pra conectar. Tenta de novo?')); }
  ui.indo = false; pinta();
}
function firmaNome() { ui.eu.name = NP.texto.limpa(ui.eu.name, 14) || tr('Fulano {n}', { n: 10 + Math.floor(Math.random() * 90) }); if (!ui.mesa) guarda('np:eu', { name: ui.eu.name, av: ui.eu.av }); }
const cria = () => comRede(async () => {
  firmaNome();
  const cod = ui.mesa || Array.from(crypto.getRandomValues(new Uint8Array(5)), x => LETRAS[x % LETRAS.length]).join('');
  const eu = souEu({ cod, id: novoId(), aba: novoId() });
  ui.codigo = cod; ui.solo = false; ui.eu.id = eu.id;
  const s = new Sala({ codigo: cod, eu: ui.eu, aba: eu.aba, rede: await rede(cod), guarda: !ui.mesa });
  pronta(s); marca();
  s.cria(lingua.atual);
});
const entra = cod => comRede(async () => {
  firmaNome();
  const eu = await quemSou(cod), g = !ui.mesa && cofre.pega(cod);
  ui.codigo = cod; ui.solo = false; ui.eu.id = eu.id;
  const s = new Sala({ codigo: cod, eu: ui.eu, aba: eu.aba, rede: await rede(cod), guarda: !ui.mesa });
  pronta(s); marca();
  g && g.S.auth === ui.eu.id ? s.retoma(g) : s.entra();
  setTimeout(() => { if (ui.sala === s && !v) { ui.demora = true; pinta(); } }, 9000);
});
/* g: treino guardado, pra continuar de onde parou */
function solo(g) {
  firmaNome();
  ui.codigo = TREINO; ui.solo = true; ui.eu.id = souEu({ cod: TREINO, id: g ? g.S.auth : novoId(), aba: novoId() }).id;
  const s = new Sala({ codigo: TREINO, eu: ui.eu, rede: null });
  pronta(s); marca();
  if (g) return s.retoma(g);
  s.cria(lingua.atual); s.age({ a: 'fill' });
}
function volta(cod) {
  if (cod !== TREINO) { entra(cod); return true; }
  const g = cofre.pega(TREINO), meu = le('np:pid:' + TREINO, true);
  if (!g || meu && meu !== g.S.auth) return false;
  solo(g);
  return true;
}
/* A aba recarregou, ou o Chrome a descartou: volta sozinha pra onde estava. Quem abriu o jogo do zero ganha um botão pra voltar */
async function recomeca() {
  cofre.limpa();
  if (!ui.eu.name) return;
  const cod = chegou.treino ? TREINO : ui.convite, u = ultima();
  const minha = cod && (le('np:pid:' + cod, true) || u?.cod === cod && await livre(u));
  if (ui.sala || ui.indo || minha && volta(cod)) return;
  if (!ui.convite && u && (u.cod !== TREINO || cofre.pega(TREINO)) && await livre(u) !== false) { ui.volta = u.cod; pinta(); }
}
function marca() {
  if (ui.mesa) return;
  if (ui.solo) { try { history.replaceState(null, '', '#treino'); } catch {} return; }
  history.replaceState(null, '', '#' + ui.codigo + (lingua.atual === 'pt' ? '' : '-' + lingua.atual));
  try { ui.qr = NP.qr(link()); } catch { ui.qr = ''; }
}
function sai(avisar = true) {
  ui.sala?.sai();
  /* saiu porque quis (ou foi tirado): não tem mais pra onde voltar */
  if (v && lugar && le('np:ultima')?.id === lugar.id) try { localStorage.removeItem('np:ultima'); } catch {}
  destranca(); lugar = null;
  ui.sala = null; v = null; ui.modal = null; ui.convite = null; ui.aviso = null; correndo = false;
  cena++; ui.narra = narraAqui(null);
  mic(false); voz.cala(); fx.paraFesta(); som.musica(null); luz.clima('');
  try { history.replaceState(null, '', location.pathname + location.search); } catch {}
  pinta();
}

/* ---------- tela acesa ---------- */
let trava;
async function acordado() {
  if (trava || !navigator.wakeLock || document.hidden) return;
  try { trava = await navigator.wakeLock.request('screen'); trava.addEventListener('release', () => { trava = null; }); } catch { trava = null; }
}
document.addEventListener('visibilitychange', () => {
  if (!ui.sala) return;
  if (!document.hidden) { trava = null; acordado(); return ui.sala.tick(); }
  ui.sala.salva(); lembra(); /* o prazo pra voltar conta de quando a pessoa saiu daqui, não de quando entrou na sala */
});

addEventListener('pagehide', () => ui.sala?.salva());

/* ---------- microfone: ouve a dica (ou o palpite) e manda como texto ---------- */
let rec;
function mic(liga) {
  if (!liga) { if (ui.mic) { ui.mic = false; pinta(); } try { rec?.abort(); } catch {} rec = null; return; }
  const R = globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition;
  if (!R || rec) return;
  voz.cala();
  const r = rec = new R();
  r.lang = lingua.LINGUAS[lingua.atual].fala; r.continuous = true; r.interimResults = false;
  r.onresult = e => {
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const t = e.results[i][0].transcript.trim();
      if (e.results[i].isFinal && t) ui.sala?.age(v?.papel === 'fala' ? { a: 'clue', t, via: 'voz' } : { a: 'guess', t });
    }
  };
  r.onerror = e => {
    if (e.error === 'no-speech' || e.error === 'aborted') return;
    mic(false); avisa(e.error === 'not-allowed' ? tr('O navegador não liberou o microfone.') : tr('O microfone não funcionou aqui.'));
  };
  r.onend = () => { if (rec === r && ui.mic) setTimeout(() => { try { if (rec === r) r.start(); } catch {} }, 250); };
  try { r.start(); ui.mic = true; } catch { rec = null; }
  pinta();
}

/* ---------- ações dos botões ---------- */
const age = a => ui.sala?.age(a);
let ultRe = 0;
const ACAO = {
  criar: cria, solo: () => solo(), volta: () => volta(ui.volta), entrar: () => entra(ui.convite), sair: () => sai(),
  semconvite: () => { ui.convite = null; },
  lingua: d => { falaEm(d.l); guarda('np:lingua', d.l); },
  sorteia: () => { ui.eu.av = NP.sorteiaBoneco(); som.toca('boing'); salvaPerfil(); },
  cutuca: () => {
    som.toca('boing'); som.vibra(40); narra('cutuca');
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) $('.mascote')?.animate([{ transform: 'none' }, { transform: 'scale(1.1,.88) rotate(-3deg)' }, { transform: 'scale(.94,1.08) rotate(3deg)' }, { transform: 'scale(1.03,.98)' }, { transform: 'none' }], { duration: 480, easing: 'ease-out' });
    const r = $('.mascote')?.getBoundingClientRect(); if (r) fx.estrelada(r.left + r.width / 2, r.top + r.height * .4, 22, 8, ['#fff', '#ffc21a', '#8f7bff']);
  },
  ouvevoz: () => { if (!som.pref.som) return avisa(tr('Os efeitos sonoros estão desligados no menu.')); if (!voz.tem) return avisa(tr('Este aparelho não tem voz em português.')); voz.boneco(narrador.frase('teste', { nome: ui.eu.name || 'eu' }), ui.eu.av, voz.SHOW); },
  peca: d => { const i = +d.i; ui.eu.av = ui.eu.av.map((x, k) => k === i ? (x + 1) % NP.LIMITES_BONECO[i] : x); som.toca('boing'); salvaPerfil(); },
  modal: d => { ui.modal = d.m; }, fecha: () => { ui.modal = null; },
  time: d => age({ a: 'team', t: d.t === '' ? null : +d.t }),
  bot: d => age({ a: 'bot', t: +d.t }), tira: d => age({ a: 'kick', p: d.p }),
  embaralha: () => age({ a: 'shuffle' }), completa: () => age({ a: 'fill' }), comeca: () => age({ a: 'start' }),
  cfg: d => { const x = JSON.parse(d.v); if (d.c === 'lang' && !ui.mesa) guarda('np:lingua', x); age({ a: 'cfg', k: d.c, v: x }); },
  baralho: d => { const c = v.cfg.cats, n = c.includes(d.b) ? c.filter(x => x !== d.b) : [...c, d.b]; n.length ? age({ a: 'cfg', k: 'cats', v: n }) : avisa(tr('Deixa pelo menos um baralho.')); },
  rasga: d => age({ a: 'rmCard', id: d.id }),
  convidar: async () => {
    const url = link(), texto = tr('Bora jogar Não Pode! Sala {cod}', { cod: ui.codigo });
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ title: tr('Não Pode!'), text: texto, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(url); avisa(tr('Link copiado! É só colar no grupo.')); } catch { ui.modal = 'qr'; pinta(); }
  },
  valendo: () => age({ a: 'begin' }), passa: () => age({ a: 'pass' }),
  acertou: () => v?.turn?.card && age({ a: 'ok', c: v.turn.card.id }),
  pula: () => v?.turn?.card && age({ a: 'skip', c: v.turn.card.id }),
  flagra: () => age({ a: 'buzz' }), alarme: () => age({ a: 'unbuzz' }),
  foi: d => age({ a: 'pick', i: +d.i, prev: !!d.prev }),
  proximo: () => age({ a: 'next', n: v.turnNo }), denovo: () => age({ a: 'again' }), lobby: () => { ui.modal = null; age({ a: 'again' }); },
  ajusta: d => age({ a: 'adj', t: +d.t, d: +d.d }),
  som: d => {
    som.poe(d.s, d.s === 'narra' ? !ui.narra : !som.pref[d.s]);
    ui.narra = narraAqui(v);
    if (!som.pref.som || d.s === 'voz' || d.s === 'narra') voz.cala();
    if (d.s === 'narra' && ui.narra) narra('valendo');
    luz.aplica(); ambiente();
  },
  mic: () => mic(!ui.mic),
  re: d => { const t = Date.now(); if (t - ultRe < 220) return; ultRe = t; ui.sala?.reage(d.e); }
};
const SEM_CLIQUE = new Set(['flagra', 'acertou', 'pula', 're', 'foi', 'cutuca', 'sorteia', 'peca', 'ouvevoz', 'comeca']);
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
  if (q === 'codigo') { const c = limpaCod(f.c.value); c.length === 5 ? entra(c) : avisa(tr('O código tem 5 letras.')); }
  if (q === 'fala') { const t = f.t.value.trim(); if (t) { age(v.papel === 'fala' ? { a: 'clue', t, via: 'txt' } : { a: 'guess', t }); f.t.value = ''; } f.t.focus(); }
  if (q === 'carta') {
    const w = f.w.value.trim(), no = [...f.querySelectorAll('[name=n]')].map(x => x.value.trim()).filter(Boolean);
    if (w && no.length >= Math.min(3, v.cfg.proib)) { age({ a: 'addCard', w, no }); f.reset(); f.w.focus(); som.toca('ok'); avisa(tr('Carta no baralho!')); }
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
  const { cod: c, lingua: l } = endereco();
  if (c && c !== ui.codigo && !ui.sala) { ui.convite = c; if (l) falaEm(l); pinta(); }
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
falaEm(chegou.lingua || le('np:lingua') || lingua.doAparelho(navigator.languages));
fx.prepara();
luz.aplica(); som.aoBater = luz.batida;
if (par.has('mesa')) {
  ui.mesa = limpaCod(par.get('mesa')) || 'MESAA';
  ui.eu.name = par.get('nome') || 'Teste'; ui.eu.av = [+par.get('i') % 6, (+par.get('i') + 2) % 6, +par.get('i') % 6, (+par.get('i') * 3 + 1) % 10, (+par.get('i') + 1) % 7];
  if (par.has('mudo')) som.emudece();
  par.has('dono') ? cria() : entra(ui.mesa);
} else recomeca();
desenha();
document.fonts?.ready.then(() => document.body.classList.add('pronto-fonte'));
NP.depura = { ui, get v() { return v; } };
})();
