/* O que o narrador balaqueiro diz em cada hora. Só escolhe frases: não toca em tela, som nem rede. */
(() => {
const NP = globalThis.NP = globalThis.NP || {};

/* {nome}, {time}, {palavra}... são trocados na hora. Nada de masculino ou feminino pra pessoa: nome não diz isso.
   As de CURTAS saem com o turno rolando, por cima de quem dá as dicas: têm que ser rapidinhas. */
const FRASES = {
  chegada: ['Bem-vindos ao Não Pode! Quem tem língua solta, que se cuide!', 'Tá começando o Não Pode! O jogo em que falar demais custa caro!', 'Chega mais, que hoje tem Não Pode! Aqui quem se empolga, se entrega!'],
  entrou: ['{nome} chegou chegando!', 'Olha quem apareceu: {nome}!', 'Abram alas pra {nome}!', 'Segura, que {nome} tá na área!', 'Bah, agora ficou sério! {nome} entrou no jogo!'],
  robo: ['{nome} na área! Bip, bop!', 'Bateria cheia e língua afiada!', 'Oi, humanos! Vim ganhar de vocês!', 'Bip, bop! Hoje eu não erro nenhuma!'],
  sorteio: ['Embaralhou tudo! Agora quero ver!', 'Trocou, trocou! Olha os times novos aí!', 'O destino escolheu! Reclamações, só com ele!'],
  abertura: ['Respeitável público! Vai começar o Não Pode! Quem abre são os {time}, com {nome} no microfone!', 'Luz, som e boca fechada! Os {time} começam, com {nome} nas dicas!', 'Hoje tem marmelada? Tem, sim senhor! Abrindo o show, {time}, com {nome}!'],
  vez: ['Vez dos {time}! {nome}, mostra o que sabe!', 'Agora é com os {time}! Capricha, {nome}!', 'Lá vêm os {time}! {nome} no microfone!', 'Atenção, {time}! {nome} vai dar o recado!', 'Sai da frente, que é a vez dos {time}! Vai, {nome}!'],
  minhavez: ['É contigo, {nome}! Arrebenta!', 'Chegou a tua hora, {nome}! Só não vai falar demais!', '{nome}, o microfone é teu! Olha a língua!'],
  desempate: ['Tá empatado! É agora ou nunca! {nome}, os {time} dependem de ti!', 'Desempate! Haja coração! Vai, {nome}!'],
  valendo: ['Valendo!', 'Tá valendo!', 'Solta a língua!', 'Vai que vai!', 'Bora!'],
  acerto: ['Boa!', 'Que beleza!', 'Mandou bem!', 'Na mosca!', 'Aí, sim!', 'Bah, que categoria!', 'É disso que eu gosto!', 'Tá fácil demais!'],
  seguidas2: ['Dobradinha!', 'Mais uma!', 'Duas seguidas!'],
  seguidas3: ['Três seguidas! Pegou fogo!', 'Tá pegando fogo!'],
  seguidas4: ['Ninguém segura!', 'Quatro! Que é isso!'],
  seguidas5: ['Cinco! Que show!', 'Isso é balaca pura!'],
  seguidas6: ['{n} seguidas! Chama os bombeiros!', '{n}! Virou lenda!'],
  pulou: ['Arregou!', 'Essa não deu!', 'Fugiu da raia!', 'Passa a próxima!'],
  dez: ['Dez segundos!', 'Só mais dez!', 'Corre, faltam dez!'],
  apertou: ['Opa, opa, opa! {nome} apertou o botão!', 'Para tudo! {nome} ouviu alguma coisa!', 'Ih, sujou! {nome} tá de olho!'],
  flagra: ['Não pode! {nome} falou {palavra}!', 'Não, não, não! {palavra} não pode, {nome}!', 'Que língua solta, {nome}! {palavra} tava na lista!', 'Tava escrito na carta, {nome}! {palavra} não pode!'],
  alarme: ['Alarme falso! Segue o baile!', 'Não foi nada! Bola pra frente!', 'Ouviu errado! Continua valendo!'],
  tempo: ['Acabou o tempo! {time} fizeram {pontos}!', 'Fim de papo! {pontos} na conta dos {time}!'],
  tempoZero: ['Acabou o tempo! E os {time} saem de mãos abanando!', 'Fim de papo! {time}, zero ponto! Que fase!'],
  mosca: ['E os fiscais comeram mosca, hein!', 'E passou proibida, e ninguém viu!'],
  suspense: ['E quem levou essa foi...', 'Rufem os tambores! Deu...'],
  fim: ['{time}! {a} a {b}! É campeão!', '{time}! {a} a {b}! Pode balaquear!', '{time}! {a} a {b}! Os donos da festa!'],
  premio: ['E a {premio} vai pra {nome}!', '{premio}: {nome}!'],
  cutuca: ['Ei, não pode!', 'Tira o dedo daí!', 'Não pode cutucar!', 'Ui, faz cócegas!', 'Bah, de novo?', 'Eu não falo nada! Tô com a boca lacrada!', 'Cria logo essa sala!'],
  teste: ['Oi! Aqui é {nome}, e eu falo assim!', 'Bah, que voz linda essa minha!', 'Não pode! Não pode! Gostou?']
};
const CURTAS = ['valendo', 'acerto', 'seguidas2', 'seguidas3', 'seguidas4', 'seguidas5', 'seguidas6', 'pulou', 'dez'];
/* o que aparece escrito na tela quando o time embala */
const EMBALO = { 2: 'Dobradinha!', 3: 'Pegou fogo!', 4: 'Ninguém segura!', 5: 'Que show!', 6: 'Virou lenda!' };

const ultima = {};
function frase(tipo, dados = {}) {
  const todas = FRASES[tipo], opcoes = todas.length > 1 ? todas.filter(f => f !== ultima[tipo]) : todas;
  const f = ultima[tipo] = opcoes[Math.floor(Math.random() * opcoes.length)];
  return f.replace(/\{(\w+)\}/g, (_, k) => String(dados[k] ?? ''));
}
/* quantas cartas o time acertou em seguida, contando de trás pra frente */
function seguidas(log) {
  let n = 0;
  for (let i = log.length - 1; i >= 0 && log[i].r === 'ok'; i--) n++;
  return n;
}
const embalo = n => EMBALO[Math.min(n, 6)] || '';
const pontos = n => n === 1 ? '1 ponto' : n + ' pontos';

NP.narrador = { FRASES, CURTAS, frase, seguidas, embalo, pontos };
})();
