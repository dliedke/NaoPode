/* Baralho do Não Pode! em português; o inglês fica em cartas-en.js.
   Uma carta por linha:  Palavra | cinco palavras proibidas | três dicas (usadas só pelos robôs)
   A ordem das proibidas importa, da mais forte pra mais fraca: o jogo mostra só as primeiras, conforme a regra da sala.
   Pra criar cartas novas, é só acrescentar linhas. `node testes/cartas.test.js` confere se nenhuma dica fala palavra proibida. */
(() => {
const BARALHOS = {
comida: { nome: 'Comes e bebes', cor: '#ff7a59', cartas: `
Brigadeiro|chocolate,festa,granulado,doce,leite condensado|bolinha que some da mesa antes do parabéns;enrola na mão com manteiga;fica numa forminha de papel
Pastel|feira,fritura,massa,caldo de cana,queijo|vem estufado e queima a boca na primeira mordida;o de vento é uma decepção;retângulo dourado que pinga óleo no papel
Coxinha|frango,salgado,festa,frita,massa|tem formato de gota;lanche clássico de padaria e lanchonete;começa a comer pela ponta ou pela base
Feijoada|feijão,porco,sábado,couve,arroz|prato pesado que pede uma soneca depois;panelão preto borbulhando;leva orelha e pé na receita tradicional
Pão de queijo|Minas,polvilho,café,mineiro,forno|bolinha quentinha que estica por dentro;clássico de aeroporto e de rodoviária;impossível comer só um
Churrasco|carne,brasa,picanha,gaúcho,domingo|tem sempre um parente cuidando da grelha;a fumaça invade o vizinho;pede farofa e vinagrete
Pizza|massa,fatia,redonda,Itália,queijo|chega de moto numa caixa quadrada;tem metade de um sabor e metade de outro;os paulistanos pedem no fim de semana
Sorvete|gelado,casquinha,verão,derreter,sabor|vem em bola ou no palito;congela o cérebro se for rápido demais;flocos, creme e morango no mesmo pote
Açaí|roxo,Pará,tigela,granola,fruta|deixa o dente manchado;o povo do norte come com peixe;pós-treino de surfista
Cuscuz|milho,Nordeste,vapor,café da manhã,amarelo|flocão molhado numa panelinha especial;vai bem com ovo e manteiga;o paulista faz com sardinha e enfeita
Tapioca|goma,mandioca,Nordeste,frigideira,recheio|disquinho branco dobrado ao meio;não tem glúten;peneira um pozinho e ele gruda sozinho no calor
Farofa|farinha,mandioca,churrasco,seca,feijão|não dá pra assobiar com a boca cheia dela;leva bacon e banana na versão caprichada;gíria pra turista que leva tudo pra praia
Caipirinha|limão,cachaça,açúcar,drinque,gelo|é macerada com um socador de madeira;o gringo pede assim que chega no hotel;depois da terceira todo mundo samba
Guaraná|refrigerante,Amazônia,Antarctica,fruta,lata|parece um olhinho quando está no pé;o pó dá energia de manhã;par perfeito da pipoca na propaganda antiga
Café|preto,xícara,cafeína,acordar,coar|a visita chega e você passa um;o cheirinho invade a casa cedo;tem expresso e tem pingado
Chimarrão|erva,cuia,gaúcho,mate,quente|passa de mão em mão numa roda;não pode mexer na bomba;bebida verde e amarga do sul
Paçoca|amendoim,junina,doce,esfarela,rolha|desmancha antes de chegar na boca;suja a camisa toda de farelo;tem uma embalagem com um coração
Pipoca|milho,cinema,panela,estourar,sal|faz barulho de tiroteio na cozinha;sempre sobra piruá no fundo do balde;come vendo filme
Miojo|macarrão,três minutos,instantâneo,tempero,estudante|quebra ao meio antes de jogar na água;salva quem mora sozinho;vem com um envelopinho de pó
Strogonoff|creme de leite,frango,batata palha,arroz,cogumelo|nome russo com alma brasileira;molho rosado de almoço de família;cada um escreve de um jeito diferente
Vatapá|Bahia,dendê,camarão,acarajé,pão|creme alaranjado cheio de sabor;Dorival Caymmi cantou a receita;recheia um bolinho vendido por uma senhora de branco
Rapadura|cana,doce,dura,Nordeste,tijolo|é boa mas não é mole não;bloco marrom que quebra o dente;Lampião levava no bornal
Bolo de cenoura|cobertura,chocolate,forno,laranja,fatia|receita da avó feita no liquidificador;leva um legume que o coelho adora;a casquinha brilhante de cima é a melhor parte
Ovo de Páscoa|chocolate,coelho,abril,presente,domingo|fica pendurado no teto do supermercado;vem embrulhado num papel brilhante enorme;é oco e custa caro
Panetone|Natal,frutas cristalizadas,uva-passa,dezembro,italiano|vem numa caixa com barbantinho;a empresa dá no fim do ano;divide a família por causa do recheio
Gelatina|colorida,treme,pó,sobremesa,geladeira|comida clássica de hospital;balança sozinha na taça;mistura com água fervendo e espera endurecer
Moqueca|peixe,dendê,Bahia,capixaba,panela de barro|dois estados brigam pela receita original;ensopado que chega borbulhando;leva leite de coco e pimentão
Pamonha|milho,palha,carro,Piracicaba,cural|o alto-falante anuncia que está quentinha;vem amarrada numa trouxinha verde;venha provar, minha senhora
Vinagrete|tomate,cebola,vinagre,churrasco,picado|tudo cortadinho em cubinhos;acompanha a carne na grelha;molho frio que vai em cima do pão com linguiça
Água de coco|praia,canudo,verde,hidratar,fruta|vem num copo natural que abre com facão;o quiosque serve geladinha;boa pra curar ressaca
Torresmo|porco,frito,gordura,pele,boteco|faz crec crec na mordida;o cardiologista não recomenda;vem num pratinho com limão e cerveja
Pimenta|ardida,molho,vermelha,malagueta,tempero|nos olhos dos outros é refresco;faz sair fumaça da orelha;o mexicano bota em tudo
Quindim|coco,amarelo,ovo,doce,gema|brilha como se fosse de plástico;o corcunda do Sítio tinha um parente rinoceronte com esse nome;sobremesa redonda com um furinho no meio
Leite condensado|lata,brigadeiro,doce,Moça,pudim|todo mundo já tomou direto do furinho;base de quase toda sobremesa brasileira;cozinha na pressão e fica marrom
Azeitona|pizza,verde,caroço,azeite,preta|bolinha que se esconde na empada;metade da mesa tira e deixa no canto do prato;fica boiando no copinho do martini
Marmita|almoço,trabalho,pote,comida,levar|esquenta no micro-ondas do escritório;tampa que vaza dentro da mochila;faz sete no domingo e congela
` },
bichos: { nome: 'Bicharada', cor: '#7bc950', cartas: `
Capivara|roedor,rio,Curitiba,grande,parque|a mais tranquila da natureza, amiga de todo mundo;parece um porquinho-da-índia gigante;toma banho de lago na beira da marginal
Tucano|bico,laranja,ave,Amazônia,preto|tem um narigão colorido;estampa a nota de alguma coisa que ninguém lembra;joga a comida pra cima antes de engolir
Bicho-preguiça|devagar,árvore,lento,dormir,garras|desce uma vez por semana pra ir ao banheiro;tem cara de quem está sempre sorrindo;leva um mês pra atravessar a rua
Mico-leão-dourado|macaco,nota,vinte reais,extinção,pequeno|tem uma juba ruiva;você já teve um na carteira;mora na mata atlântica do Rio de Janeiro
Pernilongo|mosquito,picar,sangue,zumbido,noite|canta no seu ouvido às três da manhã;some quando você acende a luz;deixa uma coceirinha vermelha
Barata|inseto,chinelo,nojo,voar,esgoto|sobrevive até a bomba atômica;quando abre as asas acaba a coragem de todo mundo;Kafka escreveu sobre um homem que virou uma coisa assim
Galinha|ovo,pintinho,galo,pena,granja|a pintadinha é popstar das crianças;cisca o quintal inteiro;faz có có có
Onça-pintada|felino,manchas,Pantanal,cinquenta reais,selva|o amigo dela é um falso;gatona brava da mata;hora de beber água é perigosa
Papagaio|falar,verde,repetir,louro,pirata|mora no ombro de um marinheiro de tapa-olho;é personagem de piada suja;dá o pé quando você pede
Cachorro|latir,osso,melhor amigo,gato,rabo|abana quando você chega em casa;come o seu sapato;tem o caramelo, patrimônio nacional
Gato|miar,sete vidas,rato,felino,bigode|dorme no teclado bem na hora da reunião;derruba o copo da mesa olhando pra você;dono da casa que aceita você como funcionário
Tartaruga|casco,lenta,ninja,lebre,mar|ganhou uma corrida na fábula;quatro delas comem pizza no esgoto de Nova York;vive mais de cem anos
Elefante|tromba,grande,memória,orelha,África|incomoda muita gente;o Dumbo é um que voa;tem medo de rato no desenho animado
Girafa|pescoço,alta,manchas,África,folhas|vê o desfile sem precisar subir em nada;gastaria uma fortuna com cachecol;olha dentro do apartamento do segundo andar
Pinguim|gelo,Antártida,terno,ave,nadar|fica em cima da geladeira da vovó;anda balançando feito quem está apertado;está sempre vestido pra um casamento
Jacaré|dente,boca,Pantanal,réptil,lagoa|quem fica parado vira bolsa;o verdinho da camisa polo é parente dele;nada de costas em rio que tem piranha
Formiga|açúcar,trabalhar,cigarra,formigueiro,pequena|anda em fila na pia da cozinha;carrega cinquenta vezes o próprio peso;na fábula guardou comida pro inverno
Borboleta|lagarta,asas,casulo,voar,colorida|dá um friozinho desses na barriga quando a gente se apaixona;é um estilo difícil de natação;tatuagem clássica de tornozelo
Pato|quack,lagoa,Donald,nadar,pena|quem paga por isso leva a culpa dos outros;o do Tucupi é famoso em Belém;versão de borracha fica na banheira
Tubarão|dente,mar,barbatana,Recife,filme|baby, doo doo doo doo;a musiquinha de suspense avisa que ele vem;placa na praia de Boa Viagem
Morcego|noite,sangue,Batman,vampiro,caverna|dorme de cabeça pra baixo;enxerga pelo som;mora no telhado e come fruta
Sapo|pular,verde,príncipe,beijo,lagoa|não lava o pé porque não quer;coaxa quando vai chover;tem gente que engole um por dia no trabalho
Vaca|leite,boi,mugir,fazenda,pasto|faz muuu;é sagrada na Índia;foi pro brejo
Cavalo|montar,galope,crina,corrida,jóquei|quando é dado não se olham os dentes;tem ferradura da sorte;peça do xadrez que anda em L
Arara|azul,colorida,ave,papagaio,Pantanal|o filme do Blu passa no Rio;também é onde se penduram roupas;voa sempre em casal
Boto|cor-de-rosa,Amazônia,lenda,golfinho,rio|vira um moço de chapéu branco na festa;culpado de muita gravidez misteriosa;nada lá em Manaus
Urubu|preto,carniça,lixo,Flamengo,voar|fica rodando em círculo lá no alto;se está em cima, aí tem defunto;mascote rubro-negro
Coruja|noite,olhos,sabedoria,cabeça,Harry Potter|mãe que baba no filho é chamada assim;gira o pescoço quase inteiro;entrega cartas em Hogwarts
Lagartixa|parede,rabo,teto,réptil,mosquito|perde um pedaço e nasce de novo;mora atrás do quadro da sala;fica grudada com os pezinhos perto da lâmpada
Pombo|praça,rato,voar,milho,cidade|já foi o e-mail de antigamente;faz sujeira na estátua;o do Muttley usava capacete e levava mensagem
Polvo|tentáculo,oito,mar,tinta,cabeça|já adivinhou resultado da Copa;daria um ótimo baterista;tem três corações e muitos braços
Abelha|mel,colmeia,ferrão,flor,amarela|tem uma rainha mandando em todas;faz zum zum zum de listrinha;se ela sumir a humanidade passa fome
Porco|lama,bacon,chiqueiro,palmeiras,rosa|três irmãos construíram casinhas e veio o lobo;cofrinho clássico;tem rabinho enroladinho
Tatu|bola,buraco,casca,cavar,mascote|foi símbolo da Copa de 2014;vira uma esfera quando se assusta;é também aquilo que a criança tira do nariz
Cobra|veneno,rastejar,serpente,Butantã,sibilo|ofereceu uma maçã pra Eva;vai fumar quando o impossível acontece;sogra maldosa ganha esse apelido
Caranguejo|mangue,lado,pinça,praia,casca|dança lateral o dia inteiro;come quebrando com um martelinho em Fortaleza;é também o signo de câncer
` },
lugares: { nome: 'Lugares', cor: '#3aa7ff', cartas: `
Praia|areia,mar,sol,biquíni,onda|a gente volta com grão até no ouvido;tem vendedor de mate e de canga;barraca fincada e cadeirinha dobrável
Padaria|pão,café,balcão,forno,francês|abre antes do sol nascer;o paulista toma o chapado de manhã;fila de domingo com senha na mão
Aeroporto|avião,voar,embarque,viagem,mala|uma garrafinha de água custa uma fortuna;gente correndo atrás do portão que mudou;abraço chorado na despedida
Elevador|subir,botão,andar,prédio,porta|todo mundo olha pro número e ninguém conversa;o assunto lá dentro é o clima;o Lacerda fica em Salvador
Academia|musculação,treino,esteira,malhar,peso|paga doze meses e vai em dois;selfie na frente do espelho;segunda-feira sempre lota
Shopping|loja,comprar,praça de alimentação,vitrine,estacionamento|passeio com ar-condicionado em dia de chuva;tem escada rolante e quiosque;o Papai Noel senta lá pra tirar foto
Supermercado|carrinho,compras,caixa,mercado,prateleira|nunca vá com fome;a promoção é anunciada no alto-falante;você entra pra pegar um item e sai com vinte
Dentista|dente,cárie,boca,broca,cadeira|faz perguntas quando você não pode responder;aquele barulhinho dá arrepio;pergunta se você passa o fio todo dia
Cinema|filme,tela,pipoca,ingresso,escuro|sempre alguém deixa o celular tocar;meia-entrada com carteirinha;os trailers duram meia hora
Biblioteca|livro,silêncio,ler,emprestar,estante|shhhh;multa se devolver com atraso;lugar calminho de estudar antes da prova
Hospital|médico,doente,enfermeira,ambulância,maca|cheiro de álcool e luz branca;horário de visita controlado;Grey's Anatomy se passa num desses
Cemitério|morto,túmulo,enterro,caixão,flores|lota em dois de novembro;ninguém quer atravessar à meia-noite;lugar de descanso bem silencioso
Escola|professor,aluno,estudar,aula,recreio|tem um sinal que toca e todo mundo sai correndo;uniforme, mochila e merenda;a gente reclama e depois sente saudade
Estádio|futebol,torcida,arquibancada,Maracanã,jogo|o grito ecoa quando a rede balança;ola passando de um lado pro outro;tem gramado e refletores
Banheiro|privada,chuveiro,papel higiênico,xixi,pia|todo mundo canta lá dentro;na balada tem fila só no feminino;o melhor lugar pra mexer no celular
Rodoviária|ônibus,viagem,passagem,terminal,mala|a Tietê é gigante;banco duro e coxinha cara;gente dormindo abraçada na mochila
Fazenda|vaca,roça,animal,plantação,interior|acorda com o galo;tem porteira e fogão a lenha;reality show da Record com famosos
Circo|palhaço,lona,trapézio,picadeiro,mágico|hoje tem marmelada? tem sim senhor;chega na cidade em caravana;o Soleil é o mais chique do mundo
Lua|noite,astronauta,céu,satélite,espaço|São Jorge mora lá com o cavalo;dizem que é de queijo;quando está cheia o lobisomem aparece
Farmácia|remédio,receita,doente,comprar,dor|tem uma em cada esquina;pedem o CPF pra dar desconto;cruz verde piscando na fachada
Cristo Redentor|Rio de Janeiro,braços abertos,Corcovado,Jesus,estátua|dá pra chegar lá de trenzinho;uma das sete maravilhas modernas;o melhor abraço da cidade carioca
Paris|França,Torre Eiffel,amor,cidade luz,croissant|Emily foi morar lá na série;capital da moda;o Louvre guarda um sorriso misterioso
Boteco|cerveja,bar,petisco,garçom,mesa|cadeira de plástico na calçada;tem ovo colorido no vidro do balcão;onde se resolve todos os problemas do mundo
Salão de beleza|cabelo,unha,corte,cabeleireiro,escova|fofoca da boa com revista na mão;secador gigante na cabeça;você pede dois dedos e tiram dez
Parque de diversões|roda-gigante,montanha-russa,brinquedo,criança,ingresso|cheiro de algodão rosa e gente gritando;o trem fantasma não assusta ninguém;o Beto Carrero tem um
Cadeia|preso,polícia,grade,cela,crime|no Banco Imobiliário você passa três rodadas lá;uniforme listrado no desenho;ver o sol nascer quadrado
Deserto|areia,calor,camelo,Saara,seco|miragem de um lago com palmeiras;de dia cozinha e de noite congela;Aladdin passeia de tapete por cima
Floresta|árvore,mata,Amazônia,animais,verde|Chapeuzinho atravessou pra visitar a vovó;tem o Curupira de guarda;fácil de se perder no meio de tanto tronco
Igreja|padre,missa,rezar,Deus,domingo|noiva sempre chega atrasada lá;tem sino e vitral;banco comprido de madeira
Cozinha|fogão,comida,panela,geladeira,cozinhar|a festa sempre termina lá;MasterChef acontece num lugar assim;tem um pano pendurado no puxador
Piscina|água,nadar,cloro,mergulho,azul|bomba! e molhou todo mundo;a de bolinha é pras crianças;fazer xixi é proibido, mas...
Museu|arte,quadro,antigo,exposição,história|não encoste em nada;o do Ipiranga reabriu reformado;as estátuas ganham vida à noite no filme do Ben Stiller
Acampamento|barraca,fogueira,mato,dormir,natureza|todo filme de terror adolescente começa num;marshmallow no espeto;esqueci o repelente
Lotérica|Mega-Sena,aposta,boleto,fila,números|onde a gente compra esperança por cinco reais;paga conta de luz e sonha ficar rico;volante e canetinha amarrada
Laje|telhado,sol,churrasco,concreto,casa|marquinha de fita feita lá em cima;bom lugar pra soltar pipa;puxadinho do segundo piso
Ilha|água,deserta,náufrago,cercada,mar|levaria três coisas pra lá;Lost se passa numa;Fernando de Noronha é uma
` },
gente: { nome: 'Gente e profissões', cor: '#ff5fa2', cartas: `
Sogra|mãe,marido,esposa,genro,nora|piada mais antiga do almoço de domingo;vem no pacote quando você casa;tem uma língua com esse nome na festinha, de soprar
Palhaço|circo,nariz vermelho,engraçado,maquiagem,rir|Bozo e Patati Patatá;tem quem morra de medo;sapato número noventa e flor que espirra água
Bombeiro|fogo,mangueira,caminhão,incêndio,sirene|desce por um poste;salva gatinho em cima da árvore;posa pra calendário sem camisa
Motoboy|moto,entrega,capacete,iFood,trânsito|passa voando no corredor buzinando;o código são os quatro últimos números;tem um baú nas costas
Goleiro|gol,luva,futebol,defender,trave|veste camisa diferente dos colegas;Taffarel, vai que é sua!;fica sozinho no pênalti
Influenciador|Instagram,seguidores,publi,internet,celular|faz dancinha e vende gominha pra cabelo;oi gente, voltei!;ganha recebidos e mostra a caixa
Astronauta|espaço,Lua,foguete,Nasa,capacete|Marcos Pontes foi o nosso;bebe suco num saquinho e flutua;um pequeno passo pro homem
Padre|igreja,missa,batina,rezar,casamento|escuta segredos dentro de uma casinha de madeira;Marcelo Rossi e Fábio de Melo;pergunta se alguém tem algo contra
Pirata|navio,tesouro,papagaio,tapa-olho,mar|perna de pau e gancho;Jack Sparrow;também é o DVD do camelô
Vampiro|sangue,Drácula,dente,morcego,noite|alérgico a alho e a sol;brilha em Crepúsculo;só entra se você convidar
Professor|aula,escola,aluno,ensinar,lousa|não é a bola que manda, é ele quem dá a nota;Girafales e Raimundo;merecia ganhar muito mais
Taxista|carro,Uber,passageiro,dirigir,corrida|sabe tudo de política e puxa assunto;bandeira dois de madrugada;conhece todos os atalhos
Bebê|chorar,fralda,mamadeira,criança,nascer|acorda os pais a cada duas horas;todo mundo diz que é a cara do pai;gugu dadá
Vizinho|lado,prédio,barulho,casa,muro|liga a furadeira no sábado às oito;empresta uma xícara de açúcar;sabe a que horas você chegou ontem
Garçom|restaurante,bandeja,gorjeta,servir,mesa|você levanta o dedo e ele finge que não viu;anota tudo de cabeça e erra;escreve a conta num papelzinho
Detetive|crime,Sherlock,investigar,lupa,pista|elementar, meu caro;jogo de tabuleiro com o Coronel Mostarda;sobretudo, chapéu e cachimbo
Cupido|flecha,amor,asa,coração,arco|bebê peladinho com péssima pontaria;trabalha bastante em junho;juntou os dois pombinhos
Papai Noel|Natal,presente,barba,trenó,vermelho|desce pela chaminé mesmo em casa sem chaminé;ho ho ho;mora no Polo Norte com os duendes
Cantor|música,voz,microfone,show,palco|vira a cadeira no The Voice;faz isso no chuveiro também;Roberto Carlos e Djavan
Noiva|casamento,vestido,véu,buquê,branco|a amiga solteira se mata pra pegar as flores;atrasa meia hora;a estrela do altar
Dona de casa|limpar,lar,mulher,cozinhar,marido|Florinda é uma, sempre de bobes;trabalha o dia inteiro e não tem folga;assiste o programa da manhã passando pano
Árbitro|juiz,futebol,apito,cartão,jogo|a torcida sempre elogia a mãezinha dele;amarelo, vermelho e VAR;corre noventa minutos sem encostar na bola
Mágico|truque,coelho,cartola,desaparecer,varinha|serra a assistente ao meio;abracadabra;nada nessa mão, nada nessa outra
Síndico|prédio,condomínio,reunião,morador,multa|ninguém quer ser, mas todo mundo reclama;Tim Maia, segundo o Jorge Ben;cola aviso no elevador
Estagiário|empresa,café,trabalho,faculdade,salário|a culpa é sempre dele;ganha pouco e faz tudo;tira xerox e aprende na marra
Avó|neto,mãe,velhinha,vovô,família|acha que você está magrinho;crochê e bolinho de chuva;manda bom dia com flores no zap
Dublador|voz,filme,desenho,personagem,traduzir|versão brasileira, Herbert Richers;Wendel Bezerra é o Goku e o Bob Esponja;a gente ouve mas nunca vê o rosto
Camelô|rua,vender,barraca,ambulante,barato|olha o rapa!;três por dez;tem capinha, guarda-chuva e fone paraguaio
Ninja|espada,Japão,preto,tartaruga,estrela|some numa nuvem de fumaça;Naruto quer ser o melhor;anda pelo telhado sem fazer barulho
Rei|coroa,trono,rainha,Pelé,castelo|Momo recebe a chave da cidade;peça mais importante do xadrez;o Leão Simba virou um
Zumbi|morto,cérebro,apocalipse,Walking Dead,andar|segunda-feira de manhã antes do café;Thriller do Michael Jackson;se morder, você vira um
Gêmeos|irmãos,iguais,nascer,parecidos,dois|Ruth e Raquel na novela;signo de quem muda de ideia;um faz a prova pelo outro
Fofoqueiro|vida,contar,segredo,vizinha,língua|não sou de falar, mas...;Nelson Rubens aumenta mas não inventa;fica na janela com o copo na parede
Cozinheiro|comida,chef,restaurante,avental,panela|Ratatouille queria ser um;prova da colher e bota mais sal;Jacquin grita tompero
Médico|hospital,doente,remédio,jaleco,consulta|a letra ninguém entende;respira fundo e diz trinta e três;Drauzio Varella
Sereia|mar,peixe,Ariel,cantar,rabo|metade de um, metade de outro;Iara é a versão brasileira;penteia o cabelão em cima da pedra
` },
coisas: { nome: 'Coisas de casa', cor: '#ffb020', cartas: `
Chinelo|Havaianas,pé,dedo,calçado,borracha|arma de longo alcance das mães;se ficar virado dá azar;arrebenta a tira e conserta com prego
Geladeira|cozinha,fria,comida,gelo,porta|a gente abre só pra pensar;coleção de ímãs do lado de fora;tem pinguim em cima e pote de sorvete com feijão
Controle remoto|televisão,pilha,canal,botão,sofá|está sempre sumido entre as almofadas;quem segura manda na sala;bate nele que volta a funcionar
Guarda-chuva|chover,molhar,abrir,água,cabo|você só esquece quando precisa;vira do avesso com o vento;dança do frevo usa um pequenininho
Ventilador|calor,vento,girar,hélice,quente|falar na frente dele faz voz de robô;fica dizendo não a noite toda;primo barato do ar-condicionado
Celular|telefone,ligar,WhatsApp,aplicativo,tela|primeira coisa que você olha ao acordar;cai sempre com a face pra baixo;um por cento de bateria e zero carregador
Escova de dente|boca,pasta,cerdas,higiene,manhã|fica num copinho na pia;troca a cada três meses, dizem;se tem uma sua na casa dele, é namoro
Espelho|reflexo,ver,vidro,banheiro,quebrar|diz a rainha má: existe alguém mais bela?;sete anos de azar;imita tudo que você faz ao contrário
Travesseiro|dormir,cama,cabeça,fronha,macio|guerra de penas na festa do pijama;o lado gelado é o melhor;a fada troca por moeda o que deixam embaixo
Panela de pressão|feijão,cozinhar,explodir,chiar,tampa|tem gente que morre de medo dela;faz tchi tchi tchi com o pininho dançando;amolece carne dura rapidinho
Vassoura|varrer,bruxa,chão,limpar,pó|atrás da porta manda a visita embora;Harry joga quadribol em cima de uma;parceira de dança de quem está sozinho
Sofá|sala,sentar,deitar,televisão,almofada|o cochilo do pai acontece lá;esconde moeda e pipoca nas frestas;brigou com a esposa, dorme nele
Relógio|hora,ponteiro,pulso,tempo,despertador|o cuco sai cantando;tique-taque;o do Salvador Dalí está derretendo
Chave|porta,abrir,fechadura,carro,perder|apalpa todos os bolsos e nada;o seriado do barril tem quase esse nome;molho que não se come
Tesoura|cortar,papel,lâmina,cabelo,ponta|perde da pedra no jokenpô;sem bico pra criança do prézinho;instrumento do Edward no filme do Johnny Depp
Rede|balançar,dormir,Nordeste,deitar,gol|pendurada entre dois coqueiros;tira o cochilo depois do almoço;social é a que vicia
Fita adesiva|colar,durex,rolo,transparente,presente|nunca se acha a pontinha;conserta tudo temporariamente pra sempre;embrulha caixa de mudança
Óculos|ver,olho,lente,grau,sol|procurando e estão na testa;sem eles a gente ouve pior;Clark Kent se disfarça só com isso
Mala|viagem,roupa,rodinha,aeroporto,carregar|senta em cima pra fechar;sempre volta mais cheia;pessoa chata também ganha esse nome
Balde|água,limpar,pano,alça,plástico|chutar é desistir de tudo;criança faz castelo com um na praia;embaixo da goteira
Pote de sorvete|feijão,geladeira,plástico,guardar,tampa|a maior decepção da infância brasileira;abre animado e está cheio de outra coisa;tupperware oficial da família
Filtro de barro|água,beber,argila,torneira,cerâmica|patrimônio da cozinha da vovó;deixa tudo fresquinho sem eletricidade;fica no cantinho com um paninho de crochê em cima
Carregador|bateria,celular,tomada,cabo,fio|empresta e nunca mais volta;só funciona se dobrar num ângulo exato;o item mais disputado da festa
Lâmpada|luz,acender,elétrica,ideia,teto|o gênio mora numa;Thomas Edison;quantas pessoas são necessárias pra trocar uma?
Bicicleta|pedalar,roda,andar,guidão,capacete|quem aprende nunca mais esquece;o gol mais bonito de costas;o ET voou na cestinha de uma
Micro-ondas|esquentar,comida,apitar,pipoca,cozinha|a borda ferve e o meio continua gelado;gira o pratinho três minutos;não pode colocar metal dentro
Colchão|dormir,cama,mola,espuma,deitar|na infância virava trampolim;inflável na casa do amigo;vira de lado a cada seis meses
Ralador|queijo,cenoura,cozinha,dedo,metal|leva um pedaço da sua unha junto;cheio de furinhos afiados;transforma um bloco em fiapos
Extensão|tomada,fio,elétrica,benjamim,ligar|a gambiarra começa por ela;árvore de Natal depende de três;filtro de linha é a prima chique
Desodorante|axila,suor,cheiro,aerossol,perfume|o ônibus lotado às seis pede;tem em roll-on;se vencer, todo mundo percebe
Lixeira|lixo,jogar,saco,cesto,reciclar|acertar de longe vale três pontos;tem ícone na tela do computador;precisa levar pra fora na terça à noite
Pregador|roupa,varal,pendurar,prender,madeira|no nariz ajuda a aguentar fedor;criança faz jacarezinho com ele;fica numa cestinha na área de serviço
Meia|pé,sapato,par,chulé,algodão|a máquina de lavar come uma de cada vez;com chinelo é crime fashion;noite, entrada e furada
Tapete|chão,voar,Aladdin,pisar,limpar|a sujeira vai pra baixo dele;o vermelho é pras estrelas de Hollywood;na porta diz bem-vindo
Vela|acender,aniversário,fogo,bolo,cera|quem sobra no encontro do casal segura uma;acabou a energia, cadê?;sopra e faz um pedido
Cadeira|sentar,mesa,quatro pernas,encosto,madeira|a música para e falta uma;a de balanço é da vovó;o quarto usa uma pra empilhar roupa
` },
brasil: { nome: 'Brasilzão', cor: '#17b978', cartas: `
Carnaval|samba,fevereiro,fantasia,bloco,desfile|o país só começa a funcionar depois dele;glitter até a Páscoa;quarta-feira de cinzas encerra
Jeitinho brasileiro|malandro,resolver,burlar,esperto,povo|sempre dá pra dar um;gambiarra em forma de comportamento;fura a fila com um sorriso
Festa junina|quadrilha,fogueira,São João,caipira,quentão|olha a cobra! é mentira!;pintam sardinha na bochecha e dente preto;bandeirinha colorida e pescaria
Saci|perna,gorro,cachimbo,folclore,vermelho|pula num pé só;dá nó na crina do cavalo;vive dentro de um redemoinho
Novela|Globo,capítulo,atriz,televisão,vilã|Odete Roitman, quem matou?;passa depois do Jornal Nacional;termina sempre num casamento
Pix|dinheiro,transferir,banco,chave,celular|cai na hora;o ambulante da praia também aceita;faz um aí que depois a gente acerta
Futebol|bola,gol,time,Copa,jogador|vinte e dois correndo atrás de uma;Pelé, Marta e Zico;quarta e domingo a sala é do pai
Samba|carnaval,pandeiro,dança,música,Rio de Janeiro|Cartola e Adoniran;quem não gosta, bom sujeito não é;miudinho no pé
Trio elétrico|Salvador,caminhão,carnaval,axé,Ivete|atrás dele só não vai quem já morreu;Dodô e Osmar inventaram;palco ambulante barulhento com corda em volta
Gambiarra|improviso,consertar,fio,jeitinho,fita|engenharia nacional com clipe e chiclete;funciona, só não encosta;Bombril na antena da TV
Chaves|barril,Kiko,Seu Madruga,vila,México|foi sem querer querendo;isso isso isso;passou no SBT por mais de trinta anos
Silvio Santos|SBT,apresentador,Baú,aviãozinho,domingo|quem quer dinheiro?;ma oe!;microfone pendurado no peito
Cataratas do Iguaçu|água,Paraná,cachoeira,Argentina,queda|leva capa de chuva mesmo com sol;Garganta do Diabo;arco-íris garantido e quati ladrão de lanche
Brasília|capital,presidente,Niemeyer,política,Congresso|tem formato de avião;sem esquina e sem umidade;Juscelino mandou construir em mil dias
Fusca|carro,Volkswagen,antigo,besouro,redondo|soquinho no braço de quem vê primeiro, azul!;Herbie;motor atrás e porta-malas na frente
Forró|sanfona,Nordeste,dança,Luiz Gonzaga,triângulo|dois pra lá, dois pra cá, bem agarradinho;Falamansa e Wesley Safadão;levanta poeira no salão
Capoeira|luta,berimbau,roda,ginga,Bahia|parece dança mas é defesa;paranauê, paraná;aú, meia-lua e rasteira
Vira-lata caramelo|cachorro,rua,cor,raça,meme|merecia estar na nota de duzentos;dorme na porta da padaria;o verdadeiro símbolo nacional
Jogo do bicho|aposta,animal,ilegal,banca,sorte|sonhou com cobra, já sabe;vinte e cinco grupos;senhorzinho na esquina com um bloquinho
Funk|baile,carioca,batida,Anitta,dança|desce até o chão, chão, chão;MC com cordão grosso;tchu tcha tcha
Feriado|folga,descansar,trabalho,emendar,calendário|cai na quinta e a sexta some;Tiradentes garante um;todo mundo pega estrada junto
Turma da Mônica|gibi,Cebolinha,Mauricio de Sousa,quadrinhos,coelho|plano infalível que sempre falha;bairro do Limoeiro;um deles não toma banho e outra come melancia inteira
Fita do Bonfim|Salvador,pulso,desejo,nó,colorida|três pedidos amarrados;só vale se arrebentar sozinha;lembrancinha que o baiano vende na escadaria
Sertanejo|música,dupla,viola,sofrência,Goiás|Chitãozinho e Xororó;chapéu, bota e modão;Marília Mendonça reinou nele
Pedágio|estrada,pagar,cancela,rodovia,carro|cadê a moedinha?;tem uma tag que passa direto;aparece a cada trinta quilômetros em São Paulo
Praia de Copacabana|Rio de Janeiro,calçadão,mar,princesinha,areia|dois milhões de pessoas no Réveillon;aquelas ondas pretas e brancas no piso;Drummond sentado num banquinho
Curupira|pés,trás,floresta,folclore,ruivo|deixa a pegada ao contrário;protege os bichos do caçador;moleque de cabelo de fogo
Oxente|Nordeste,expressão,espanto,baiano,falar|versão comprida de oxe;arretado é da mesma família;o paulista diria ué
Mutirão|ajudar,juntos,construir,comunidade,grupo|todo mundo bota a mão na massa no fim de semana;enche a laje e ganha almoço;união faz a força
Caixa de som na praia|barulho,música,areia,Bluetooth,alto|ninguém pediu e todo mundo ouve;briga de playlists entre guarda-sóis;tem cidade que multa
Big Brother|casa,Globo,paredão,reality,câmera|espiadinha;prova do líder e anjo;Bial fazia um discurso difícil antes de eliminar
Boleto|pagar,conta,vencimento,código de barras,banco|chega todo mês e nunca atrasa;linha digitável de quarenta e tantos números;adulto coleciona
Vuvuzela|corneta,Copa,barulho,África do Sul,torcida|parecia um enxame de abelhas em 2010;ninguém aguentava mais no segundo jogo;tubo comprido de plástico de soprar
Rolezinho|passear,shopping,sair,jovem,amigos|vamos dar um?;dar uma volta, mas das pequenininhas;depois da aula com a galera
Orelhão|telefone,ficha,rua,ligar,cartão|concha azul ou laranja na calçada;o avô do smartphone;a criançada passava trote a cobrar
Saudade|falta,sentir,longe,tradução,palavra|dizem que só existe em português;chega de..., cantou João Gilberto;aperta o peito quando alguém vai embora
` },
tela: { nome: 'Telas e telinhas', cor: '#8b6cff', cartas: `
Harry Potter|bruxo,Hogwarts,varinha,cicatriz,Voldemort|pega o trem na plataforma nove três quartos;óculos redondos e uma coruja branca;dormia no armário embaixo da escada
Titanic|navio,iceberg,afundar,Jack,Rose|cabia mais um naquela porta;Celine Dion na flautinha;eu sou o rei do mundo!
Homem-Aranha|teia,Peter Parker,Marvel,picada,parede|com grandes poderes vêm grandes responsabilidades;amigão da vizinhança;fotógrafo de Nova York que balança entre os prédios
Shrek|ogro,verde,burro,Fiona,pântano|cebolas têm camadas;all star da abertura;conto de fadas ao contrário com Gato de Botas
Batman|morcego,Gotham,Robin,Coringa,capa|bilionário com muito trauma e pouca terapia;Alfred serve o chá;santa barbaridade!
Barbie|boneca,rosa,Ken,loira,casa|já teve mais de duzentas profissões;Margot Robbie;o pé dela só entra em salto
Frozen|gelo,Elsa,neve,princesa,Disney|livre estou, livre estou;Olaf gosta de abraços quentinhos;as irmãs mais cantadas da festinha infantil
Star Wars|espaço,Darth Vader,sabre,Jedi,força|eu sou seu pai;há muito tempo, numa galáxia distante;Chewbacca e R2-D2
Pokémon|Pikachu,Ash,capturar,bola,treinador|temos que pegar!;Equipe Rocket decolando de novo;todo mundo andando na rua com o celular em 2016
Netflix|série,filme,assistir,streaming,maratonar|tudum!;você ainda está aí?;vinte minutos escolhendo e depois dorme
Senha|segredo,digitar,entrar,esquecer,conta|precisa de maiúscula, número e símbolo;123456 é a mais usada;não pode ser igual às últimas três
Selfie|foto,celular,câmera,si mesmo,rosto|bico de pato e braço esticado;tinha até um pau pra isso;faz antes de postar no story
Meme|internet,engraçado,imagem,piada,compartilhar|Nazaré confusa fazendo contas;Chapolin sincero;explicar perde toda a graça
Wi-Fi|internet,senha,sinal,roteador,conexão|primeira pergunta na casa da visita;fica com três tracinhos;reiniciar resolve quase sempre
Emoji|carinha,WhatsApp,mensagem,amarelo,símbolo|sua mãe usa o de reza e o de joinha;berinjela ganhou outro significado;chorar de rir foi palavra do ano
Podcast|ouvir,áudio,episódio,conversa,microfone|dois caras de fone batendo papo por três horas;escuta lavando a louça;o Flow e o Mano a Mano
Videogame|jogar,controle,console,PlayStation,Mario|só mais uma fase, mãe!;assoprar a fita resolvia;não dá pra pausar que é online
Google|pesquisar,internet,site,buscar,Chrome|dói a cabeça e ele diz que é grave;sabe tudo e está em primeiro lugar;virou verbo
Vírus|computador,doença,antivírus,gripe,contaminar|não clica nesse link!;cavalo de Troia é um;espirro na mão espalha
TikTok|dança,vídeo,curto,aplicativo,chinês|só mais um e são duas da manhã;arrasta pra cima sem parar;trend com musiquinha acelerada
Rei Leão|Simba,Mufasa,Disney,África,savana|hakuna matata;ciclo sem fim cantado de manhãzinha;todo mundo chorou naquele estouro da manada
Bob Esponja|abacaxi,Patrick,amarelo,calça quadrada,mar|estão prontas, crianças?;trabalha fritando hambúrguer de siri;tem um caracol que mia
Inteligência artificial|robô,ChatGPT,computador,máquina,futuro|Alexa e companhia;escreve a redação do aluno preguiçoso;Schwarzenegger de óculos escuros já tinha avisado
Caça-Fantasmas|espírito,Nova York,filme,assombração,mochila|who you gonna call?;Geleia verde comilão;quatro sujeitos de macacão com aspirador nas costas
Spoiler|final,contar,filme,série,estragar|não fala que eu ainda não vi!;a Marvel morre de medo disso;também fica atrás do carro esportivo
Karaokê|cantar,microfone,música,letra,desafinado|todo mundo escolhe Evidências;nota cem pra quem grita mais;bairro da Liberdade é cheio
Oscar|prêmio,estatueta,cinema,tapete vermelho,Hollywood|discurso cortado pela musiquinha;Will Smith deu um tapa lá;Ainda Estou Aqui trouxe um pra casa
Jurassic Park|dinossauro,ilha,Spielberg,parque,DNA|a água tremendo no copo;um mosquito preso no âmbar começou tudo;corre que o T-Rex não enxerga parado
E-mail|mensagem,enviar,arroba,caixa de entrada,computador|segue em anexo, mas esqueci o anexo;espero que esteja bem;poderia ter sido o assunto daquela reunião
Print|tela,foto,captura,celular,conversa|prova do crime na fofoca;eterno, enquanto o outro apaga;manda no grupo pra todo mundo analisar
Uber|carro,motorista,aplicativo,corrida,viagem|balinha e aguinha;cinco estrelas;está chegando num Onix prata há dez minutos
Grupo da família|WhatsApp,tia,bom dia,parentes,mensagem|figurinha com flor às seis da manhã;corrente falsa e discussão política;silenciado por oito horas, ou pra sempre
Friends|amigos,Nova York,série,Rachel,café|we were on a break!;sofá laranja na abertura com fonte;Joey não divide comida
Lego|montar,peça,brinquedo,bloco,colorido|pisar descalço dói mais que parto;bonequinho amarelo com mão de gancho;vem da Dinamarca e encaixa
Mario|encanador,bigode,Luigi,cogumelo,princesa|it's-a me!;a moça está sempre em outro castelo;entra pelo cano e pula em tartaruga
Indiana Jones|chicote,chapéu,arqueólogo,Harrison Ford,aventura|corre de uma bola de pedra gigante;odeia cobras;aquilo pertence a um museu!
` },
role: { nome: 'Rolês e situações', cor: '#00b8d4', cartas: `
Ressaca|bebida,cabeça,dia seguinte,álcool,cerveja|nunca mais eu faço isso, jura no domingo;água, dipirona e arrependimento;o mar também tem uma, bem brava
Primeiro encontro|namoro,jantar,nervoso,conhecer,aplicativo|e aí, você faz o quê da vida?;troca de roupa cinco vezes;dividir a conta é a grande questão
Mudança|caixa,casa,caminhão,móveis,apartamento|descobre que tem vinte canecas;os amigos somem nesse dia;plástico bolha e fita por todo lado
Entrevista de emprego|trabalho,currículo,vaga,empresa,nervoso|qual o seu maior defeito? sou perfeccionista;onde você se vê em cinco anos?;a gente te liga
Amigo secreto|presente,Natal,sorteio,papel,dezembro|tirei uma pessoa que é muito especial;valor máximo cinquenta reais;ganhei meia e sorri
Trânsito|carro,parado,engarrafamento,buzina,rua|em São Paulo é sexta às seis;o Waze pede paciência;marginal toda vermelha no mapa
Segunda-feira|domingo,semana,começar,terça,trabalho|Garfield odeia;a dieta sempre inicia nela;a musiquinha do Fantástico já dá tristeza por causa dela
Vergonha alheia|sentir,outro,constrangido,pessoa,passar|dá vontade de entrar embaixo da mesa por alguém;pedido de casamento negado no telão;tio dançando na formatura
Dieta|emagrecer,comer,peso,salada,nutricionista|dura até sexta à noite;adeus pão, adeus felicidade;amanhã eu volto, hoje tem pizza
Soneca|dormir,cochilo,tarde,despertador,sono|só mais cinco minutinhos;botão mais apertado da manhã;depois do almoço, uma de vinte
Fila|esperar,banco,pessoas,senha,caixa|a do lado sempre anda mais rápido;brasileiro vê uma e já entra;o espertinho fura
Karma|volta,destino,pagar,ações,Índia|aqui se faz, aqui se colhe;o universo anota tudo num caderninho;fez maldade e pisou no Lego
Pegadinha|enganar,susto,câmera,brincadeira,rir|yeah yeah! do João Kléber;primeiro de abril é cheio delas;ié ié, glu glu, Sérgio Mallandro
Aniversário|bolo,parabéns,festa,idade,vela|não sei pra onde olhar enquanto cantam;com quem será?;o Facebook lembra pra você
Fazer as pazes|briga,desculpa,perdoar,amigos,brigar|mindinho com mindinho;depois da tempestade vem o abraço;deixa isso pra lá, vamos tomar um sorvete
Medo de altura|alto,cair,prédio,fobia,vertigem|a perna bambeia na sacada;não olha pra baixo!;roda-gigante nem pensar
Ficar de castigo|criança,mãe,pais,punição,quarto|uma semana sem videogame;vai pensar no que você fez;Bart escreve na lousa cem vezes
Perder o ônibus|atrasado,ponto,correr,transporte,esperar|o motorista viu você acenando e acelerou;agora só daqui a quarenta minutos;sprint inútil balançando a mochila
Fingir demência|esquecer,desentendido,disfarçar,ignorar,cara|quem, eu? nem estava sabendo;chegou a conta e olhou pro teto;estratégia pra não lavar a louça
Dor de cotovelo|ciúme,inveja,amor,ex,sofrer|Lupicínio Rodrigues compôs sobre isso;não é problema de ortopedista;ouve Marília Mendonça olhando a foto dos dois
Bater o dedinho|pé,dor,quina,móvel,cama|cinco segundos de silêncio e depois o grito;a mesa de centro é a culpada;descobre palavrões novos no escuro
Horóscopo|signo,astrologia,previsão,estrelas,Mercúrio|hoje é dia de cuidar das finanças, diz o jornal;culpa do ascendente;Áries é briguento e Peixes chora
Reunião|trabalho,sala,Zoom,chefe,empresa|podia ter sido um e-mail;você está no mudo!;vamos alinhar e marcar outra
Autoescola|dirigir,carteira,carro,Detran,prova|baliza é o terror;instrutor com freio só pra ele;deixou morrer na ladeira
Faxina|limpar,casa,vassoura,sujeira,produto|acha uma foto velha e para tudo;música no talo e balde na mão;sábado de manhã acorda com cheiro de Pinho Sol
Tatuagem|tinta,agulha,pele,desenho,permanente|o nome do ex virou uma pantera;dói mais na costela;letra chinesa que ninguém sabe o que diz
Pique-esconde|brincadeira,contar,procurar,criança,esconder|lá vou eu!;um, dois, três, fulano atrás da árvore;salve todos!
Cócega|rir,barriga,pé,dedos,fazer|tortura que dá gargalhada;não funciona em si próprio;para, para, senão vou ter que ir ao banheiro!
Soluço|susto,barulho,água,prender a respiração,garganta|dizem que cola um papelzinho na testa do bebê;hic!;o bêbado do desenho tem sempre
Sonâmbulo|dormir,andar,acordar,sono,noite|braço esticado de pijama;assaltou a geladeira e não lembra;não se deve despertar, dizem
Gol contra|futebol,próprio,errado,time,rede|o goleiro não acredita no colega;ponto de presente pro adversário;Marcelo abriu a Copa de 2014 com um
Dança das cadeiras|música,sentar,brincadeira,parar,festa|sempre falta um lugar;quadril na disputa e gente no chão;técnicos do Brasileirão vivem nela
Barraco|briga,confusão,gritar,casa,discussão|Casos de Família vivia disso;a vizinha pega a pipoca e vai pra janela;segura meu brinco!
Loteria|ganhar,dinheiro,números,Mega-Sena,sorte|se eu acertar, sumo do mapa;a da Virada para o país;mais fácil um raio cair em você duas vezes
Ano-Novo|branco,Réveillon,fogos,dezembro,champanhe|pula sete ondinhas;dez, nove, oito, sete...;lentilha e promessa que dura uma semana
Plantão|notícia,urgente,médico,Globo,noite|aquela musiquinha gela a espinha;quem morreu?;doze por trinta e seis
` }
};

const NP = globalThis.NP = globalThis.NP || {};
NP.BARALHOS = {}; NP.CARTAS = [];
/* junta os baralhos de uma língua aos que já existem; o id da carta é a posição dela em NP.CARTAS */
NP.poeBaralhos = (lang, novos) => {
  for (const [cat, b] of Object.entries(novos)) {
    NP.BARALHOS[cat] = b; b.lang = lang;
    b.cartas = b.cartas.trim().split('\n').map(l => {
      const [w, no, dicas] = l.split('|');
      return NP.CARTAS.push({ id: NP.CARTAS.length, w, no: no.split(','), dicas: dicas.split(';'), cat }) - 1;
    });
  }
};
/* os baralhos de cada língua andam em par: trocar a língua da sala troca o 1º pelo 1º, o 2º pelo 2º... */
NP.baralhosDe = lang => Object.keys(NP.BARALHOS).filter(k => NP.BARALHOS[k].lang === lang);
NP.poeBaralhos('pt', BARALHOS);
})();
