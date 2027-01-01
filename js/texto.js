/* Comparação de palavras: decide se uma frase contém palavra proibida e se um palpite acertou. */
(() => {
const NP = globalThis.NP = globalThis.NP || {};

/* ---- português ---- */
/* "praias" → "praia"; "flores" → "flor"; "aviões" → "aviao" */
const singular = p => p.length < 4 ? p
  : p.replace(/(oes|aes)$/, 'ao').replace(/ns$/, 'm').replace(/([rz])es$/, '$1').replace(/([aeiou])is$/, '$1l').replace(/s$/, '');
/* radical curto pra pegar parentes: "pescar" ~ "pescaria", "gelado" ~ "gelada" */
const radical = p => singular(p).replace(/(ar|er|ir|or|a|e|o)$/, '');
/* começam igual, mas não são parentes de "dente", "conta", "sobrar", "preço", "terça" e "costas" */
const SOLTAS = new Set('dentro contra sobre precisa precisar preciso terceiro terceira costuma'.split(' '));
function parente(dita, proibida) {
  if (dita === proibida || singular(dita) === singular(proibida)) return true;
  if (SOLTAS.has(dita)) return false;
  const r = radical(proibida);
  return r.length >= 4 && dita.startsWith(r) && dita.length - r.length <= 4;
}

/* ---- inglês ---- */
/* formas que nenhuma regra acha: base:formas */
const FORMAS = new Map(('eat:ate,eaten run:ran swim:swam,swum fly:flew,flown,flies drive:drove,driven ride:rode,ridden write:wrote,written ' +
  'drink:drank,drunk sing:sang,sung sleep:slept buy:bought sell:sold tell:told catch:caught teach:taught think:thought fight:fought ' +
  'break:broke,broken freeze:froze,frozen steal:stole,stolen wear:wore,worn throw:threw,thrown grow:grew,grown bite:bit,bitten hide:hid,hidden ' +
  'shoot:shot lose:lost win:won build:built burn:burnt pay:paid say:said make:made speak:spoke,spoken wake:woke,woken blow:blew,blown ' +
  'dig:dug stick:stuck hang:hung spend:spent feed:fed keep:kept sweep:swept shake:shook,shaken choose:chose,chosen draw:drew,drawn ' +
  'fall:fell,fallen forget:forgot,forgotten send:sent sit:sat stand:stood meet:met marry:married die:died,dying lie:lying tie:tying ' +
  'use:used,using,user ice:icy,iced ski:skis,skiing,skier wood:wooden gold:golden mouse:mice foot:feet tooth:teeth goose:geese child:children man:men ' +
  'woman:women knife:knives wife:wives leaf:leaves wolf:wolves loaf:loaves shelf:shelves thief:thieves life:lives scarf:scarves ' +
  'calf:calves half:halves hoof:hooves elf:elves bus:buses gas:gases headache:headaches toothache:toothaches shoe:shoes toe:toes ' +
  'hunger:hungry anger:angry lazy:laziness,lazier,lazily happy:happiness,happily curiosity:curious bore:boredom friend:friendship patience:patient ' +
  'courage:courageous allergy:allergic vaccine:vaccinate,vaccinated,vaccination procrastination:procrastinate,procrastinating,procrastinator ' +
  'apology:apologize,apologizing applause:applaud,applauding insomnia:insomniac gymnast:gymnastics,gymnastic magnet:magnetic').split(' ')
  .flatMap(x => { const [b, fs] = x.split(':'); return fs.split(',').map(f => [f, b]); }));
/* parecem derivadas ("corner" de "corn", "party" de "part"), mas são outra palavra */
const INTEIRAS = new Set(('corner shower number letter butter better mother father brother flower tower power summer supper dinner winter ' +
  'counter master poster offer matter hammer ladder banner barber batter platter pepper slipper copper rubber proper quarter charter ' +
  'folder shoulder center cracker customer easter sweater trailer tender temper cover liver river finger tiger monster laser cancer ' +
  'character theater chapter soldier spider hamster lobster burger order border member silver leather feather weather paper water super ' +
  'never ever over under after other either rather whether together however bother evening stocking pudding ceiling during nothing ' +
  'something anything everything darling party baby bunny penny army belly jelly fairy bully holy copy busy every body lady ruby county ' +
  'country city candy story pretty empty study ugly early only curry hurry carry sorry worry ferry berry cherry teddy kitty silly rally ' +
  'ally jury fury navy gravy ivy envy entry angry hungry duty forty sixty tiny pony family july bed red wicked hundred sacred forest ' +
  'harvest interest contest honest request hunger anger being many any ready everest lottery sneaker barry billy homer hoody goody hooky hopper ' +
  'polly inning marry eighty willy finish booty fanny poker cooky robby potter pottery clover coaster skinny vanish stranger patty selfy smoothy ' +
  'movy tired').split(' '));
const singularEn = p => FORMAS.get(p) || (p.length < 4 ? p
  : p.replace(/(ss|sh|ch|x|zz)es$/, '$1').replace(/([^h]o)es$/, '$1').replace(/([^sui])s$/, '$1').replace(/(..)ie$/, '$1y'));
const PARADAS_EN = 'a an the of in on at to for from with without and or but is are was were be been it its this that these those there here he she they ' +
  'we you i me my your his her our their them him us not no yes do does did dont can cant could will would have has had what who when ' +
  'where which how why very so just like also then than too im youre thats theres hes shes maybe think thing something kind sort because if as by up ' +
  'out about get got know really right okay ok';
/* "Andy" não vem de "and", nem "Forrest" de "for" */
const COMUNS_EN = new Set(PARADAS_EN.split(' '));
/* de onde a palavra pode ter vindo: "swimmers" → swimmer, swim; "baking" → bake; "sunny" → sun */
function basesEn(p, volta = 0) {
  p = singularEn(p);
  const r = new Set([p]), m = INTEIRAS.has(p) || /ee[dr]$/.test(p) ? null : /^(.{2,}?)(ing|ed|er|est|ful|less|ness|ish|ly|y)$/.exec(p);
  if (!m || volta > 1 || !/[aeiouy]/.test(m[1])) return r;
  const b = m[1], dobro = /([^aeiou])\1$/.test(b);
  if (/y$/.test(p) && /[aeiou]$/.test(b)) return r;
  const vem = /^(ful|less|ness|ish)$/.test(m[2]) ? [b]
    : dobro ? [b, b.slice(0, -1)]
    : /^[^aeiou]*[aeiou][^aeiouwxy]$/.test(b) ? [b + 'e'] /* quem perdeu o "e": "riding" é de "ride", não de "rid" */
    : [b, b + 'e'];
  for (const x of vem) if (x.length > 2 && !COMUNS_EN.has(x)) for (const y of basesEn(x, volta + 1)) r.add(y);
  return r;
}
function parenteEn(dita, proibida) {
  if (dita === proibida) return true;
  const a = basesEn(dita);
  for (const x of basesEn(proibida)) if (a.has(x)) return true;
  return false;
}

/* o que muda de uma língua pra outra */
const REGRAS = {
  pt: {
    singular, parente, arruma: s => s, raiz: p => p,
    paradas: 'a o as os um uma uns umas de do da dos das no na nos nas em e ou que se por pra para pro com sem ao aos ' +
      'eh ser foi era isso isto esse essa este esta aquele aquela aquilo ele ela eles elas voce vc eu tu me te seu sua meu minha ' +
      'mais muito mas nao sim quando quem qual onde como tem ter tipo assim sabe coisa gente faz fazer vai vem esta estao sao bem'
  },
  en: {
    singular: singularEn, parente: parenteEn, arruma: s => s.replace(/['’]/g, ''),
    raiz: p => [...basesEn(p)].sort((a, b) => a.length - b.length)[0],
    paradas: PARADAS_EN
  }
};

function monta(lang) {
  const { singular, parente, arruma, raiz, paradas } = REGRAS[lang];
  const norm = s => arruma(String(s ?? '')).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ').trim();
  const PARADAS = new Set(paradas.split(' '));
  const palavras = s => norm(s).split(' ').filter(Boolean);
  const fortes = s => palavras(s).filter(p => p.length > 2 && !PARADAS.has(p));
  const miolo = s => palavras(s).filter(x => !PARADAS.has(x)).map(singular);

  /* começo da palavra, pros robôs acharem a carta que combina com a dica */
  const comeco = p => raiz(p).slice(0, 5);

  /* a frase contém o termo (inteiro, plural ou derivado)? */
  function contem(frase, termo) {
    const f = palavras(frase), t = palavras(termo);
    if (!t.length) return false;
    if (t.length === 1) return f.some(p => parente(p, t[0]));
    for (let i = 0; i + t.length <= f.length; i++)
      if (t.every((x, k) => singular(f[i + k]) === singular(x))) return true;
    return false;
  }

  /* devolve o índice da palavra proibida dita (0–4), 5 se falou a própria palavra da carta, ou -1 */
  function flagra(frase, carta) {
    if (contem(frase, carta.w)) return 5;
    if (fortes(carta.w).some(p => p.length > 3 && contem(frase, p))) return 5;
    return carta.no.findIndex(n => contem(frase, n));
  }

  /* "house" não é erro de digitação de "horse": as palavras dos nomes das cartas só valem por elas mesmas */
  let nomes = null;
  const outraCarta = p => {
    nomes ||= new Set((NP.CARTAS || []).filter(c => NP.BARALHOS[c.cat].lang === lang).flatMap(c => [...miolo(c.w), miolo(c.w).join('')]));
    return nomes.has(p);
  };

  function acertou(palpite, alvo) {
    const p = miolo(palpite), t = miolo(alvo);
    if (!t.length || !p.length) return norm(palpite) === norm(alvo);
    const junto = t.join('');
    const folga = junto.length >= 8 ? 2 : junto.length >= 5 ? 1 : 0;
    for (let i = 0; i < p.length; i++)
      for (let n = 1; n <= t.length + 1 && i + n <= p.length; n++) {
        const pedaco = p.slice(i, i + n).join('');
        if (pedaco === junto || (folga && pedaco[0] === junto[0] && distancia(pedaco, junto) <= folga && !outraCarta(pedaco))) return true;
      }
    return false;
  }

  return { norm, palavras, fortes, comeco, contem, flagra, acertou };
}

function distancia(a, b) {
  let ant = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++)
      cur[j] = Math.min(ant[j] + 1, cur[j - 1] + 1, ant[j - 1] + (a[i - 1] !== b[j - 1]));
    ant = cur;
  }
  return ant[b.length];
}

const limpa = (s, max) => String(s ?? '').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);

const feitas = {};
/* em('en') devolve as mesmas funções com as regras do inglês; sem dizer a língua, é português */
const em = lang => { const l = Object.hasOwn(REGRAS, lang) ? lang : 'pt'; return feitas[l] ||= monta(l); };
NP.texto = { ...em('pt'), em, limpa };
})();
