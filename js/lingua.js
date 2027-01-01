/* As línguas do jogo. O texto em português é a própria chave: tr('Criar sala') devolve a tradução da língua atual.
   Texto novo na tela passa por tr() e ganha uma linha aqui; `node --test testes/lingua.test.js` acusa o que faltar.
   {nome}, {n}... são trocados na hora. A sala inteira usa uma língua só, porque a carta é a mesma pra todo mundo. */
(() => {
const NP = globalThis.NP = globalThis.NP || {};

/* fala: a língua da página, das vozes e do microfone. pasta: por onde o convite entra, pra prévia do link sair na língua certa */
const LINGUAS = {
  pt: { nome: 'Português', fala: 'pt-BR', pasta: '' },
  en: { nome: 'English', fala: 'en-US', pasta: 'en/' }
};

const EM_INGLES = {
  'Não Pode!': 'Nope!',
  'NÃO PODE!': 'NOPE!',
  'Tagarelas': 'Chatterboxes',
  'Fofoqueiros': 'Gossips',
  'Alguém': 'Someone',
  'Fulano {n}': 'Player {n}',
  'Menu': 'Menu',
  'Fechar': 'Close',
  'Voltar': 'Back',

  /* capa */
  'Não Pode! Cutucar o mascote': 'Nope! Poke the mascot',
  'Cutucar': 'Poke',
  'areia': 'sand', 'mar': 'sea', 'sol': 'sun', 'praia?': 'beach?',
  'Faça seu time adivinhar a palavra sem falar as proibidas. O outro time está de olho.': 'Get your team to guess the word without saying the forbidden ones. The other team is all ears.',
  'Trocar boneco': 'Change character',
  'Seu nome': 'Your name',
  'Como te chamam?': 'What do we call you?',
  'Língua': 'Language',
  'Entrar na sala {cod}': 'Join room {cod}',
  'Voltar pra sala {cod}': 'Back to room {cod}',
  'Continuar o treino': 'Continue practice',
  'Quero outra coisa': 'I want something else',
  'Esta versão de demonstração joga só com robôs. As salas online funcionam no site do jogo.': 'This demo only plays with robots. Online rooms work on the game\'s website.',
  'Criar sala': 'Create a room',
  'Tem um código?': 'Got a code?',
  'Entrar': 'Join',
  'Tá sem ninguém por perto?': 'Nobody around?',
  'Treinar com robôs': 'Practice with robots',
  'Mesa de teste': 'Test table',
  'Como se joga': 'How to play',

  /* entrando */
  'Procurando a sala {cod}': 'Looking for room {cod}',
  'Tá demorando. Confere se o código está certo e se quem criou a sala está com o jogo aberto na tela.': 'This is taking a while. Check the code, and make sure whoever created the room has the game open on their screen.',
  'Só um instante...': 'Just a moment...',

  /* lobby */
  'pulos à vontade': 'unlimited skips',
  'sem pular': 'no skips',
  '{n} pulo': '{n} skip', '{n} pulos': '{n} skips',
  '{n} turno cada': '{n} turn each', '{n} turnos cada': '{n} turns each',
  '{n} proibidas': '{n} forbidden',
  'Falou, acaba o turno.': 'Say one, turn\'s over.',
  'Falou, perde a carta.': 'Say one, lose the card.',
  'Dicas digitadas.': 'Typed clues.',
  'Dicas faladas.': 'Spoken clues.',
  'Vir pra cá': 'Join this team',
  'Robô': 'Robot',
  'Pôr um robô nos {time}': 'Add a robot to the {time}',
  'Treino com robôs': 'Robot practice',
  'Só você de gente': 'You\'re the only human',
  'Ampliar QR code': 'Enlarge QR code',
  'Sala': 'Room',
  'Convidar': 'Invite',
  'Na plateia: {nomes}': 'In the audience: {nomes}',
  'Só quero assistir (bom pra TV)': 'Just watching (great for a TV)',
  'Configurar': 'Settings',
  'Ver regras': 'See rules',
  'Criar cartas': 'Make cards',
  'Cartas da galera ({n})': 'Homemade cards ({n})',
  'Sortear os times': 'Shuffle the teams',
  'Completar com robôs': 'Fill up with robots',
  'Começar': 'Start',
  'Esperando {nome} começar': 'Waiting for {nome} to start',
  'Mudar nome e boneco': 'Change name and character',
  'Dono da sala': 'Room host',
  'caiu': 'offline',
  'Tirar {nome}': 'Remove {nome}',

  /* vez de alguém */
  'É a sua vez de falar': 'You\'re up',
  'Faça seu time adivinhar sem dizer nenhuma das proibidas. Nem pedaço delas.': 'Get your team to guess the word without saying any forbidden one. Not even part of one.',
  'Prepare o palpite': 'Get ready to guess',
  '{nome} dá as dicas e você digita o que acha que é.': '{nome} gives the clues and you type what you think it is.',
  '{nome} dá as dicas em voz alta. Grite o que achar que é.': '{nome} gives the clues out loud. Shout what you think it is.',
  'Olho vivo': 'Stay sharp',
  'Você vai ver a carta. Se {nome} disser uma proibida, aperte o botão vermelho.': 'You\'ll see the card. If {nome} says a forbidden word, hit the red button.',
  'Hora do show': 'Showtime',
  '{nome} vai dar as dicas.': '{nome} is giving the clues.',
  'Vez dos {time}': '{time} are up',
  'Vez dos {time}, desempate!': '{time} are up, tiebreaker!',
  '{nome} vai falar': '{nome} is up',
  'Já vai...': 'Here we go...',
  'Valendo!': 'Go!',
  'Esperando {nome} apertar "Valendo"': 'Waiting for {nome} to hit "Go"',
  'Passar a vez pra outra pessoa': 'Pass the turn to someone else',

  /* turno rolando */
  'Carta da galera': 'Homemade card',
  '{n} seguidas': '{n} in a row',
  'Você': 'You',
  'Suas dicas aparecem aqui.': 'Your clues show up here.',
  'As dicas aparecem aqui.': 'Clues show up here.',
  'Falar no microfone': 'Use the microphone',
  'Mandar': 'Send',
  'Reagir com {e}': 'React with {e}',
  'Digite uma dica': 'Type a clue',
  'Digite seu palpite': 'Type your guess',
  'Pular': 'Skip',
  'Pular ({n})': 'Skip ({n})',
  'Acertaram!': 'Got it!',
  'O microfone está ajudando os fiscais. Toque pra desligar': 'The microphone is helping the refs. Tap to turn it off',
  'Ligar o microfone fiscal': 'Turn on the ref microphone',
  'Que palavra é essa?': 'What\'s the word?',
  '{nome} está dando as dicas': '{nome} is giving clues',
  'Leia as dicas de {nome} e digite seu palpite.': 'Read the clues from {nome} and type your guess.',
  'Escute {nome} e grite seu palpite.': 'Listen to {nome} and shout your guess.',
  'Ninguém acertou ainda.': 'No right guesses yet.',
  'O microfone ouviu “{t}”': 'The microphone heard “{t}”',
  'apertou o botão!': 'hit the button!',
  'Que palavra foi?': 'Which word was it?',
  'Que palavra proibida foi dita?': 'Which forbidden word was said?',
  'Que palavra foi dita?': 'Which word did they say?',
  'O tempo está parado. Isso encerra o turno deles e dá 1 ponto pra vocês.': 'The clock is stopped. This ends their turn and gives your team 1 point.',
  'O tempo está parado. Isso tira a carta deles e dá 1 ponto pra vocês.': 'The clock is stopped. This takes their card and gives your team 1 point.',
  'Foi na carta anterior ({w})': 'It was on the previous card ({w})',
  'Alarme falso, segue o jogo': 'False alarm, keep playing',
  'Tempo!': 'Time!',
  'E deu...': 'And the winner is...',
  '{a} flagrou {b} na carta {w}': '{a} caught {b} on the card {w}',

  /* resumo do turno */
  '{nome} falou “{dita}”': '{nome} said “{dita}”',
  'Quem falava saiu do jogo': 'The clue giver left the game',
  'Acabou o tempo!': 'Time\'s up!',
  '{time} acertaram {n} carta.': '{time} got {n} card.',
  '{time} acertaram {n} cartas.': '{time} got {n} cards.',
  '{time} não acertaram nenhuma.': '{time} didn\'t get any.',
  'disse "{dita}"': 'said "{dita}"',
  '{nome} acertou': '{nome} got it',
  'pulou': 'skipped',
  'não deu tempo': 'out of time',
  'Os fiscais comeram mosca:': 'The refs were snoozing:',
  'passou {dita} em {w}': 'they missed {dita} on {w}',
  'Ver quem ganhou': 'See who won',
  'Próximo turno': 'Next turn',

  /* fim */
  'Matraca de ouro': 'Golden Tongue', '{n} dica certeira': '{n} winning clue', '{n} dicas certeiras': '{n} winning clues',
  'Vidente': 'Mind Reader', '{n} palpite certo': '{n} right guess', '{n} palpites certos': '{n} right guesses',
  'Dedo-duro': 'Top Snitch', '{n} flagra': '{n} catch', '{n} flagras': '{n} catches',
  'Língua solta': 'Loose Lips', '{n} proibida dita': '{n} forbidden word said', '{n} proibidas ditas': '{n} forbidden words said',
  'Deu {time}!': '{time} win!',
  '{a} a {b}': '{a} to {b}',
  'Jogar de novo': 'Play again',

  /* como se joga */
  'Dois times.': 'Two teams.',
  'A cada turno, uma pessoa vê a carta e dá dicas pro próprio time adivinhar a palavra grande.': 'Each turn, one person sees the card and gives clues so their own team can guess the big word.',
  'Não pode': 'You can\'t',
  'falar a palavra da carta, nenhuma das proibidas, nem parentes delas (se "nadar" é proibida, "nadando" também é). Gesto e mímica também não valem.': 'say the word on the card, any of the forbidden ones, or their relatives (if "swim" is forbidden, so is "swimming"). No gestures or miming either.',
  'Acertaram?': 'Did they get it?',
  'Quem está falando toca em Acertaram! e vem outra carta. Travou? Pula.': 'The clue giver taps Got it! and a new card shows up. Stuck? Skip.',
  'O time adversário vê a mesma carta.': 'The other team sees the same card.',
  'Se ouvir uma proibida, aperta o botão vermelho e diz qual foi. O turno acaba ali e o time que flagrou ganha 1 ponto.': 'If they hear a forbidden word, they hit the red button and say which one it was. The turn ends right there and the team that caught it scores 1 point.',
  'Vence': 'The winner is',
  'quem tiver mais pontos quando todos os turnos acabarem. Empatou, tem turno extra.': 'the team with the most points when all the turns are over. If it\'s a tie, there are extra turns.',
  'Joguem no mesmo lugar ou numa chamada de voz, cada um no seu celular. Sem poder falar? O dono da sala toca em Configurar e escolhe "Dicas digitadas".': 'Play in the same place or on a voice call, everyone on their own phone. Can\'t talk? The host taps Settings and picks typed clues.',

  /* menu */
  'Corrigir o placar': 'Fix the score',
  'Tirar ponto dos {time}': 'Take a point from the {time}',
  'Dar ponto aos {time}': 'Give a point to the {time}',
  'Efeitos sonoros': 'Sound effects',
  'Música': 'Music',
  'Narrador': 'Announcer',
  'Com todo mundo junto, um aparelho só já basta': 'If you\'re all in one place, one device is enough',
  'Vozes dos bonecos': 'Character voices',
  'Leem as dicas e os palpites digitados': 'They read typed clues and guesses out loud',
  'Luzes do show': 'Stage lights',
  'Vibração': 'Vibration',
  'Encerrar partida e voltar pros times': 'End the game and go back to the teams',
  'Sair da sala': 'Leave the room',

  /* convite e perfil */
  'Entre pela câmera': 'Join with your camera',
  'Aponte a câmera do celular, ou abra o jogo e digite': 'Point your phone\'s camera here, or open the game and type',
  'Mandar o link': 'Send the link',
  'QR code da sala': 'Room QR code',
  'Sortear outro': 'Roll another one',
  'Formato': 'Shape', 'Olhos': 'Eyes', 'Boca': 'Mouth', 'Cor': 'Color', 'Enfeite': 'Extra',
  'Ouvir': 'Listen',
  'Ouvir a voz do boneco': 'Hear your character\'s voice',
  'A voz muda junto: a cor dá o tom, a boca dá a pressa.': 'The voice changes too: color sets the pitch, mouth sets the speed.',
  'Pronto': 'Done',

  /* regras */
  'Regras da partida': 'Game settings',
  'Só {nome} pode mudar.': 'Only {nome} can change these.',
  'Muda pra sala inteira, com cartas, narrador e link de convite.': 'Changes it for the whole room: cards, announcer and invite link.',
  'Tempo de cada turno': 'Time per turn',
  'Turnos por time': 'Turns per team',
  'Pulos por turno': 'Skips per turn',
  'À vontade': 'Unlimited',
  'Nenhum': 'None',
  'Proibidas em cada carta': 'Forbidden words per card',
  'Falou palavra proibida': 'Said a forbidden word',
  'Acaba o turno': 'Turn ends',
  'Só perde a carta': 'Just lose the card',
  'Como as dicas são dadas': 'How clues are given',
  'Faladas': 'Spoken',
  'Digitadas': 'Typed',
  'Com robô na sala as dicas são sempre digitadas (ou ditadas no microfone), senão eles não entendem.': 'With robots in the room, clues are always typed (or dictated to the microphone), or they won\'t understand.',
  'Baralhos': 'Decks',

  /* cartas da galera */
  'Cartas da galera': 'Homemade cards',
  'Invente cartas com as piadas internas do grupo. Elas entram no sorteio junto com as outras, e nunca caem pra você adivinhar.': 'Make cards out of your group\'s inside jokes. They get shuffled in with the others, and you never have to guess your own.',
  'Palavra pra adivinhar': 'Word to guess',
  'Proibidas': 'Forbidden words',
  'Proibidas (pelo menos 3)': 'Forbidden words (at least 3)',
  'Proibida {n}': 'Forbidden word {n}',
  'Pôr no baralho': 'Add to the deck',
  'Suas cartas': 'Your cards',
  'Apagar {w}': 'Delete {w}',

  /* avisos */
  'Sem conexão. Tentando voltar...': 'No connection. Trying to get back...',
  'Esperando o dono da sala voltar...': 'Waiting for the host to come back...',
  'Essa sala está cheia.': 'That room is full.',
  'Você saiu da sala.': 'You left the room.',
  'O navegador só libera salas online em endereço https.': 'Your browser only allows online rooms on an https address.',
  'Não deu pra conectar. Tenta de novo?': 'Couldn\'t connect. Try again?',
  'O navegador não liberou o microfone.': 'Your browser blocked the microphone.',
  'O microfone não funcionou aqui.': 'The microphone didn\'t work here.',
  'Os efeitos sonoros estão desligados no menu.': 'Sound effects are turned off in the menu.',
  'Este aparelho não tem voz em português.': 'This device doesn\'t have an English voice.',
  'Deixa pelo menos um baralho.': 'Keep at least one deck.',
  'Bora jogar Não Pode! Sala {cod}': 'Let\'s play Nope! Room {cod}',
  'Link copiado! É só colar no grupo.': 'Link copied! Just paste it in the group chat.',
  'O código tem 5 letras.': 'The code has 5 letters.',
  'Carta no baralho!': 'Card added!',

  /* mesa de teste */
  'Cada celular é um jogador de verdade, na mesma sala. Comece pelo primeiro, que é o dono.': 'Each phone is a real player in the same room. Start with the first one: that\'s the host.',
  '+ celular': '+ phone', '− celular': '− phone',
  'Recomeçar': 'Start over',
  'Voltar pro jogo': 'Back to the game',
  'Celular de {nome}': '{nome}\'s phone',
  'dá as dicas': 'gives the clues', 'adivinha': 'guesses', 'fiscaliza': 'is the ref', 'assiste': 'watches',
  'escolhendo time': 'picking a team', 'esperando a vez': 'waiting', 'preparar...': 'get ready...', 'vendo o resumo': 'reading the recap', 'fim de jogo': 'game over'
};
const TRADUCOES = { pt: null, en: EM_INGLES };

let atual = 'pt';
const vale = l => Object.hasOwn(LINGUAS, l);
function tr(txt, dados) {
  const s = TRADUCOES[atual]?.[txt] ?? txt;
  return dados ? s.replace(/\{(\w+)\}/g, (_, k) => String(dados[k] ?? '')) : s;
}

NP.lingua = {
  LINGUAS, TRADUCOES, vale,
  get atual() { return atual; },
  usa(l) { if (vale(l)) atual = l; return atual; },
  /* "#ABCDE-en" → sala ABCDE em inglês; sala sem língua no link é em português; "#-en" é só a língua */
  doLink(hash) {
    const [cod, l] = String(hash || '').replace(/^#/, '').split('-');
    return { cod, lingua: vale(l) ? l : cod.length === 5 ? 'pt' : null };
  },
  /* português pra quem tem português entre as línguas do aparelho; inglês pro resto do mundo */
  doAparelho: (lista = []) => !lista.length || lista.some(l => /^pt\b/i.test(l)) ? 'pt' : 'en'
};
NP.tr = tr;
})();
