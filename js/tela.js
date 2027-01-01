/* Transforma a visão do jogador em HTML. `h` escapa tudo que vem de fora; só passa cru o que é marcado com cru(). */
(() => {
const NP = globalThis.NP = globalThis.NP || {};
const { boneco, icone, narrador, tr } = NP;
const nomeTime = i => tr(NP.TIMES[i]);

const cru = html => ({ html });
const val = x => x == null || x === false || x === true ? '' : Array.isArray(x) ? x.map(val).join('') : x.html !== undefined ? x.html : String(x).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const h = (s, ...v) => cru(s.reduce((a, p, i) => a + val(v[i - 1]) + p));
const ic = n => cru(icone(n));
const bo = (av, o) => cru(boneco(av, o));
/* tr() com pedaços de HTML no lugar dos {nomes} */
const trh = (txt, d) => tr(txt).split(/\{(\w+)\}/).map((s, i) => i % 2 ? d[s] : s);

/* ---- atualiza o DOM mexendo só no que mudou (mantém foco, animações e o que se está digitando) ---- */
const chave = n => n.nodeType === 1 ? n.getAttribute('data-k') : null;
function morfa(alvo, html) { const t = document.createElement('template'); t.innerHTML = html; filhos(alvo, t.content); }
function filhos(a, b) {
  const porChave = new Map();
  for (const n of a.children) { const k = chave(n); if (k) porChave.set(k, n); }
  let i = a.firstChild;
  for (const n of [...b.childNodes]) {
    const k = chave(n);
    let v = null;
    if (k) v = porChave.get(k);
    else { v = i; while (v && chave(v)) v = v.nextSibling; }
    if (v && v.nodeName !== n.nodeName) v = null;
    if (!v) { a.insertBefore(n, i); continue; }
    if (v === i) i = i.nextSibling; else a.insertBefore(v, i);
    muda(v, n);
  }
  while (i) { const p = i.nextSibling; i.remove(); i = p; }
}
function muda(v, n) {
  if (v.nodeType !== 1) { if (v.nodeValue !== n.nodeValue) v.nodeValue = n.nodeValue; return; }
  if (v.hasAttribute('data-vivo') || v.isEqualNode(n)) return;
  for (const { name } of [...v.attributes]) if (!n.hasAttribute(name)) v.removeAttribute(name);
  for (const { name, value } of n.attributes) if (v.getAttribute(name) !== value) v.setAttribute(name, value);
  filhos(v, n);
}

/* ---- pedaços ---- */
const quem = (v, id) => v.players.find(p => p.id === id) || { name: tr('Alguém'), av: [0, 0, 0, 8, 0], st: {} };
const maior = t => Math.max(4, ...String(t).split(/[\s-]+/).map(x => x.length));
const btn = (a, txt, { cls = '', ico, d = {}, off, titulo } = {}) => h`<button type="button" class="${'b ' + cls}" data-a="${a}" ${cru(Object.entries(d).map(([k, x]) => `data-${k}="${val(x)}"`).join(' '))} ${off ? cru('disabled') : ''} ${titulo ? h`title="${titulo}" aria-label="${titulo}"` : ''}>${ico ? ic(ico) : ''}${txt ? h`<span>${txt}</span>` : ''}</button>`;

/* fundo de cartaz com os canhões de luz e o pulso da batucada */
const raios = extra => h`<div class="raios"><i class="pulso"></i><i class="canhao"></i><i class="canhao"></i><i class="canhao"></i><i class="canhao"></i>${extra}</div>`;
const embalado = v => v.turn && (v.phase === 'play' || v.phase === 'freeze') ? narrador.seguidas(v.turn.log) : 0;
const combo = (v, t) => { const n = v.turn?.team === t ? embalado(v) : 0; return n > 1 ? h`<em class="${'combo' + (n > 2 ? ' quente' : '')}" data-k="${'combo' + n}">${tr('{n} seguidas', { n })}</em>` : ''; };

const placar = v => h`<header class="placar" data-k="placar">
  <div class="${'pt t0' + (v.turn?.team === 0 && v.phase !== 'over' ? ' vez' : '')}"><span>${nomeTime(0)}</span><b data-k="${'s0-' + v.score[0]}">${v.score[0]}</b>${combo(v, 0)}</div>
  <div class="${'pt t1' + (v.turn?.team === 1 && v.phase !== 'over' ? ' vez' : '')}"><b data-k="${'s1-' + v.score[1]}">${v.score[1]}</b><span>${nomeTime(1)}</span>${combo(v, 1)}</div>
  ${btn('modal', '', { cls: 'menu', ico: 'menu', d: { m: 'menu' }, titulo: tr('Menu') })}</header>`;

const carta = (c, { chaveK, mini, ouviu, cls = '' } = {}) => h`<article class="${'carta ' + (mini ? 'mini ' : '') + cls}" data-k="${chaveK || 'c' + c.id}">
  <div class="alvo" style="${'--n:' + maior(c.w)}"><small>${c.cat === 'sala' ? tr('Carta da galera') : NP.BARALHOS[c.cat]?.nome || ''}</small><h2>${c.w}</h2></div>
  <ul class="proibidas">${c.no.map((n, i) => h`<li class="${ouviu === i ? 'ouviu' : ''}">${ic('proibido')}<span>${n}</span></li>`)}</ul></article>`;

const conversa = (v, eu) => {
  const f = v.turn.feed;
  return h`<div class="papo" data-k="papo" aria-live="polite">${f.length ? f.slice().reverse().map(m => {
    if (m.k === 'ok' || m.k === 'skip' || m.k === 'fim') return h`<p class="${'marca ' + m.k}" data-k="${'f' + m.n}">${ic(m.k === 'ok' ? 'check' : m.k === 'skip' ? 'pula' : 'x')}${m.t}</p>`;
    const p = quem(v, m.p);
    return h`<div class="${'msg ' + (m.k === 'chute' ? 'chute' : 'dica') + ' t' + p.team}" data-k="${'f' + m.n}"><i>${bo(p.av)}</i><p><b>${p.id === eu ? tr('Você') : p.name}</b>${m.k === 'voz' ? ic('mic') : ''} ${m.t}</p></div>`;
  }) : h`<p class="vazio">${v.papel === 'fala' ? tr('Suas dicas aparecem aqui.') : tr('As dicas aparecem aqui.')}</p>`}</div>`;
};
const caixa = (id, dica, ui) => h`<form class="caixa" data-k="caixa" data-f="fala">
  ${ui.temMic ? h`<button type="button" class="${'b mic' + (ui.mic ? ' on' : '')}" data-a="mic" aria-pressed="${ui.mic ? 'true' : 'false'}" title="${tr('Falar no microfone')}" aria-label="${tr('Falar no microfone')}">${ic('mic')}</button>` : ''}
  <input id="${id}" name="t" maxlength="120" autocomplete="off" autocapitalize="off" enterkeyhint="send" placeholder="${dica}" aria-label="${dica}">
  <button class="b" title="${tr('Mandar')}" aria-label="${tr('Mandar')}">${ic('manda')}</button></form>`;
const EMOJIS = ['😂', '👏', '🔥', '😱', '🤦', '📢'];
const reacoes = () => h`<div class="reacoes" data-k="reacoes">${EMOJIS.map(e => h`<button type="button" data-a="re" data-e="${e}" aria-label="${tr('Reagir com {e}', { e })}">${e}</button>`)}</div>`;
const ziper = () => h`<div class="tempo" data-k="tempo" data-vivo><div class="ziper"><i class="aberto"><i></i></i><i class="puxador"></i></div><b class="seg">60</b></div>`;

/* ---- capa ---- */
function capa(ui) {
  const e = ui.eu, convite = ui.convite;
  return h`<main class="capa" data-k="capa">${raios()}
  <div class="linguas" role="group" aria-label="${tr('Língua')}">${Object.entries(NP.lingua.LINGUAS).map(([k, l]) => h`<button type="button" data-a="lingua" data-l="${k}" lang="${l.fala}" title="${l.nome}" aria-label="${l.nome}" aria-pressed="${NP.lingua.atual === k ? 'true' : 'false'}">${k.toUpperCase()}<span>${l.nome}</span></button>`)}</div>
  <section class="cartaz"><button type="button" class="cutuca" data-a="cutuca" title="${tr('Cutucar')}" aria-label="${tr('Não Pode! Cutucar o mascote')}">${cru(NP.mascote())}</button>
    <span class="solta s1"><s>${tr('areia')}</s></span><span class="solta s2"><s>${tr('mar')}</s></span><span class="solta s3"><s>${tr('sol')}</s></span><span class="solta s4">${tr('praia?')}</span></section>
  <section class="entrada">
    <p class="chamada">${tr('Faça seu time adivinhar a palavra sem falar as proibidas. O outro time está de olho.')}</p>
    <div class="perfil"><button type="button" class="avatar" data-a="sorteia" title="${tr('Trocar boneco')}" aria-label="${tr('Trocar boneco')}">${bo(e.av)}<i>${ic('dado')}</i></button>
      <label for="nome">${tr('Seu nome')}<input id="nome" data-i="nome" maxlength="14" autocomplete="nickname" value="${e.name}" placeholder="${tr('Como te chamam?')}"></label></div>
    ${convite ? h`${btn('entrar', tr('Entrar na sala {cod}', { cod: convite }), { cls: 'gigante vermelho', off: ui.indo })}<button type="button" class="link" data-a="semconvite">${tr('Quero outra coisa')}</button>`
    : h`${ui.volta ? btn('volta', ui.volta === 'TREINO' ? tr('Continuar o treino') : tr('Voltar pra sala {cod}', { cod: ui.volta }), { cls: 'gigante amarelo', off: ui.indo }) : ''}${ui.semRede ? h`<p class="nota">${tr('Esta versão de demonstração joga só com robôs. As salas online funcionam no site do jogo.')}</p>` : btn('criar', tr('Criar sala'), { cls: 'gigante vermelho', off: ui.indo })}
    ${ui.semRede ? '' : h`<form class="codigo" data-f="codigo"><label for="cod">${tr('Tem um código?')}</label><div><input id="cod" name="c" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCDE"><button class="b" ${ui.indo ? cru('disabled') : ''}>${tr('Entrar')}</button></div></form>`}
    <div class="sozinho"><p>${tr('Tá sem ninguém por perto?')}</p><div>${btn('solo', tr('Treinar com robôs'), { cls: ui.semRede ? 'vermelho' : 'amarelo', ico: 'robo' })}${ui.semRede ? '' : h`<a class="b" href="mesa.html">${ic('celular')}<span>${tr('Mesa de teste')}</span></a>`}</div></div>`}
    <button type="button" class="link" data-a="modal" data-m="ajuda">${tr('Como se joga')}</button>
  </section></main>`;
}

const conectando = ui => h`<main class="espera" data-k="espera">${raios()}<div class="pulando">${bo(ui.eu.av)}</div><h1>${tr('Procurando a sala {cod}', { cod: ui.codigo })}</h1>
  <p>${ui.demora ? tr('Tá demorando. Confere se o código está certo e se quem criou a sala está com o jogo aberto na tela.') : tr('Só um instante...')}</p>${btn('sair', tr('Voltar'), { ico: 'volta' })}</main>`;

/* ---- lobby ---- */
const resumoRegras = c => [`${c.time} s`, c.turns > 1 ? tr('{n} turnos cada', { n: c.turns }) : tr('{n} turno cada', { n: c.turns }), c.skips === 99 ? tr('pulos à vontade') : c.skips === 0 ? tr('sem pular') : c.skips > 1 ? tr('{n} pulos', { n: c.skips }) : tr('{n} pulo', { n: c.skips }), tr('{n} proibidas', { n: c.proib })].join(', ') + '.';
function lobby(v, ui) {
  const meu = quem(v, ui.eu.id), falta = [0, 1].some(t => v.players.filter(p => p.team === t).length < 2);
  const col = t => {
    const g = v.players.filter(p => p.team === t);
    return h`<section class="${'time t' + t}" data-k="${'col' + t}"><h2>${nomeTime(t)}</h2><ul>${g.map(p => pessoa(v, p, ui))}</ul>
      <div class="acoes">${meu.team !== t ? btn('time', tr('Vir pra cá'), { d: { t } }) : ''}${btn('bot', tr('Robô'), { cls: 'fraco', ico: 'mais', d: { t }, titulo: tr('Pôr um robô nos {time}', { time: nomeTime(t) }) })}</div></section>`;
  };
  const plateia = v.players.filter(p => p.team === null);
  return h`<main class="lobby" data-k="lobby">
  <header class="convite">${ui.solo ? h`<div><small>${tr('Treino com robôs')}</small><h1>${tr('Só você de gente')}</h1></div>` : h`<button type="button" class="qrzinho" data-a="modal" data-m="qr" title="${tr('Ampliar QR code')}" aria-label="${tr('Ampliar QR code')}">${cru(ui.qr || '')}</button><div><small>${tr('Sala')}</small><h1>${v.room}</h1></div>
    ${btn('convidar', tr('Convidar'), { cls: 'vermelho', ico: 'manda' })}`}${btn('modal', '', { cls: 'menu', ico: 'menu', d: { m: 'menu' }, titulo: tr('Menu') })}</header>
  <div class="colunas">${col(0)}${col(1)}</div>
  ${plateia.length || meu.team !== null && !ui.solo ? h`<div class="plateia">${plateia.length ? h`<span>${tr('Na plateia: {nomes}', { nomes: plateia.map(p => p.name).join(', ') })}</span>` : ''}${meu.team !== null ? h`<button type="button" class="link" data-a="time" data-t="">${tr('Só quero assistir (bom pra TV)')}</button>` : ''}</div>` : ''}
  <footer class="base"><button type="button" class="regras" data-a="modal" data-m="regras"><span>${resumoRegras(v.cfg)} <span class="folgado">${v.cfg.foul === 'turn' ? tr('Falou, acaba o turno.') : tr('Falou, perde a carta.')}</span> ${v.chat ? tr('Dicas digitadas.') : tr('Dicas faladas.')}</span><span class="b">${ic('regras')}${v.podeDono ? tr('Configurar') : tr('Ver regras')}</span></button>
    <div>${btn('modal', v.custom ? tr('Cartas da galera ({n})', { n: v.custom }) : tr('Criar cartas'), { ico: 'cartas', d: { m: 'cartas' } })}
    ${btn('embaralha', '', { ico: 'mistura', titulo: tr('Sortear os times') })}
    ${falta ? btn('completa', tr('Completar com robôs'), { cls: 'amarelo', ico: 'robo' }) : v.podeDono ? btn('comeca', tr('Começar'), { cls: 'vermelho grande' }) : h`<p class="espere">${tr('Esperando {nome} começar', { nome: quem(v, v.owner).name })}</p>`}</div></footer></main>`;
}
const pessoa = (v, p, ui) => h`<li class="${'pessoa' + (p.on ? '' : ' fora')}" data-k="${p.id}">${p.id === ui.eu.id ? h`<button type="button" class="cara" data-a="modal" data-m="perfil" title="${tr('Mudar nome e boneco')}" aria-label="${tr('Mudar nome e boneco')}">${bo(p.av)}</button>` : h`<span class="cara">${bo(p.av)}</span>`}
  <b>${p.name}</b>${p.id === v.owner ? h`<em title="${tr('Dono da sala')}">${ic('coroa')}</em>` : ''}${p.on ? '' : h`<small>${tr('caiu')}</small>`}
  ${v.podeDono && p.id !== ui.eu.id ? h`<button type="button" class="tira" data-a="tira" data-p="${p.id}" title="${tr('Tirar {nome}', { nome: p.name })}" aria-label="${tr('Tirar {nome}', { nome: p.name })}">${ic('x')}</button>` : ''}</li>`;

/* ---- vez de alguém ---- */
function pronto(v, ui) {
  const T = v.turn, g = quem(v, T.giver), souEu = v.papel === 'fala';
  const d = { nome: g.name }, time = nomeTime(T.team), txt = {
    fala: [tr('É a sua vez de falar'), tr('Faça seu time adivinhar sem dizer nenhuma das proibidas. Nem pedaço delas.')],
    adivinha: [tr('Prepare o palpite'), v.chat ? tr('{nome} dá as dicas e você digita o que acha que é.', d) : tr('{nome} dá as dicas em voz alta. Grite o que achar que é.', d)],
    fiscal: [tr('Olho vivo'), tr('Você vai ver a carta. Se {nome} disser uma proibida, aperte o botão vermelho.', d)],
    plateia: [tr('Hora do show'), tr('{nome} vai dar as dicas.', d)]
  }[v.papel];
  const contando = v.phase === 'count';
  return h`<main class="${'pronto t' + T.team}" data-k="${'pronto' + v.turnNo}">${raios()}${placar(v)}
  <section><p class="faixa letreiro">${v.extra ? tr('Vez dos {time}, desempate!', { time }) : tr('Vez dos {time}', { time })}</p>
    <div class="estrela">${bo(g.av)}</div><h1>${souEu ? txt[0] : tr('{nome} vai falar', d)}</h1><p class="papel">${souEu ? '' : h`<b>${txt[0]}.</b> `}${txt[1]}</p>
    ${contando ? h`<p class="faixa">${tr('Já vai...')}</p>` : souEu ? btn('valendo', tr('Valendo!'), { cls: 'gigante vermelho' }) : g.bot ? '' : h`<p class="espere">${tr('Esperando {nome} apertar "Valendo"', d)}</p>`}
    ${!contando && !g.bot && (souEu || !g.on || v.podeDono) && v.players.filter(p => p.team === T.team && p.on).length > 1 ? h`<button type="button" class="link" data-a="passa">${tr('Passar a vez pra outra pessoa')}</button>` : ''}</section></main>`;
}

/* ---- turno rolando ---- */
function jogo(v, ui) {
  const T = v.turn, g = quem(v, T.giver), eu = ui.eu.id, gelo = v.phase === 'freeze', d = { nome: g.name };
  const acertos = T.log.filter(l => l.r === 'ok');
  let meio, base;
  if (v.papel === 'fala') {
    meio = T.card && carta(T.card, { mini: v.chat });
    base = h`${v.chat ? caixa('dica', tr('Digite uma dica'), ui) : ''}<div class="par">
      ${btn('pula', T.skips >= 99 ? tr('Pular') : tr('Pular ({n})', { n: T.skips }), { cls: 'pular', ico: 'pula', off: gelo || !T.skips })}
      ${btn('acertou', tr('Acertaram!'), { cls: 'acertou', ico: 'check', off: gelo })}</div>
      ${!v.chat && ui.temMic ? h`<button type="button" class="${'link ouvido' + (ui.mic ? ' on' : '')}" data-a="mic" aria-pressed="${ui.mic ? 'true' : 'false'}">${ic('mic')}${ui.mic ? tr('O microfone está ajudando os fiscais. Toque pra desligar') : tr('Ligar o microfone fiscal')}</button>` : ''}`;
  } else if (v.papel === 'fiscal') {
    meio = T.card && carta(T.card, { mini: v.chat, ouviu: T.heard?.i, cls: 'vigiada' });
    base = h`<div class="botaozao"><button type="button" class="naopode-btn" data-a="flagra" ${gelo ? cru('disabled') : ''}><span>${tr('NÃO PODE!')}</span></button></div>`;
  } else {
    meio = h`<div class="misterio" data-k="misterio"><div class="${'falante' + (gelo ? ' mudo' : '')}">${bo(g.av, { fita: gelo })}</div>
      <h1>${v.papel === 'adivinha' ? tr('Que palavra é essa?') : tr('{nome} está dando as dicas', d)}</h1>
      ${acertos.length ? h`<ul class="achadas">${acertos.map((l, i) => h`<li data-k="${'a' + i}">${ic('check')}${l.w}</li>`)}</ul>` : h`<p>${v.papel === 'adivinha' ? (v.chat ? tr('Leia as dicas de {nome} e digite seu palpite.', d) : tr('Escute {nome} e grite seu palpite.', d)) : tr('Ninguém acertou ainda.')}</p>`}</div>`;
    base = v.papel === 'adivinha' && v.chat ? caixa('chute', tr('Digite seu palpite'), ui) : '';
  }
  const picando = gelo && T.buzz.by === eu;
  return h`<main class="${`jogo t${T.team} ${v.papel}${v.chat ? ' compapo' : ''}${gelo ? ' gelo' : ''}`}" data-k="${'jogo' + v.turnNo}">${placar(v)}${ziper()}
  <div class="campo"><section class="mesa">${meio}</section>${v.chat ? h`<aside class="lado">${conversa(v, eu)}</aside>` : ''}</div>
  <footer class="base-jogo">${base}${T.heard ? h`<p class="escuta" data-k="escuta">${ic('mic')} ${tr('O microfone ouviu “{t}”', { t: T.heard.t })}</p>` : v.papel !== 'fala' ? reacoes() : ''}</footer>
  ${gelo && !picando ? h`<div class="congelado" data-k="gelo" role="alert"><div>${bo(quem(v, T.buzz.by).av)}<p><b>${quem(v, T.buzz.by).name}</b> ${tr('apertou o botão!')}</p><small>${tr('Que palavra foi?')}</small></div></div>` : ''}
  ${picando ? escolha(v) : ''}</main>`;
}
function escolha(v) {
  const c = v.turn.card, a = v.turn.prev;
  const op = (c, prev) => [...c.no.map((n, i) => [n, i]), [c.w, 5]].map(([n, i], k) => h`<button type="button" class="${'opcao' + (i === 5 ? ' propria' : '') + (!prev && v.turn.heard?.i === i ? ' ouviu' : '')}" data-a="foi" data-i="${i}" ${prev ? cru('data-prev="1"') : ''}>${prev ? '' : h`<kbd>${k + 1}</kbd>`}${n}</button>`);
  return h`<div class="fundo" data-k="escolha"><div class="folha picker" role="dialog" aria-modal="true" aria-label="${tr('Que palavra proibida foi dita?')}"><h2>${tr('Que palavra foi dita?')}</h2><p>${v.cfg.foul === 'turn' ? tr('O tempo está parado. Isso encerra o turno deles e dá 1 ponto pra vocês.') : tr('O tempo está parado. Isso tira a carta deles e dá 1 ponto pra vocês.')}</p>
    <div class="opcoes">${op(c)}</div>
    ${a ? h`<details ${v.turn.buzz.prev ? cru('open') : ''}><summary>${tr('Foi na carta anterior ({w})', { w: a.w })}</summary><div class="opcoes">${op(a, true)}</div></details>` : ''}
    ${btn('alarme', tr('Alarme falso, segue o jogo'), { cls: 'larga' })}</div></div>`;
}

/* ---- resumo do turno ---- */
const SELO = { ok: 'check', skip: 'pula', foul: 'proibido', time: 'x' };
function resumo(v, ui) {
  const T = v.turn, g = quem(v, T.giver), n = T.log.filter(l => l.r === 'ok').length, d = { n, time: nomeTime(T.team) };
  const tit = T.why === 'foul' ? tr('{nome} falou “{dita}”', { nome: g.name, dita: T.foul.said }) : T.why === 'left' ? tr('Quem falava saiu do jogo') : tr('Acabou o tempo!');
  const ultimo = (v.turnNo + 1) >= v.cfg.turns * 2 && (v.turnNo + 1) % 2 === 0 && v.score[0] !== v.score[1];
  return h`<main class="${'resumo t' + T.team}" data-k="${'sum' + v.turnNo}">${raios()}${placar(v)}
  <section><div class="cabeca"><div class="cara grande">${bo(g.av, { fita: T.why === 'foul' })}</div><div><h1>${tit}</h1><p>${n > 1 ? tr('{time} acertaram {n} cartas.', d) : n ? tr('{time} acertaram {n} carta.', d) : tr('{time} não acertaram nenhuma.', d)}</p></div></div>
    <ul class="lista">${T.log.map((l, i) => h`<li class="${l.r}" data-k="${'l' + i}" style="${'--i:' + i}">${ic(SELO[l.r])}<b>${l.w}</b><span>${l.r === 'foul' ? tr('disse "{dita}"', { dita: l.said }) : l.r === 'ok' ? (l.by ? tr('{nome} acertou', { nome: quem(v, l.by).name }) : '+1') : l.r === 'skip' ? tr('pulou') : tr('não deu tempo')}</span></li>`)}</ul>
    ${T.missed.length ? h`<p class="mosca">${tr('Os fiscais comeram mosca:')} ${T.missed.map((m, i) => [i ? ', ' : '', trh('passou {dita} em {w}', { dita: h`<b>"${m.said}"</b>`, w: m.w })])}.</p>` : ''}
    ${btn('proximo', ultimo ? tr('Ver quem ganhou') : tr('Próximo turno'), { cls: 'gigante vermelho' })}${reacoes()}</section></main>`;
}

/* ---- fim ---- */
function premios(v) {
  const ps = v.players.filter(p => p.team !== null);
  const top = k => { const m = ps.slice().sort((a, b) => b.st[k] - a.st[k])[0]; return m?.st[k] > 0 ? m : null; };
  return [
    [tr('Matraca de ouro'), top('ok'), 'ok', n => n === 1 ? tr('{n} dica certeira', { n }) : tr('{n} dicas certeiras', { n })],
    [tr('Vidente'), top('hit'), 'hit', n => n === 1 ? tr('{n} palpite certo', { n }) : tr('{n} palpites certos', { n })],
    [tr('Dedo-duro'), top('buzz'), 'buzz', n => n === 1 ? tr('{n} flagra', { n }) : tr('{n} flagras', { n })],
    [tr('Língua solta'), top('foul'), 'foul', n => n === 1 ? tr('{n} proibida dita', { n }) : tr('{n} proibidas ditas', { n })]
  ].filter(p => p[1]);
}
function fim(v, ui) {
  const t = v.score[0] > v.score[1] ? 0 : 1, g = v.players.filter(p => p.team === t);
  return h`<main class="${'fim t' + t}" data-k="fim">${raios(h`<i class="bolinhas"></i>`)}${placar(v)}<section><h1 class="letreiro"><i class="globo"></i>${tr('Deu {time}!', { time: nomeTime(t) })}<i class="globo"></i></h1><p class="final">${tr('{a} a {b}', { a: v.score[t], b: v.score[1 - t] })}</p>
    <div class="podio">${g.map((p, i) => h`<div data-k="${'v' + p.id}" style="${'--i:' + i}">${bo(p.av)}<b>${p.name}</b></div>`)}</div>
    <ul class="premios">${premios(v).map(([n, p, k, f]) => h`<li>${bo(p.av)}<div><b>${n}</b><span>${p.name}, ${f(p.st[k])}</span></div></li>`)}</ul>
    ${btn('denovo', tr('Jogar de novo'), { cls: 'gigante vermelho' })}${reacoes()}</section></main>`;
}

/* ---- janelas ---- */
const janela = (tit, corpo, cls = '') => h`<div class="fundo" data-a="fecha" data-k="janela"><div class="${'folha ' + cls}" role="dialog" aria-modal="true" aria-label="${tit}"><header><h2>${tit}</h2>${btn('fecha', '', { cls: 'menu', ico: 'x', titulo: tr('Fechar') })}</header>${corpo}</div></div>`;
const chave2 = (nome, k, on, dica) => h`<button type="button" class="chave" role="switch" aria-checked="${on ? 'true' : 'false'}" data-a="som" data-s="${k}"><span>${nome}${dica ? h`<small>${dica}</small>` : ''}</span><i></i></button>`;
const JANELAS = {
  ajuda: () => janela(tr('Como se joga'), h`<ol class="passos">
    <li><b>${tr('Dois times.')}</b> ${tr('A cada turno, uma pessoa vê a carta e dá dicas pro próprio time adivinhar a palavra grande.')}</li>
    <li><b>${tr('Não pode')}</b> ${tr('falar a palavra da carta, nenhuma das proibidas, nem parentes delas (se "nadar" é proibida, "nadando" também é). Gesto e mímica também não valem.')}</li>
    <li><b>${tr('Acertaram?')}</b> ${tr('Quem está falando toca em Acertaram! e vem outra carta. Travou? Pula.')}</li>
    <li><b>${tr('O time adversário vê a mesma carta.')}</b> ${tr('Se ouvir uma proibida, aperta o botão vermelho e diz qual foi. O turno acaba ali e o time que flagrou ganha 1 ponto.')}</li>
    <li><b>${tr('Vence')}</b> ${tr('quem tiver mais pontos quando todos os turnos acabarem. Empatou, tem turno extra.')}</li></ol>
    <p class="nota">${tr('Joguem no mesmo lugar ou numa chamada de voz, cada um no seu celular. Sem poder falar? O dono da sala toca em Configurar e escolhe "Dicas digitadas".')}</p>`),
  menu: (v, ui) => janela(tr('Menu'), h`${v && ['sum', 'ready'].includes(v.phase) && v.podeDono ? h`<div class="ajuste"><p>${tr('Corrigir o placar')}</p>${[0, 1].map(t => h`<div class="${'t' + t}"><span>${nomeTime(t)}</span><button type="button" class="b" data-a="ajusta" data-t="${t}" data-d="-1" aria-label="${tr('Tirar ponto dos {time}', { time: nomeTime(t) })}">−</button><b>${v.score[t]}</b><button type="button" class="b" data-a="ajusta" data-t="${t}" data-d="1" aria-label="${tr('Dar ponto aos {time}', { time: nomeTime(t) })}">+</button></div>`)}</div>` : ''}
    ${chave2(tr('Efeitos sonoros'), 'som', ui.som.som)}${chave2(tr('Música'), 'musica', ui.som.musica)}${chave2(tr('Narrador'), 'narra', ui.narra, tr('Com todo mundo junto, um aparelho só já basta'))}${chave2(tr('Vozes dos bonecos'), 'voz', ui.som.voz, tr('Leem as dicas e os palpites digitados'))}${chave2(tr('Luzes do show'), 'luz', ui.som.luz)}${chave2(tr('Vibração'), 'vibra', ui.som.vibra)}
    <div class="pilha">${btn('modal', tr('Como se joga'), { d: { m: 'ajuda' } })}${v && v.phase !== 'lobby' && v.podeDono ? btn('lobby', tr('Encerrar partida e voltar pros times'), { ico: 'volta' }) : ''}${v ? btn('sair', tr('Sair da sala'), { ico: 'sai' }) : ''}</div>`),
  qr: (v, ui) => janela(tr('Entre pela câmera'), h`<div class="qrzao">${cru(ui.qr || '')}<p>${tr('Aponte a câmera do celular, ou abra o jogo e digite')}</p><b>${v.room}</b><div>${btn('convidar', tr('Mandar o link'), { cls: 'vermelho', ico: 'manda' })}</div></div>`),
  perfil: (v, ui) => janela(tr('Você'), h`<div class="perfil"><button type="button" class="avatar" data-a="sorteia" title="${tr('Sortear outro')}" aria-label="${tr('Sortear outro')}">${bo(ui.eu.av)}<i>${ic('dado')}</i></button><label for="nome2">${tr('Seu nome')}<input id="nome2" data-i="nome" maxlength="14" value="${ui.eu.name}"></label></div>
    <div class="pecas">${[tr('Formato'), tr('Olhos'), tr('Boca'), tr('Cor'), tr('Enfeite')].map((n, i) => btn('peca', n, { d: { i } }))}${btn('ouvevoz', tr('Ouvir'), { cls: 'amarelo', ico: 'som', titulo: tr('Ouvir a voz do boneco') })}</div><p class="nota">${tr('A voz muda junto: a cor dá o tom, a boca dá a pressa.')}</p>${btn('fecha', tr('Pronto'), { cls: 'vermelho larga' })}`),
  regras: (v, ui) => {
    const c = v.cfg, pode = v.podeDono, robo = v.players.some(p => p.bot);
    const op = (k, lista) => h`<div class="chips">${lista.map(([x, n]) => h`<button type="button" class="chip" aria-pressed="${(k === 'chat' ? v.chat : c[k]) === x ? 'true' : 'false'}" data-a="cfg" data-c="${k}" data-v="${JSON.stringify(x)}" ${pode && !(k === 'chat' && robo) ? '' : cru('disabled')}>${n}</button>`)}</div>`;
    return janela(tr('Regras da partida'), h`${pode ? '' : h`<p class="nota">${tr('Só {nome} pode mudar.', { nome: quem(v, v.owner).name })}</p>`}
      <h3>${tr('Língua')}</h3>${op('lang', Object.entries(NP.lingua.LINGUAS).map(([k, l]) => [k, l.nome]))}${pode ? h`<p class="nota">${tr('Muda pra sala inteira, com cartas, narrador e link de convite.')}</p>` : ''}
      <h3>${tr('Tempo de cada turno')}</h3>${op('time', NP.OPCOES.time.map(x => [x, x + ' s']))}
      <h3>${tr('Turnos por time')}</h3>${op('turns', NP.OPCOES.turns.map(x => [x, x]))}
      <h3>${tr('Pulos por turno')}</h3>${op('skips', NP.OPCOES.skips.map(x => [x, x === 99 ? tr('À vontade') : x === 0 ? tr('Nenhum') : x]))}
      <h3>${tr('Proibidas em cada carta')}</h3>${op('proib', NP.OPCOES.proib.map(x => [x, x]))}
      <h3>${tr('Falou palavra proibida')}</h3>${op('foul', [['turn', tr('Acaba o turno')], ['card', tr('Só perde a carta')]])}
      <h3>${tr('Como as dicas são dadas')}</h3>${op('chat', [[false, tr('Faladas')], [true, tr('Digitadas')]])}${robo ? h`<p class="nota">${tr('Com robô na sala as dicas são sempre digitadas (ou ditadas no microfone), senão eles não entendem.')}</p>` : ''}
      <h3>${tr('Baralhos')}</h3><div class="chips">${NP.baralhosDe(c.lang).map(k => [k, NP.BARALHOS[k]]).map(([k, b]) => h`<button type="button" class="chip" aria-pressed="${c.cats.includes(k) ? 'true' : 'false'}" data-a="baralho" data-b="${k}" ${pode ? '' : cru('disabled')}>${b.nome}</button>`)}</div>`, 'alta');
  },
  cartas: (v) => janela(tr('Cartas da galera'), h`<p>${tr('Invente cartas com as piadas internas do grupo. Elas entram no sorteio junto com as outras, e nunca caem pra você adivinhar.')}</p>
    <form class="novacarta" data-f="carta"><label for="nw">${tr('Palavra pra adivinhar')}<input id="nw" name="w" maxlength="26" autocomplete="off" required></label>
    <fieldset><legend>${v.cfg.proib > 3 ? tr('Proibidas (pelo menos 3)') : tr('Proibidas')}</legend>${Array.from({ length: v.cfg.proib }, (_, i) => h`<input id="${'n' + i}" name="n" maxlength="26" autocomplete="off" aria-label="${tr('Proibida {n}', { n: i + 1 })}" ${i < 3 ? cru('required') : ''}>`)}</fieldset><button class="b vermelho larga">${tr('Pôr no baralho')}</button></form>
    ${v.minhas.length ? h`<h3>${tr('Suas cartas')}</h3><ul class="minhas">${v.minhas.map(c => h`<li data-k="${c.id}"><div><b>${c.w}</b><span>${c.no.join(', ')}</span></div><button type="button" class="tira" data-a="rasga" data-id="${c.id}" aria-label="${tr('Apagar {w}', { w: c.w })}">${ic('x')}</button></li>`)}</ul>` : ''}`, 'alta')
};

function tela(v, ui) {
  const corpo = !ui.sala ? capa(ui) : !v ? conectando(ui) : { lobby, ready: pronto, count: pronto, play: jogo, freeze: jogo, sum: resumo, over: fim }[v.phase](v, ui);
  const j = ui.modal && JANELAS[ui.modal] && (v || ['ajuda', 'menu'].includes(ui.modal)) ? JANELAS[ui.modal](v, ui) : '';
  const aviso = ui.aviso ? h`<div class="aviso" data-k="aviso" role="status">${ui.aviso}</div>` : '';
  return val(h`${corpo}${j}${aviso}`);
}
NP.tela = { tela, morfa, maior, premios, EMOJIS };
})();
