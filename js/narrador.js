/* O que o narrador balaqueiro diz em cada hora. Só escolhe frases: não toca em tela, som nem rede. */
(() => {
const NP = globalThis.NP = globalThis.NP || {};

/* {nome}, {time}, {palavra}... são trocados na hora. Nada de masculino ou feminino pra pessoa: nome não diz isso.
   As de CURTAS saem com o turno rolando, por cima de quem dá as dicas: têm que ser rapidinhas. */
const FRASES = {
pt: {
  chegada: ['Bem-vindos ao Não Pode! Quem tem língua solta, que se cuide!', 'Tá começando o Não Pode! O jogo em que falar demais custa caro!', 'Chega mais, que hoje tem Não Pode! Aqui quem se empolga, se entrega!'],
  entrou: ['{nome} chegou chegando!', 'Olha quem apareceu: {nome}!', 'Abram alas pra {nome}!', 'Segura, que {nome} tá na área!', 'Bah, agora ficou sério! {nome} entrou no jogo!'],
  robo: ['{nome} na área!', 'Bateria cheia e língua afiada!', 'Oi, humanos! Vim ganhar de vocês!', 'Hoje eu não erro nenhuma!'],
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
},
en: {
  chegada: ['Welcome to Nope! If you have a big mouth, watch out!', 'It\'s time for Nope! The game where talking too much costs you!', 'Come on in, it\'s Nope night! Get carried away and you give it away!'],
  entrou: ['{nome} is in the house!', 'Look who showed up: {nome}!', 'Make way for {nome}!', 'Uh-oh, here comes {nome}!', 'Now it\'s serious! {nome} joined the game!'],
  robo: ['{nome}, reporting for duty!', 'Battery full, tongue sharp!', 'Hello, humans! I came to beat you!', 'I never miss. Almost never!'],
  sorteio: ['All shuffled up! Now this is getting good!', 'Swap, swap! Meet your new teams!', 'Fate has spoken! Send your complaints to fate!'],
  abertura: ['Ladies, gentlemen and everybody else! It\'s Nope time! First up, the {time}, with {nome} on the mic!', 'Lights on, mouths shut! The {time} go first, with {nome} giving the clues!', 'Step right up! Opening the show, the {time}, with {nome}!'],
  vez: ['The {time} are up! {nome}, show us what you\'ve got!', 'Over to the {time}! Make it count, {nome}!', 'Here come the {time}! {nome} on the mic!', 'Listen up, {time}! {nome} has something to say!', 'Clear the stage for the {time}! Go, {nome}!'],
  minhavez: ['You\'re up, {nome}! Knock \'em dead!', 'This is your moment, {nome}! Just don\'t say too much!', '{nome}, the mic is yours! Watch your mouth!'],
  desempate: ['It\'s a tie! Now or never! {nome}, the {time} are counting on you!', 'Tiebreaker! My poor heart! Go, {nome}!'],
  valendo: ['Go!', 'Clock\'s running!', 'Start talking!', 'Go, go, go!', 'Let\'s go!'],
  acerto: ['Nice!', 'Beautiful!', 'Well done!', 'Bullseye!', 'There it is!', 'Oh, that was smooth!', 'That\'s what I like!', 'Too easy!'],
  seguidas2: ['Double!', 'Another one!', 'Two in a row!'],
  seguidas3: ['Three in a row! On fire!', 'They\'re heating up!'],
  seguidas4: ['Unstoppable!', 'Four! Are you kidding me?'],
  seguidas5: ['Five! What a show!', 'Now they\'re just showing off!'],
  seguidas6: ['{n} in a row! Call the fire department!', '{n}! Legendary!'],
  pulou: ['Chickened out!', 'Not that one!', 'Next!', 'Moving on!'],
  dez: ['Ten seconds!', 'Just ten left!', 'Hurry, ten to go!'],
  apertou: ['Whoa, whoa, whoa! {nome} hit the button!', 'Stop everything! {nome} heard something!', 'Uh-oh! {nome} is onto something!'],
  flagra: ['Nope! {nome} said {palavra}!', 'Nope, nope, nope! You can\'t say {palavra}, {nome}!', 'Loose lips, {nome}! {palavra} was on the list!', 'It was right there on the card, {nome}! {palavra} is a nope!'],
  alarme: ['False alarm! Carry on!', 'It was nothing! Keep going!', 'Heard it wrong! Still good!'],
  tempo: ['Time\'s up! The {time} scored {pontos}!', 'That\'s it! {pontos} for the {time}!'],
  tempoZero: ['Time\'s up! And the {time} walk away with nothing!', 'That\'s it! {time}, zero points! Ouch!'],
  mosca: ['And the refs were sound asleep!', 'And a forbidden word got through, and nobody noticed!'],
  suspense: ['And the winner is...', 'Drum roll, please! It\'s...'],
  fim: ['The {time}! {a} to {b}! Champions!', 'The {time}! {a} to {b}! Bragging rights are yours!', 'The {time}! {a} to {b}! They own the place!'],
  premio: ['And the {premio} award goes to {nome}!', '{premio}: {nome}!'],
  cutuca: ['Hey! Nope!', 'Hands off!', 'No poking!', 'Hee hee, that tickles!', 'Seriously, again?', 'I\'m not saying a word! My mouth is taped shut!', 'Create that room already!'],
  teste: ['Hi! I\'m {nome}, and this is how I sound!', 'Wow, what a gorgeous voice I have!', 'Nope! Nope! Do you like it?']
}
};
const CURTAS = ['valendo', 'acerto', 'seguidas2', 'seguidas3', 'seguidas4', 'seguidas5', 'seguidas6', 'pulou', 'dez'];
/* o que aparece escrito na tela quando o time embala */
const EMBALO = {
  pt: { 2: 'Dobradinha!', 3: 'Pegou fogo!', 4: 'Ninguém segura!', 5: 'Que show!', 6: 'Virou lenda!' },
  en: { 2: 'Double!', 3: 'On fire!', 4: 'Unstoppable!', 5: 'What a show!', 6: 'Legendary!' }
};
const PONTOS = { pt: ['ponto', 'pontos'], en: ['point', 'points'] };
const lang = () => NP.lingua.atual;

const ultima = {};
function frase(tipo, dados = {}) {
  const todas = FRASES[lang()][tipo], opcoes = todas.length > 1 ? todas.filter(f => f !== ultima[tipo]) : todas;
  const f = ultima[tipo] = opcoes[Math.floor(Math.random() * opcoes.length)];
  return f.replace(/\{(\w+)\}/g, (_, k) => String(dados[k] ?? ''));
}
/* quantas cartas o time acertou em seguida, contando de trás pra frente */
function seguidas(log) {
  let n = 0;
  for (let i = log.length - 1; i >= 0 && log[i].r === 'ok'; i--) n++;
  return n;
}
const embalo = n => EMBALO[lang()][Math.min(n, 6)] || '';
const pontos = n => `${n} ${PONTOS[lang()][n === 1 ? 0 : 1]}`;

NP.narrador = { FRASES, CURTAS, frase, seguidas, embalo, pontos };
})();
