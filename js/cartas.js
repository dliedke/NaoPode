/* Baralho do Não Pode!
   Uma carta por linha:  Palavra | quatro palavras proibidas | três dicas (usadas só pelos robôs)
   Pra criar cartas novas, é só acrescentar linhas. `node testes/cartas.test.js` confere se nenhuma dica fala palavra proibida. */
(() => {
const BARALHOS = {
comida: { nome: 'Comes e bebes', cor: '#ff7a59', cartas: `
Brigadeiro|chocolate,festa,granulado,doce|bolinha que some da mesa antes do parabéns;enrola na mão com manteiga;fica numa forminha de papel
Pastel|feira,fritura,massa,caldo de cana|vem estufado e queima a boca na primeira mordida;o de vento é uma decepção;retângulo dourado que pinga óleo no papel
Coxinha|frango,salgado,festa,frita|tem formato de gota;lanche clássico de padaria e lanchonete;começa a comer pela ponta ou pela base
Feijoada|feijão,porco,sábado,couve|prato pesado que pede uma soneca depois;panelão preto borbulhando;leva orelha e pé na receita tradicional
Pão de queijo|Minas,polvilho,café,mineiro|bolinha quentinha que estica por dentro;clássico de aeroporto e de rodoviária;impossível comer só um
Churrasco|carne,brasa,picanha,gaúcho|tem sempre um parente cuidando da grelha;a fumaça invade o vizinho;pede farofa e vinagrete
Pizza|massa,fatia,redonda,Itália|chega de moto numa caixa quadrada;tem metade de um sabor e metade de outro;os paulistanos pedem no fim de semana
Sorvete|gelado,casquinha,verão,derreter|vem em bola ou no palito;congela o cérebro se for rápido demais;flocos, creme e morango no mesmo pote
Açaí|roxo,Pará,tigela,granola|deixa o dente manchado;o povo do norte come com peixe;pós-treino de surfista
Cuscuz|milho,Nordeste,vapor,café da manhã|flocão molhado numa panelinha especial;vai bem com ovo e manteiga;o paulista faz com sardinha e enfeita
Tapioca|goma,mandioca,Nordeste,frigideira|disquinho branco dobrado ao meio;não tem glúten;peneira um pozinho e ele gruda sozinho no calor
Farofa|farinha,mandioca,churrasco,seca|não dá pra assobiar com a boca cheia dela;leva bacon e banana na versão caprichada;gíria pra turista que leva tudo pra praia
Caipirinha|limão,cachaça,açúcar,drinque|é macerada com um socador de madeira;o gringo pede assim que chega no hotel;depois da terceira todo mundo samba
Guaraná|refrigerante,Amazônia,Antarctica,fruta|parece um olhinho quando está no pé;o pó dá energia de manhã;par perfeito da pipoca na propaganda antiga
Café|preto,xícara,cafeína,acordar|a visita chega e você passa um;o cheirinho invade a casa cedo;tem expresso e tem pingado
Chimarrão|erva,cuia,gaúcho,mate|passa de mão em mão numa roda;não pode mexer na bomba;bebida verde e amarga do sul
Paçoca|amendoim,junina,doce,esfarela|desmancha antes de chegar na boca;suja a camisa toda de farelo;tem uma embalagem com um coração
Pipoca|milho,cinema,panela,estourar|faz barulho de tiroteio na cozinha;sempre sobra piruá no fundo do balde;come vendo filme
Miojo|macarrão,três minutos,instantâneo,tempero|quebra ao meio antes de jogar na água;salva quem mora sozinho;vem com um envelopinho de pó
Strogonoff|creme de leite,frango,batata palha,arroz|nome russo com alma brasileira;molho rosado de almoço de família;cada um escreve de um jeito diferente
Vatapá|Bahia,dendê,camarão,acarajé|creme alaranjado cheio de sabor;Dorival Caymmi cantou a receita;recheia um bolinho vendido por uma senhora de branco
Rapadura|cana,doce,dura,Nordeste|é boa mas não é mole não;bloco marrom que quebra o dente;Lampião levava no bornal
Bolo de cenoura|cobertura,chocolate,forno,laranja|receita da avó feita no liquidificador;leva um legume que o coelho adora;a casquinha brilhante de cima é a melhor parte
Ovo de Páscoa|chocolate,coelho,abril,presente|fica pendurado no teto do supermercado;vem embrulhado num papel brilhante enorme;é oco e custa caro
Panetone|Natal,frutas cristalizadas,uva-passa,dezembro|vem numa caixa com barbantinho;a empresa dá no fim do ano;divide a família por causa do recheio
Gelatina|colorida,treme,pó,sobremesa|comida clássica de hospital;balança sozinha na taça;mistura com água fervendo e espera endurecer
Moqueca|peixe,dendê,Bahia,capixaba|dois estados brigam pela receita original;ensopado que chega borbulhando;leva leite de coco e pimentão
Pamonha|milho,palha,carro,Piracicaba|o alto-falante anuncia que está quentinha;vem amarrada numa trouxinha verde;venha provar, minha senhora
Vinagrete|tomate,cebola,vinagre,churrasco|tudo cortadinho em cubinhos;acompanha a carne na grelha;molho frio que vai em cima do pão com linguiça
Água de coco|praia,canudo,verde,hidratar|vem num copo natural que abre com facão;o quiosque serve geladinha;boa pra curar ressaca
Torresmo|porco,frito,gordura,pele|faz crec crec na mordida;o cardiologista não recomenda;vem num pratinho com limão e cerveja
Pimenta|ardida,molho,vermelha,malagueta|nos olhos dos outros é refresco;faz sair fumaça da orelha;o mexicano bota em tudo
Quindim|coco,amarelo,ovo,doce|brilha como se fosse de plástico;o corcunda do Sítio tinha um parente rinoceronte com esse nome;sobremesa redonda com um furinho no meio
Leite condensado|lata,brigadeiro,doce,Moça|todo mundo já tomou direto do furinho;base de quase toda sobremesa brasileira;cozinha na pressão e fica marrom
Azeitona|pizza,verde,caroço,azeite|bolinha que se esconde na empada;metade da mesa tira e deixa no canto do prato;fica boiando no copinho do martini
Marmita|almoço,trabalho,pote,comida|esquenta no micro-ondas do escritório;tampa que vaza dentro da mochila;faz sete no domingo e congela
` },
bichos: { nome: 'Bicharada', cor: '#7bc950', cartas: `
Capivara|roedor,rio,Curitiba,grande|a mais tranquila da natureza, amiga de todo mundo;parece um porquinho-da-índia gigante;toma banho de lago na beira da marginal
Tucano|bico,laranja,ave,Amazônia|tem um narigão colorido;estampa a nota de alguma coisa que ninguém lembra;joga a comida pra cima antes de engolir
Bicho-preguiça|devagar,árvore,lento,dormir|desce uma vez por semana pra ir ao banheiro;tem cara de quem está sempre sorrindo;leva um mês pra atravessar a rua
Mico-leão-dourado|macaco,nota,vinte reais,extinção|tem uma juba ruiva;você já teve um na carteira;mora na mata atlântica do Rio de Janeiro
Pernilongo|mosquito,picar,sangue,zumbido|canta no seu ouvido às três da manhã;some quando você acende a luz;deixa uma coceirinha vermelha
Barata|inseto,chinelo,nojo,voar|sobrevive até a bomba atômica;quando abre as asas acaba a coragem de todo mundo;Kafka escreveu sobre um homem que virou uma coisa assim
Galinha|ovo,pintinho,galo,pena|a pintadinha é popstar das crianças;cisca o quintal inteiro;faz có có có
Onça-pintada|felino,manchas,Pantanal,cinquenta reais|o amigo dela é um falso;gatona brava da mata;hora de beber água é perigosa
Papagaio|falar,verde,repetir,louro|mora no ombro de um marinheiro de tapa-olho;é personagem de piada suja;dá o pé quando você pede
Cachorro|latir,osso,melhor amigo,gato|abana quando você chega em casa;come o seu sapato;tem o caramelo, patrimônio nacional
Gato|miar,sete vidas,rato,felino|dorme no teclado bem na hora da reunião;derruba o copo da mesa olhando pra você;dono da casa que aceita você como funcionário
Tartaruga|casco,lenta,ninja,lebre|ganhou uma corrida na fábula;quatro delas comem pizza no esgoto de Nova York;vive mais de cem anos
Elefante|tromba,grande,memória,orelha|incomoda muita gente;o Dumbo é um que voa;tem medo de rato no desenho animado
Girafa|pescoço,alta,manchas,África|vê o desfile sem precisar subir em nada;gastaria uma fortuna com cachecol;olha dentro do apartamento do segundo andar
Pinguim|gelo,Antártida,terno,ave|fica em cima da geladeira da vovó;anda balançando feito quem está apertado;está sempre vestido pra um casamento
Jacaré|dente,boca,Pantanal,réptil|quem fica parado vira bolsa;o verdinho da camisa polo é parente dele;nada de costas em rio que tem piranha
Formiga|açúcar,trabalhar,cigarra,formigueiro|anda em fila na pia da cozinha;carrega cinquenta vezes o próprio peso;na fábula guardou comida pro inverno
Borboleta|lagarta,asas,casulo,voar|dá um friozinho desses na barriga quando a gente se apaixona;é um estilo difícil de natação;tatuagem clássica de tornozelo
Pato|quack,lagoa,Donald,nadar|quem paga por isso leva a culpa dos outros;o do Tucupi é famoso em Belém;versão de borracha fica na banheira
Tubarão|dente,mar,barbatana,Recife|baby, doo doo doo doo;a musiquinha de suspense avisa que ele vem;placa na praia de Boa Viagem
Morcego|noite,sangue,Batman,vampiro|dorme de cabeça pra baixo;enxerga pelo som;mora no telhado e come fruta
Sapo|pular,verde,príncipe,beijo|não lava o pé porque não quer;coaxa quando vai chover;tem gente que engole um por dia no trabalho
Vaca|leite,boi,mugir,fazenda|faz muuu;é sagrada na Índia;foi pro brejo
Cavalo|montar,galope,crina,corrida|quando é dado não se olham os dentes;tem ferradura da sorte;peça do xadrez que anda em L
Arara|azul,colorida,ave,papagaio|o filme do Blu passa no Rio;também é onde se penduram roupas;voa sempre em casal
Boto|cor-de-rosa,Amazônia,lenda,golfinho|vira um moço de chapéu branco na festa;culpado de muita gravidez misteriosa;nada lá em Manaus
Urubu|preto,carniça,lixo,Flamengo|fica rodando em círculo lá no alto;se está em cima, aí tem defunto;mascote rubro-negro
Coruja|noite,olhos,sabedoria,cabeça|mãe que baba no filho é chamada assim;gira o pescoço quase inteiro;entrega cartas em Hogwarts
Lagartixa|parede,rabo,teto,réptil|perde um pedaço e nasce de novo;mora atrás do quadro da sala;fica grudada com os pezinhos perto da lâmpada
Pombo|praça,rato,voar,milho|já foi o e-mail de antigamente;faz sujeira na estátua;o do Muttley usava capacete e levava mensagem
Polvo|tentáculo,oito,mar,tinta|já adivinhou resultado da Copa;daria um ótimo baterista;tem três corações e muitos braços
Abelha|mel,colmeia,ferrão,flor|tem uma rainha mandando em todas;faz zum zum zum de listrinha;se ela sumir a humanidade passa fome
Porco|lama,bacon,chiqueiro,palmeiras|três irmãos construíram casinhas e veio o lobo;cofrinho clássico;tem rabinho enroladinho
Tatu|bola,buraco,casca,cavar|foi símbolo da Copa de 2014;vira uma esfera quando se assusta;é também aquilo que a criança tira do nariz
Cobra|veneno,rastejar,serpente,Butantã|ofereceu uma maçã pra Eva;vai fumar quando o impossível acontece;sogra maldosa ganha esse apelido
Caranguejo|mangue,lado,pinça,praia|dança lateral o dia inteiro;come quebrando com um martelinho em Fortaleza;é também o signo de câncer
` },
lugares: { nome: 'Lugares', cor: '#3aa7ff', cartas: `
Praia|areia,mar,sol,biquíni|a gente volta com grão até no ouvido;tem vendedor de mate e de canga;barraca fincada e cadeirinha dobrável
Padaria|pão,café,balcão,forno|abre antes do sol nascer;o paulista toma o chapado de manhã;fila de domingo com senha na mão
Aeroporto|avião,voar,embarque,viagem|uma garrafinha de água custa uma fortuna;gente correndo atrás do portão que mudou;abraço chorado na despedida
Elevador|subir,botão,andar,prédio|todo mundo olha pro número e ninguém conversa;o assunto lá dentro é o clima;o Lacerda fica em Salvador
Academia|musculação,treino,esteira,malhar|paga doze meses e vai em dois;selfie na frente do espelho;segunda-feira sempre lota
Shopping|loja,comprar,praça de alimentação,vitrine|passeio com ar-condicionado em dia de chuva;tem escada rolante e quiosque;o Papai Noel senta lá pra tirar foto
Supermercado|carrinho,compras,caixa,mercado|nunca vá com fome;a promoção é anunciada no alto-falante;você entra pra pegar um item e sai com vinte
Dentista|dente,cárie,boca,broca|faz perguntas quando você não pode responder;aquele barulhinho dá arrepio;pergunta se você passa o fio todo dia
Cinema|filme,tela,pipoca,ingresso|sempre alguém deixa o celular tocar;meia-entrada com carteirinha;os trailers duram meia hora
Biblioteca|livro,silêncio,ler,emprestar|shhhh;multa se devolver com atraso;lugar calminho de estudar antes da prova
Hospital|médico,doente,enfermeira,ambulância|cheiro de álcool e luz branca;horário de visita controlado;Grey's Anatomy se passa num desses
Cemitério|morto,túmulo,enterro,caixão|lota em dois de novembro;ninguém quer atravessar à meia-noite;lugar de descanso bem silencioso
Escola|professor,aluno,estudar,aula|tem um sinal que toca e todo mundo sai correndo;uniforme, mochila e merenda;a gente reclama e depois sente saudade
Estádio|futebol,torcida,arquibancada,Maracanã|o grito ecoa quando a rede balança;ola passando de um lado pro outro;tem gramado e refletores
Banheiro|privada,chuveiro,papel higiênico,xixi|todo mundo canta lá dentro;na balada tem fila só no feminino;o melhor lugar pra mexer no celular
Rodoviária|ônibus,viagem,passagem,terminal|a Tietê é gigante;banco duro e coxinha cara;gente dormindo abraçada na mochila
Fazenda|vaca,roça,animal,plantação|acorda com o galo;tem porteira e fogão a lenha;reality show da Record com famosos
Circo|palhaço,lona,trapézio,picadeiro|hoje tem marmelada? tem sim senhor;chega na cidade em caravana;o Soleil é o mais chique do mundo
Lua|noite,astronauta,céu,satélite|São Jorge mora lá com o cavalo;dizem que é de queijo;quando está cheia o lobisomem aparece
Farmácia|remédio,receita,doente,comprar|tem uma em cada esquina;pedem o CPF pra dar desconto;cruz verde piscando na fachada
Cristo Redentor|Rio de Janeiro,braços abertos,Corcovado,Jesus|dá pra chegar lá de trenzinho;uma das sete maravilhas modernas;o melhor abraço da cidade carioca
Paris|França,Torre Eiffel,amor,cidade luz|Emily foi morar lá na série;capital da moda;o Louvre guarda um sorriso misterioso
Boteco|cerveja,bar,petisco,garçom|cadeira de plástico na calçada;tem ovo colorido no vidro do balcão;onde se resolve todos os problemas do mundo
Salão de beleza|cabelo,unha,corte,cabeleireiro|fofoca da boa com revista na mão;secador gigante na cabeça;você pede dois dedos e tiram dez
Parque de diversões|roda-gigante,montanha-russa,brinquedo,criança|cheiro de algodão rosa e gente gritando;o trem fantasma não assusta ninguém;o Beto Carrero tem um
Cadeia|preso,polícia,grade,cela|no Banco Imobiliário você passa três rodadas lá;uniforme listrado no desenho;ver o sol nascer quadrado
Deserto|areia,calor,camelo,Saara|miragem de um lago com palmeiras;de dia cozinha e de noite congela;Aladdin passeia de tapete por cima
Floresta|árvore,mata,Amazônia,animais|Chapeuzinho atravessou pra visitar a vovó;tem o Curupira de guarda;fácil de se perder no meio de tanto tronco
Igreja|padre,missa,rezar,Deus|noiva sempre chega atrasada lá;tem sino e vitral;banco comprido de madeira
Cozinha|fogão,comida,panela,geladeira|a festa sempre termina lá;MasterChef acontece num lugar assim;tem um pano pendurado no puxador
Piscina|água,nadar,cloro,mergulho|bomba! e molhou todo mundo;a de bolinha é pras crianças;fazer xixi é proibido, mas...
Museu|arte,quadro,antigo,exposição|não encoste em nada;o do Ipiranga reabriu reformado;as estátuas ganham vida à noite no filme do Ben Stiller
Acampamento|barraca,fogueira,mato,dormir|todo filme de terror adolescente começa num;marshmallow no espeto;esqueci o repelente
Lotérica|Mega-Sena,aposta,boleto,fila|onde a gente compra esperança por cinco reais;paga conta de luz e sonha ficar rico;volante e canetinha amarrada
Laje|telhado,sol,churrasco,concreto|marquinha de fita feita lá em cima;bom lugar pra soltar pipa;puxadinho do segundo piso
Ilha|água,deserta,náufrago,cercada|levaria três coisas pra lá;Lost se passa numa;Fernando de Noronha é uma
` },
gente: { nome: 'Gente e profissões', cor: '#ff5fa2', cartas: `
Sogra|mãe,marido,esposa,genro|piada mais antiga do almoço de domingo;vem no pacote quando você casa;tem uma língua com esse nome na festinha, de soprar
Palhaço|circo,nariz vermelho,engraçado,maquiagem|Bozo e Patati Patatá;tem quem morra de medo;sapato número noventa e flor que espirra água
Bombeiro|fogo,mangueira,caminhão,incêndio|desce por um poste;salva gatinho em cima da árvore;posa pra calendário sem camisa
Motoboy|moto,entrega,capacete,iFood|passa voando no corredor buzinando;o código são os quatro últimos números;tem um baú nas costas
Goleiro|gol,luva,futebol,defender|veste camisa diferente dos colegas;Taffarel, vai que é sua!;fica sozinho no pênalti
Influenciador|Instagram,seguidores,publi,internet|faz dancinha e vende gominha pra cabelo;oi gente, voltei!;ganha recebidos e mostra a caixa
Astronauta|espaço,Lua,foguete,Nasa|Marcos Pontes foi o nosso;bebe suco num saquinho e flutua;um pequeno passo pro homem
Padre|igreja,missa,batina,rezar|escuta segredos dentro de uma casinha de madeira;Marcelo Rossi e Fábio de Melo;pergunta se alguém tem algo contra
Pirata|navio,tesouro,papagaio,tapa-olho|perna de pau e gancho;Jack Sparrow;também é o DVD do camelô
Vampiro|sangue,Drácula,dente,morcego|alérgico a alho e a sol;brilha em Crepúsculo;só entra se você convidar
Professor|aula,escola,aluno,ensinar|não é a bola que manda, é ele quem dá a nota;Girafales e Raimundo;merecia ganhar muito mais
Taxista|carro,Uber,passageiro,dirigir|sabe tudo de política e puxa assunto;bandeira dois de madrugada;conhece todos os atalhos
Bebê|chorar,fralda,mamadeira,criança|acorda os pais a cada duas horas;todo mundo diz que é a cara do pai;gugu dadá
Vizinho|lado,prédio,barulho,casa|liga a furadeira no sábado às oito;empresta uma xícara de açúcar;sabe a que horas você chegou ontem
Garçom|restaurante,bandeja,gorjeta,servir|você levanta o dedo e ele finge que não viu;anota tudo de cabeça e erra;escreve a conta num papelzinho
Detetive|crime,Sherlock,investigar,lupa|elementar, meu caro;jogo de tabuleiro com o Coronel Mostarda;sobretudo, chapéu e cachimbo
Cupido|flecha,amor,asa,coração|bebê peladinho com péssima pontaria;trabalha bastante em junho;juntou os dois pombinhos
Papai Noel|Natal,presente,barba,trenó|desce pela chaminé mesmo em casa sem chaminé;ho ho ho;mora no Polo Norte com os duendes
Cantor|música,voz,microfone,show|vira a cadeira no The Voice;faz isso no chuveiro também;Roberto Carlos e Djavan
Noiva|casamento,vestido,véu,buquê|a amiga solteira se mata pra pegar as flores;atrasa meia hora;a estrela do altar
Dona de casa|limpar,lar,mulher,cozinhar|Florinda é uma, sempre de bobes;trabalha o dia inteiro e não tem folga;assiste o programa da manhã passando pano
Árbitro|juiz,futebol,apito,cartão|a torcida sempre elogia a mãezinha dele;amarelo, vermelho e VAR;corre noventa minutos sem encostar na bola
Mágico|truque,coelho,cartola,desaparecer|serra a assistente ao meio;abracadabra;nada nessa mão, nada nessa outra
Síndico|prédio,condomínio,reunião,morador|ninguém quer ser, mas todo mundo reclama;Tim Maia, segundo o Jorge Ben;cola aviso no elevador
Estagiário|empresa,café,trabalho,faculdade|a culpa é sempre dele;ganha pouco e faz tudo;tira xerox e aprende na marra
Avó|neto,mãe,velhinha,vovô|acha que você está magrinho;crochê e bolinho de chuva;manda bom dia com flores no zap
Dublador|voz,filme,desenho,personagem|versão brasileira, Herbert Richers;Wendel Bezerra é o Goku e o Bob Esponja;a gente ouve mas nunca vê o rosto
Camelô|rua,vender,barraca,ambulante|olha o rapa!;três por dez;tem capinha, guarda-chuva e fone paraguaio
Ninja|espada,Japão,preto,tartaruga|some numa nuvem de fumaça;Naruto quer ser o melhor;anda pelo telhado sem fazer barulho
Rei|coroa,trono,rainha,Pelé|Momo recebe a chave da cidade;peça mais importante do xadrez;o Leão Simba virou um
Zumbi|morto,cérebro,apocalipse,Walking Dead|segunda-feira de manhã antes do café;Thriller do Michael Jackson;se morder, você vira um
Gêmeos|irmãos,iguais,nascer,parecidos|Ruth e Raquel na novela;signo de quem muda de ideia;um faz a prova pelo outro
Fofoqueiro|vida,contar,segredo,vizinha|não sou de falar, mas...;Nelson Rubens aumenta mas não inventa;fica na janela com o copo na parede
Cozinheiro|comida,chef,restaurante,avental|Ratatouille queria ser um;prova da colher e bota mais sal;Jacquin grita tompero
Médico|hospital,doente,remédio,jaleco|a letra ninguém entende;respira fundo e diz trinta e três;Drauzio Varella
Sereia|mar,peixe,Ariel,cantar|metade de um, metade de outro;Iara é a versão brasileira;penteia o cabelão em cima da pedra
` },
coisas: { nome: 'Coisas de casa', cor: '#ffb020', cartas: `
Chinelo|Havaianas,pé,dedo,calçado|arma de longo alcance das mães;se ficar virado dá azar;arrebenta a tira e conserta com prego
Geladeira|cozinha,fria,comida,gelo|a gente abre só pra pensar;coleção de ímãs do lado de fora;tem pinguim em cima e pote de sorvete com feijão
Controle remoto|televisão,pilha,canal,botão|está sempre sumido entre as almofadas;quem segura manda na sala;bate nele que volta a funcionar
Guarda-chuva|chover,molhar,abrir,água|você só esquece quando precisa;vira do avesso com o vento;dança do frevo usa um pequenininho
Ventilador|calor,vento,girar,hélice|falar na frente dele faz voz de robô;fica dizendo não a noite toda;primo barato do ar-condicionado
Celular|telefone,ligar,WhatsApp,aplicativo|primeira coisa que você olha ao acordar;cai sempre com a face pra baixo;um por cento de bateria e zero carregador
Escova de dente|boca,pasta,cerdas,higiene|fica num copinho na pia;troca a cada três meses, dizem;se tem uma sua na casa dele, é namoro
Espelho|reflexo,ver,vidro,banheiro|diz a rainha má: existe alguém mais bela?;sete anos de azar;imita tudo que você faz ao contrário
Travesseiro|dormir,cama,cabeça,fronha|guerra de penas na festa do pijama;o lado gelado é o melhor;a fada troca por moeda o que deixam embaixo
Panela de pressão|feijão,cozinhar,explodir,chiar|tem gente que morre de medo dela;faz tchi tchi tchi com o pininho dançando;amolece carne dura rapidinho
Vassoura|varrer,bruxa,chão,limpar|atrás da porta manda a visita embora;Harry joga quadribol em cima de uma;parceira de dança de quem está sozinho
Sofá|sala,sentar,deitar,televisão|o cochilo do pai acontece lá;esconde moeda e pipoca nas frestas;brigou com a esposa, dorme nele
Relógio|hora,ponteiro,pulso,tempo|o cuco sai cantando;tique-taque;o do Salvador Dalí está derretendo
Chave|porta,abrir,fechadura,carro|apalpa todos os bolsos e nada;o seriado do barril tem quase esse nome;molho que não se come
Tesoura|cortar,papel,lâmina,cabelo|perde da pedra no jokenpô;sem bico pra criança do prézinho;instrumento do Edward no filme do Johnny Depp
Rede|balançar,dormir,Nordeste,deitar|pendurada entre dois coqueiros;tira o cochilo depois do almoço;social é a que vicia
Fita adesiva|colar,durex,rolo,transparente|nunca se acha a pontinha;conserta tudo temporariamente pra sempre;embrulha caixa de mudança
Óculos|ver,olho,lente,grau|procurando e estão na testa;sem eles a gente ouve pior;Clark Kent se disfarça só com isso
Mala|viagem,roupa,rodinha,aeroporto|senta em cima pra fechar;sempre volta mais cheia;pessoa chata também ganha esse nome
Balde|água,limpar,pano,alça|chutar é desistir de tudo;criança faz castelo com um na praia;embaixo da goteira
Pote de sorvete|feijão,geladeira,plástico,guardar|a maior decepção da infância brasileira;abre animado e está cheio de outra coisa;tupperware oficial da família
Filtro de barro|água,beber,argila,torneira|patrimônio da cozinha da vovó;deixa tudo fresquinho sem eletricidade;fica no cantinho com um paninho de crochê em cima
Carregador|bateria,celular,tomada,cabo|empresta e nunca mais volta;só funciona se dobrar num ângulo exato;o item mais disputado da festa
Lâmpada|luz,acender,elétrica,ideia|o gênio mora numa;Thomas Edison;quantas pessoas são necessárias pra trocar uma?
Bicicleta|pedalar,roda,andar,guidão|quem aprende nunca mais esquece;o gol mais bonito de costas;o ET voou na cestinha de uma
Micro-ondas|esquentar,comida,apitar,pipoca|a borda ferve e o meio continua gelado;gira o pratinho três minutos;não pode colocar metal dentro
Colchão|dormir,cama,mola,espuma|na infância virava trampolim;inflável na casa do amigo;vira de lado a cada seis meses
Ralador|queijo,cenoura,cozinha,dedo|leva um pedaço da sua unha junto;cheio de furinhos afiados;transforma um bloco em fiapos
Extensão|tomada,fio,elétrica,benjamim|a gambiarra começa por ela;árvore de Natal depende de três;filtro de linha é a prima chique
Desodorante|axila,suor,cheiro,aerossol|o ônibus lotado às seis pede;tem em roll-on;se vencer, todo mundo percebe
Lixeira|lixo,jogar,saco,cesto|acertar de longe vale três pontos;tem ícone na tela do computador;precisa levar pra fora na terça à noite
Pregador|roupa,varal,pendurar,prender|no nariz ajuda a aguentar fedor;criança faz jacarezinho com ele;fica numa cestinha na área de serviço
Meia|pé,sapato,par,chulé|a máquina de lavar come uma de cada vez;com chinelo é crime fashion;noite, entrada e furada
Tapete|chão,voar,Aladdin,pisar|a sujeira vai pra baixo dele;o vermelho é pras estrelas de Hollywood;na porta diz bem-vindo
Vela|acender,aniversário,fogo,bolo|quem sobra no encontro do casal segura uma;acabou a energia, cadê?;sopra e faz um pedido
Cadeira|sentar,mesa,quatro pernas,encosto|a música para e falta uma;a de balanço é da vovó;o quarto usa uma pra empilhar roupa
` },
brasil: { nome: 'Brasilzão', cor: '#17b978', cartas: `
Carnaval|samba,fevereiro,fantasia,bloco|o país só começa a funcionar depois dele;glitter até a Páscoa;quarta-feira de cinzas encerra
Jeitinho brasileiro|malandro,resolver,burlar,esperto|sempre dá pra dar um;gambiarra em forma de comportamento;fura a fila com um sorriso
Festa junina|quadrilha,fogueira,São João,caipira|olha a cobra! é mentira!;pintam sardinha na bochecha e dente preto;bandeirinha colorida e pescaria
Saci|perna,gorro,cachimbo,folclore|pula num pé só;dá nó na crina do cavalo;vive dentro de um redemoinho
Novela|Globo,capítulo,atriz,televisão|Odete Roitman, quem matou?;passa depois do Jornal Nacional;termina sempre num casamento
Pix|dinheiro,transferir,banco,chave|cai na hora;o ambulante da praia também aceita;faz um aí que depois a gente acerta
Futebol|bola,gol,time,Copa|vinte e dois correndo atrás de uma;Pelé, Marta e Zico;quarta e domingo a sala é do pai
Samba|carnaval,pandeiro,dança,música|Cartola e Adoniran;quem não gosta, bom sujeito não é;miudinho no pé
Trio elétrico|Salvador,caminhão,carnaval,axé|atrás dele só não vai quem já morreu;Dodô e Osmar inventaram;palco ambulante barulhento com corda em volta
Gambiarra|improviso,consertar,fio,jeitinho|engenharia nacional com clipe e chiclete;funciona, só não encosta;Bombril na antena da TV
Chaves|barril,Kiko,Seu Madruga,vila|foi sem querer querendo;isso isso isso;passou no SBT por mais de trinta anos
Silvio Santos|SBT,apresentador,Baú,aviãozinho|quem quer dinheiro?;ma oe!;microfone pendurado no peito
Cataratas do Iguaçu|água,Paraná,cachoeira,Argentina|leva capa de chuva mesmo com sol;Garganta do Diabo;arco-íris garantido e quati ladrão de lanche
Brasília|capital,presidente,Niemeyer,política|tem formato de avião;sem esquina e sem umidade;Juscelino mandou construir em mil dias
Fusca|carro,Volkswagen,antigo,besouro|soquinho no braço de quem vê primeiro, azul!;Herbie;motor atrás e porta-malas na frente
Forró|sanfona,Nordeste,dança,Luiz Gonzaga|dois pra lá, dois pra cá, bem agarradinho;Falamansa e Wesley Safadão;levanta poeira no salão
Capoeira|luta,berimbau,roda,ginga|parece dança mas é defesa;paranauê, paraná;aú, meia-lua e rasteira
Vira-lata caramelo|cachorro,rua,cor,raça|merecia estar na nota de duzentos;dorme na porta da padaria;o verdadeiro símbolo nacional
Jogo do bicho|aposta,animal,ilegal,banca|sonhou com cobra, já sabe;vinte e cinco grupos;senhorzinho na esquina com um bloquinho
Funk|baile,carioca,batida,Anitta|desce até o chão, chão, chão;MC com cordão grosso;tchu tcha tcha
Feriado|folga,descansar,trabalho,emendar|cai na quinta e a sexta some;Tiradentes garante um;todo mundo pega estrada junto
Turma da Mônica|gibi,Cebolinha,Mauricio de Sousa,quadrinhos|plano infalível que sempre falha;bairro do Limoeiro;um deles não toma banho e outra come melancia inteira
Fita do Bonfim|Salvador,pulso,desejo,nó|três pedidos amarrados;só vale se arrebentar sozinha;lembrancinha que o baiano vende na escadaria
Sertanejo|música,dupla,viola,sofrência|Chitãozinho e Xororó;chapéu, bota e modão;Marília Mendonça reinou nele
Pedágio|estrada,pagar,cancela,rodovia|cadê a moedinha?;tem uma tag que passa direto;aparece a cada trinta quilômetros em São Paulo
Praia de Copacabana|Rio de Janeiro,calçadão,mar,princesinha|dois milhões de pessoas no Réveillon;aquelas ondas pretas e brancas no piso;Drummond sentado num banquinho
Curupira|pés,trás,floresta,folclore|deixa a pegada ao contrário;protege os bichos do caçador;moleque de cabelo de fogo
Oxente|Nordeste,expressão,espanto,baiano|versão comprida de oxe;arretado é da mesma família;o paulista diria ué
Mutirão|ajudar,juntos,construir,comunidade|todo mundo bota a mão na massa no fim de semana;enche a laje e ganha almoço;união faz a força
Caixa de som na praia|barulho,música,areia,Bluetooth|ninguém pediu e todo mundo ouve;briga de playlists entre guarda-sóis;tem cidade que multa
Big Brother|casa,Globo,paredão,reality|espiadinha;prova do líder e anjo;Bial fazia um discurso difícil antes de eliminar
Boleto|pagar,conta,vencimento,código de barras|chega todo mês e nunca atrasa;linha digitável de quarenta e tantos números;adulto coleciona
Vuvuzela|corneta,Copa,barulho,África do Sul|parecia um enxame de abelhas em 2010;ninguém aguentava mais no segundo jogo;tubo comprido de plástico de soprar
Rolezinho|passear,shopping,sair,jovem|vamos dar um?;dar uma volta, mas das pequenininhas;depois da aula com a galera
Orelhão|telefone,ficha,rua,ligar|concha azul ou laranja na calçada;o avô do smartphone;a criançada passava trote a cobrar
Saudade|falta,sentir,longe,tradução|dizem que só existe em português;chega de..., cantou João Gilberto;aperta o peito quando alguém vai embora
` },
tela: { nome: 'Telas e telinhas', cor: '#8b6cff', cartas: `
Harry Potter|bruxo,Hogwarts,varinha,cicatriz|pega o trem na plataforma nove três quartos;óculos redondos e uma coruja branca;dormia no armário embaixo da escada
Titanic|navio,iceberg,afundar,Jack|cabia mais um naquela porta;Celine Dion na flautinha;eu sou o rei do mundo!
Homem-Aranha|teia,Peter Parker,Marvel,picada|com grandes poderes vêm grandes responsabilidades;amigão da vizinhança;fotógrafo de Nova York que balança entre os prédios
Shrek|ogro,verde,burro,Fiona|cebolas têm camadas;all star da abertura;conto de fadas ao contrário com Gato de Botas
Batman|morcego,Gotham,Robin,Coringa|bilionário com muito trauma e pouca terapia;Alfred serve o chá;santa barbaridade!
Barbie|boneca,rosa,Ken,loira|já teve mais de duzentas profissões;Margot Robbie;o pé dela só entra em salto
Frozen|gelo,Elsa,neve,princesa|livre estou, livre estou;Olaf gosta de abraços quentinhos;as irmãs mais cantadas da festinha infantil
Star Wars|espaço,Darth Vader,sabre,Jedi|eu sou seu pai;há muito tempo, numa galáxia distante;Chewbacca e R2-D2
Pokémon|Pikachu,Ash,capturar,bola|temos que pegar!;Equipe Rocket decolando de novo;todo mundo andando na rua com o celular em 2016
Netflix|série,filme,assistir,streaming|tudum!;você ainda está aí?;vinte minutos escolhendo e depois dorme
Senha|segredo,digitar,entrar,esquecer|precisa de maiúscula, número e símbolo;123456 é a mais usada;não pode ser igual às últimas três
Selfie|foto,celular,câmera,si mesmo|bico de pato e braço esticado;tinha até um pau pra isso;faz antes de postar no story
Meme|internet,engraçado,imagem,piada|Nazaré confusa fazendo contas;Chapolin sincero;explicar perde toda a graça
Wi-Fi|internet,senha,sinal,roteador|primeira pergunta na casa da visita;fica com três tracinhos;reiniciar resolve quase sempre
Emoji|carinha,WhatsApp,mensagem,amarelo|sua mãe usa o de reza e o de joinha;berinjela ganhou outro significado;chorar de rir foi palavra do ano
Podcast|ouvir,áudio,episódio,conversa|dois caras de fone batendo papo por três horas;escuta lavando a louça;o Flow e o Mano a Mano
Videogame|jogar,controle,console,PlayStation|só mais uma fase, mãe!;assoprar a fita resolvia;não dá pra pausar que é online
Google|pesquisar,internet,site,buscar|dói a cabeça e ele diz que é grave;sabe tudo e está em primeiro lugar;virou verbo
Vírus|computador,doença,antivírus,gripe|não clica nesse link!;cavalo de Troia é um;espirro na mão espalha
TikTok|dança,vídeo,curto,aplicativo|só mais um e são duas da manhã;arrasta pra cima sem parar;trend com musiquinha acelerada
Rei Leão|Simba,Mufasa,Disney,África|hakuna matata;ciclo sem fim cantado de manhãzinha;todo mundo chorou naquele estouro da manada
Bob Esponja|abacaxi,Patrick,amarelo,calça quadrada|estão prontas, crianças?;trabalha fritando hambúrguer de siri;tem um caracol que mia
Inteligência artificial|robô,ChatGPT,computador,máquina|Alexa e companhia;escreve a redação do aluno preguiçoso;Schwarzenegger de óculos escuros já tinha avisado
Caça-Fantasmas|espírito,Nova York,filme,assombração|who you gonna call?;Geleia verde comilão;quatro sujeitos de macacão com aspirador nas costas
Spoiler|final,contar,filme,série|não fala que eu ainda não vi!;a Marvel morre de medo disso;também fica atrás do carro esportivo
Karaokê|cantar,microfone,música,letra|todo mundo escolhe Evidências;nota cem pra quem grita mais;bairro da Liberdade é cheio
Oscar|prêmio,estatueta,cinema,tapete vermelho|discurso cortado pela musiquinha;Will Smith deu um tapa lá;Ainda Estou Aqui trouxe um pra casa
Jurassic Park|dinossauro,ilha,Spielberg,parque|a água tremendo no copo;um mosquito preso no âmbar começou tudo;corre que o T-Rex não enxerga parado
E-mail|mensagem,enviar,arroba,caixa de entrada|segue em anexo, mas esqueci o anexo;espero que esteja bem;poderia ter sido o assunto daquela reunião
Print|tela,foto,captura,celular|prova do crime na fofoca;eterno, enquanto o outro apaga;manda no grupo pra todo mundo analisar
Uber|carro,motorista,aplicativo,corrida|balinha e aguinha;cinco estrelas;está chegando num Onix prata há dez minutos
Grupo da família|WhatsApp,tia,bom dia,parentes|figurinha com flor às seis da manhã;corrente falsa e discussão política;silenciado por oito horas, ou pra sempre
Friends|amigos,Nova York,série,Rachel|we were on a break!;sofá laranja na abertura com fonte;Joey não divide comida
Lego|montar,peça,brinquedo,bloco|pisar descalço dói mais que parto;bonequinho amarelo com mão de gancho;vem da Dinamarca e encaixa
Mario|encanador,bigode,Luigi,cogumelo|it's-a me!;a moça está sempre em outro castelo;entra pelo cano e pula em tartaruga
Indiana Jones|chicote,chapéu,arqueólogo,Harrison Ford|corre de uma bola de pedra gigante;odeia cobras;aquilo pertence a um museu!
` },
role: { nome: 'Rolês e situações', cor: '#00b8d4', cartas: `
Ressaca|bebida,cabeça,dia seguinte,álcool|nunca mais eu faço isso, jura no domingo;água, dipirona e arrependimento;o mar também tem uma, bem brava
Primeiro encontro|namoro,jantar,nervoso,conhecer|e aí, você faz o quê da vida?;troca de roupa cinco vezes;dividir a conta é a grande questão
Mudança|caixa,casa,caminhão,móveis|descobre que tem vinte canecas;os amigos somem nesse dia;plástico bolha e fita por todo lado
Entrevista de emprego|trabalho,currículo,vaga,empresa|qual o seu maior defeito? sou perfeccionista;onde você se vê em cinco anos?;a gente te liga
Amigo secreto|presente,Natal,sorteio,papel|tirei uma pessoa que é muito especial;valor máximo cinquenta reais;ganhei meia e sorri
Trânsito|carro,parado,engarrafamento,buzina|em São Paulo é sexta às seis;o Waze pede paciência;marginal toda vermelha no mapa
Segunda-feira|domingo,semana,começar,terça|Garfield odeia;a dieta sempre inicia nela;a musiquinha do Fantástico já dá tristeza por causa dela
Vergonha alheia|sentir,outro,constrangido,pessoa|dá vontade de entrar embaixo da mesa por alguém;pedido de casamento negado no telão;tio dançando na formatura
Dieta|emagrecer,comer,peso,salada|dura até sexta à noite;adeus pão, adeus felicidade;amanhã eu volto, hoje tem pizza
Soneca|dormir,cochilo,tarde,despertador|só mais cinco minutinhos;botão mais apertado da manhã;depois do almoço, uma de vinte
Fila|esperar,banco,pessoas,senha|a do lado sempre anda mais rápido;brasileiro vê uma e já entra;o espertinho fura
Karma|volta,destino,pagar,ações|aqui se faz, aqui se colhe;o universo anota tudo num caderninho;fez maldade e pisou no Lego
Pegadinha|enganar,susto,câmera,brincadeira|yeah yeah! do João Kléber;primeiro de abril é cheio delas;ié ié, glu glu, Sérgio Mallandro
Aniversário|bolo,parabéns,festa,idade|não sei pra onde olhar enquanto cantam;com quem será?;o Facebook lembra pra você
Fazer as pazes|briga,desculpa,perdoar,amigos|mindinho com mindinho;depois da tempestade vem o abraço;deixa isso pra lá, vamos tomar um sorvete
Medo de altura|alto,cair,prédio,fobia|a perna bambeia na sacada;não olha pra baixo!;roda-gigante nem pensar
Ficar de castigo|criança,mãe,pais,punição|uma semana sem videogame;vai pensar no que você fez;Bart escreve na lousa cem vezes
Perder o ônibus|atrasado,ponto,correr,transporte|o motorista viu você acenando e acelerou;agora só daqui a quarenta minutos;sprint inútil balançando a mochila
Fingir demência|esquecer,desentendido,disfarçar,ignorar|quem, eu? nem estava sabendo;chegou a conta e olhou pro teto;estratégia pra não lavar a louça
Dor de cotovelo|ciúme,inveja,amor,ex|Lupicínio Rodrigues compôs sobre isso;não é problema de ortopedista;ouve Marília Mendonça olhando a foto dos dois
Bater o dedinho|pé,dor,quina,móvel|cinco segundos de silêncio e depois o grito;a mesa de centro é a culpada;descobre palavrões novos no escuro
Horóscopo|signo,astrologia,previsão,estrelas|hoje é dia de cuidar das finanças, diz o jornal;culpa do ascendente;Áries é briguento e Peixes chora
Reunião|trabalho,sala,Zoom,chefe|podia ter sido um e-mail;você está no mudo!;vamos alinhar e marcar outra
Autoescola|dirigir,carteira,carro,Detran|baliza é o terror;instrutor com freio só pra ele;deixou morrer na ladeira
Faxina|limpar,casa,vassoura,sujeira|acha uma foto velha e para tudo;música no talo e balde na mão;sábado de manhã acorda com cheiro de Pinho Sol
Tatuagem|tinta,agulha,pele,desenho|o nome do ex virou uma pantera;dói mais na costela;letra chinesa que ninguém sabe o que diz
Pique-esconde|brincadeira,contar,procurar,criança|lá vou eu!;um, dois, três, fulano atrás da árvore;salve todos!
Cócega|rir,barriga,pé,dedos|tortura que dá gargalhada;não funciona em si próprio;para, para, senão vou ter que ir ao banheiro!
Soluço|susto,barulho,água,prender a respiração|dizem que cola um papelzinho na testa do bebê;hic!;o bêbado do desenho tem sempre
Sonâmbulo|dormir,andar,acordar,sono|braço esticado de pijama;assaltou a geladeira e não lembra;não se deve despertar, dizem
Gol contra|futebol,próprio,errado,time|o goleiro não acredita no colega;ponto de presente pro adversário;Marcelo abriu a Copa de 2014 com um
Dança das cadeiras|música,sentar,brincadeira,parar|sempre falta um lugar;quadril na disputa e gente no chão;técnicos do Brasileirão vivem nela
Barraco|briga,confusão,gritar,casa|Casos de Família vivia disso;a vizinha pega a pipoca e vai pra janela;segura meu brinco!
Loteria|ganhar,dinheiro,números,Mega-Sena|se eu acertar, sumo do mapa;a da Virada para o país;mais fácil um raio cair em você duas vezes
Ano-Novo|branco,Réveillon,fogos,dezembro|pula sete ondinhas;dez, nove, oito, sete...;lentilha e promessa que dura uma semana
Plantão|notícia,urgente,médico,Globo|aquela musiquinha gela a espinha;quem morreu?;doze por trinta e seis
` }
};

const cartas = [];
for (const [cat, b] of Object.entries(BARALHOS))
  b.cartas = b.cartas.trim().split('\n').map(l => {
    const [w, no, dicas] = l.split('|');
    const c = { id: cartas.length, w, no: no.split(','), dicas: dicas.split(';'), cat };
    cartas.push(c);
    return c.id;
  });

const NP = globalThis.NP = globalThis.NP || {};
NP.BARALHOS = BARALHOS;
NP.CARTAS = cartas;
})();
