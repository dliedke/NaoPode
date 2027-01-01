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
Pudim|leite condensado,calda,furinho,forma,sobremesa|treme no prato quando chega na mesa;tem um vazio no meio e brilha de caramelo;a briga é se ele é melhor liso
Acarajé|Bahia,baiana,dendê,feijão,camarão|quente ou frio? a pergunta é sobre a pimenta;bolinho aberto ao meio e recheado;sai de um tabuleiro com turbante e saia rodada ao lado
Jabuticaba|fruta,preta,tronco,pé,árvore|bolinha escura que a gente estoura na boca;só dá no Brasil, dizem;exagerou nela, o intestino parou
Abacaxi|coroa,fruta,espinho,suco,hortelã|problema difícil de resolver;o Bob Esponja mora num;tem que saber descascar
Melancia|vermelha,semente,verão,verde,fruta|pesada pra trazer da feira;quem quer aparecer pendura uma no pescoço;a Magali engole uma inteira
Banana|macaco,amarela,casca,fruta,cacho|no desenho todo mundo escorrega nela;vem em dúzia na feira;a nanica é grande, vai entender
Cachorro-quente|salsicha,pão,molho,mostarda,purê|em São Paulo leva até batata palha e milho;lanche de festinha de criança;o nome late, mas não morde
Batata frita|ketchup,hambúrguer,palito,óleo,sal|a do prato do amigo é sempre mais gostosa;esfriou, murchou, perdeu a graça;vem num saquinho vermelho com um M
Cebola|chorar,cortar,camada,cheiro,tempero|o Shrek disse que é igual a ele;deixa o hálito perigoso;tem gente que cata uma por uma do prato
Romeu e Julieta|goiabada,queijo,sobremesa,Shakespeare,casal|dois que se dão bem no mesmo prato;tragédia em Verona, delícia em Minas;uma fatia vermelha em cima de uma branca
Cerveja|gelada,bar,álcool,lata,espuma|desce redondo;loira que não fala com ninguém;a culpada pela barriga do tio
Sushi|peixe,japonês,arroz,cru,alga|no rodízio você jura que vai parar no décimo;a gente pega com dois pauzinhos;o verdinho do lado arde o nariz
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
Leão|juba,rei,selva,rugir,savana|todo ano ele morde o seu salário;dorme vinte horas e a esposa é que caça;signo de quem adora aparecer
Macaco|banana,galho,pular,árvore,zoológico|o Tarzan foi criado por um bando deles;imita tudo o que a gente faz;levanta o carro na troca de pneu
Rato|queijo,gato,esgoto,ratoeira,camundongo|o Mickey é um, mas toma banho;em Paris um deles virou chefe de cozinha;o Jerry vive fugindo do Tom
Coelho|Páscoa,orelha,cenoura,pular,toca|sai da cartola;o Sansão da Mônica;se multiplica rapidinho
Baleia|mar,grande,esguicho,peixe,oceano|Jonas passou uns dias dentro de uma;a cachorrinha de Vidas Secas;pesa como trinta elefantes e ainda canta
Avestruz|pescoço,ave,correr,ovo,enterrar|esconde a cabeça num buraco, dizem;pernuda que tem asa e não voa;omelete com um só dá pra doze pessoas
Tamanduá|formiga,língua,bandeira,comprida,focinho|o abraço dele é traiçoeiro;não tem dente nenhum;o nariz parece um aspirador de pó
Piranha|peixe,rio,dente,Amazônia,boi|em poucos minutos só sobra o esqueleto;também é um prendedor de cabelo;o caldo dela levanta até defunto
Beija-flor|asa,néctar,bico,pequeno,jardim|para no ar feito helicóptero;escola de samba de Nilópolis;o coração dele dispara mil vezes por minuto
Zebra|listra,preto e branco,cavalo,África,savana|resultado que ninguém esperava no futebol;parece que fugiu da cadeia;o Marty de Madagascar
Vaga-lume|luz,piscar,noite,brilhar,inseto|coleção de livros que todo mundo leu na escola;leva uma lanterna no bumbum;criança prende no pote de vidro
Dinossauro|extinto,meteoro,fóssil,Jurassic Park,réptil|o Barney é um, roxo e carinhoso;o mais famoso tem bracinho curto;os Flintstones tinham um de estimação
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
Hotel|quarto,hospedar,viagem,recepção,diária|todo mundo leva o sabonetinho embora;plaquinha de não perturbe na maçaneta;pãozinho do café escondido na bolsa
Banco|dinheiro,conta,caixa,gerente,praça|a porta giratória trava bem na sua vez;senha P quarenta e dois, guichê três;o reserva assiste ao jogo sentado nele
Castelo|rei,princesa,areia,torre,medieval|o Rá-Tim-Bum tinha um;a ponte desce e os cavaleiros entram;o Drácula mora num, na Transilvânia
Feira|fruta,barraca,rua,pastel,verdura|olha a laranja, freguesa!;moça bonita não paga, mas também não leva;uma vez por semana ninguém estaciona na quadra
Cartório|firma,carimbo,documento,casar,certidão|reconhece, autentica e cobra por folha;é lá que o bebê ganha nome oficial;você paga até pra respirar
Posto de gasolina|carro,combustível,abastecer,tanque,frentista|completa, por favor;quer que dê uma olhada na água e no óleo?;esquenta de madrugada na loja de conveniência
Metrô|trem,trilho,subterrâneo,estação,vagão|cuidado com o vão;às seis da tarde você entra sem precisar andar;tem linha azul, verde e vermelha
Zoológico|bicho,animal,jaula,leão,visitar|favor não alimentar ninguém, diz a placa;passeio da escola que termina na frente do macaco;quatro pinguins fugiram de um em Nova York
Delegacia|polícia,preso,crime,boletim,delegado|o escrivão digita com dois dedos;você vai lá quando levam seu celular;é pra onde o camburão volta
Teatro|palco,peça,ator,plateia,cortina|quebre a perna!;desejar boa sorte lá dá azar;três sinais e a luz apaga
Disney|Mickey,Orlando,parque,castelo,princesa|o sonho de quem faz quinze anos;o Pato Donald trabalha lá;fila de duas horas com orelhinha na cabeça
Muralha da China|longa,parede,Ásia,tijolo,astronauta|dizem que dá pra ver da Lua, mas é lenda;foi feita pra ninguém entrar;a Mulan morava por perto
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
Ladrão|roubar,polícia,preso,assalto,bandido|o olho mágico existe por causa dele;entra sem bater e sai com a televisão;grito de quem joga truco
Pedreiro|obra,tijolo,cimento,parede,construir|termina semana que vem, diz ele há seis meses;almoça de marmita e assobia o dia todo;chega às sete com rádio, colher e prumo
Porteiro|prédio,portaria,porta,interfone,condomínio|sabe de tudo e de todos, mas não viu nada;guarda sua encomenda atrás do balcão;bom dia, seu Severino!
Carteiro|carta,correio,entregar,envelope,encomenda|o cachorro da rua tem uma rixa com ele;anda o dia inteiro de bolsa amarela;o Jaiminho queria evitar a fadiga
Bruxa|vassoura,feitiço,caldeirão,verruga,maçã|a do 71 é a Dona Clotilde;oferece doce pra dois irmãos na floresta;31 de outubro é o dia dela
Fantasma|assombrar,lençol,espírito,casa,morto|o Gasparzinho é camarada;atravessa a parede e faz buuu;a Ópera tem um que mora no porão
Lobisomem|lua cheia,lobo,homem,transformar,uivar|sétimo filho, cuidado na sexta-feira;só cai com bala de prata;fica peludo uma vez por mês
Ex-namorado|terminar,antigo,relacionamento,voltar,bloquear|manda um oi sumida às duas da manhã;ficou com o seu moletom preferido;nunca ligue pra ele depois da terceira taça
Turista|viajar,foto,mala,mapa,conhecer|paga dez vezes mais caro no coco;sandália com meia e câmera no pescoço;abraça o Cristo Redentor de braços abertos
Psicólogo|terapia,divã,mente,consulta,problema|e como você se sentiu com isso?;a hora dele tem cinquenta minutos;sempre acaba perguntando da sua mãe
Advogado|juiz,processo,tribunal,lei,defender|doutor sem ser médico;protesto, excelência!;passou na prova da OAB
Caminhoneiro|estrada,carga,caminhão,frete,rodovia|frase engraçada no para-choque;onde ele almoça a comida é boa e barata;Pedro e Bino eram dois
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
Liquidificador|bater,vitamina,suco,cozinha,lâmina|esqueceu a tampa, decorou o teto;ninguém ouve a novela quando ele liga;transforma mamão com leite em café da manhã
Papel higiênico|banheiro,limpar,rolo,bunda,vaso|acabou bem na hora errada;folha dupla ou tripla?;sumiu do mercado em 2020
Despertador|acordar,manhã,tocar,relógio,despertar|mais cinco minutinhos;o som mais odiado do mundo;apanha todo dia às seis
Sabonete|banho,lavar,espuma,mão,limpo|escorrega e some no box;vira uma lasquinha que ninguém joga fora;o de hotel é miniatura
Escada|subir,degrau,descer,andar,elevador|passar embaixo dá azar;a do prédio só tem movimento quando falta luz;no shopping tem uma que se mexe sozinha
Máquina de lavar|roupa,sabão,centrifugar,suja,tanque|come um pé de meia por semana;dança pela área de serviço;uma blusa vermelha nela e tudo sai rosa
Fone de ouvido|música,escutar,orelha,som,fio|sai do bolso sempre com um nó;um dos lados para de funcionar primeiro;no ônibus avisa que você não quer papo
Fósforo|fogo,acender,caixinha,palito,riscar|a menina do conto vendia na neve;cabeça vermelha que só esquenta uma vez;tem que soprar antes de chegar no dedo
Campainha|tocar,porta,visita,botão,casa|o moleque aperta e sai correndo;ding dong!;o cachorro fica louco quando ouve
Air fryer|fritar,óleo,batata,elétrica,cozinha|a sogra ganhou uma e agora faz tudo nela;até bolo e ovo cozido o povo inventa de pôr;gaveta quente que apita
Caneta|escrever,azul,tinta,tampa,papel|quem empresta nunca vê de novo;Manoel Gomes ficou famoso por causa dela;no futebol é a bola entre as pernas
Furadeira|buraco,parede,broca,barulho,furar|o vizinho só usa no domingo às oito;acertou o cano, virou chafariz;sem ela o quadro fica no chão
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
Pelé|rei,Santos,futebol,camisa dez,gol|mais de mil na conta dele, e comemorava com um soco no ar;Edson pros íntimos;três Copas no currículo
Lampião|cangaço,Maria Bonita,sertão,Nordeste,bando|chapéu de couro enfeitado com estrela;Virgulino pra família;a volante correu atrás dele por vinte anos
Kombi|carro,Volkswagen,feira,perua,transportar|saiu de linha em 2013 e teve gente chorando;cabe a família, o som e a bagagem;a voz da pamonha fresquinha sai de dentro dela
Enem|prova,redação,vestibular,estudar,faculdade|todo ano alguém chora no portão fechado;leve caneta preta de tubo transparente;noventa questões num domingo e mais noventa no outro
Vaquinha|dinheiro,juntar,vaca,arrecadar,ajudar|cada um põe um pouco pro presente da chefe;sempre tem um que diz que acerta depois;no site, a barrinha vai enchendo até a meta
Auto da Compadecida|João Grilo,Chicó,filme,Suassuna,cangaceiro|não sei, só sei que foi assim;Fernanda Montenegro fez Nossa Senhora;o enterro da cachorra foi em latim
Berimbau|capoeira,arco,corda,cabaça,instrumento|a roda só começa com ele;uma moeda, um arame e uma vareta;o turista compra em Salvador e nunca aprende
Mula sem cabeça|folclore,fogo,padre,lenda,cavalo|galopa com labaredas no pescoço;como ela relincha é um mistério;a moça pagou caro pelo namoro errado
Pantanal|Mato Grosso,novela,onça,alagado,jacaré|a Juma virava bicho lá;metade do ano é terra, metade é água;o Velho do Rio mora por ali
CPF|documento,número,identidade,receita,cadastro|na nota?;onze dígitos que você sabe de cor;se for cancelado, na gíria, já era
Xuxa|baixinhos,rainha,loira,paquita,apresentadora|descia de uma nave toda manhã;ilariê!;beijinho, beijinho, tchau, tchau
Roberto Carlos|cantor,rei,Natal,azul,emoções|todo fim de ano tem especial dele;joga rosa pra plateia e não usa marrom;calhambeque, bi-bi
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
Os Simpsons|Homer,Bart,amarelo,Springfield,desenho|previram tudo, até presidente;d'oh!;a bebê nunca cresce e a mãe tem um cabelão azul
Toy Story|brinquedo,Woody,Buzz,boneco,Pixar|ao infinito e além!;amigo, estou aqui;o Andy foi pra faculdade e o cinema inteiro chorou
Procurando Nemo|peixe,palhaço,Dory,mar,pai|continue a nadar;P. Sherman, 42, Wallaby Way, Sydney;tem uma nadadeira menor que a outra
Tropa de Elite|BOPE,capitão Nascimento,polícia,caveira,Wagner Moura|pede pra sair!;nunca serão;o zero dois não aguentou o treinamento
La Casa de Papel|assalto,Professor,Netflix,máscara,Tóquio|cada um tem nome de cidade;macacão vermelho e cara de Salvador Dalí;bella ciao, ciao, ciao
Minecraft|bloco,jogo,construir,quadrado,cubo|o vilão verde chega de mansinho e explode;de dia você junta madeira, de noite foge de zumbi;até o sol lá tem quina
Áudio longo|WhatsApp,mensagem,minutos,ouvir,acelerar|era só escrever, mas virou podcast;você põe em velocidade dois;a tia tosse, respira e conta a vida toda
Fake news|mentira,notícia,falsa,espalhar,verdade|encaminhada com frequência;o tio manda no grupo sem conferir;limão com bicarbonato cura tudo, diz o post
Cinderela|sapatinho,cristal,meia-noite,abóbora,madrasta|os ratinhos costuraram o vestido dela;tem hora marcada pra voltar do baile;o príncipe foi de casa em casa com um calçado na mão
Pinóquio|nariz,mentira,madeira,boneco,Gepeto|o Grilo Falante vive dando conselho pra ele;queria ser menino de verdade;foi parar na barriga de uma baleia
Scooby-Doo|cachorro,Salsicha,mistério,van,fantasma|o vilão era sempre o dono do parque;faz qualquer coisa por um biscoito;e teria conseguido, se não fossem esses garotos enxeridos
Matrix|Neo,pílula,Keanu Reeves,código,realidade|a vermelha ou a azul?;desviou das balas em câmera lenta;sobretudo preto e óculos escuros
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
Casamento|noiva,casar,igreja,aliança,padrinho|fale agora ou cale-se para sempre;na alegria e na tristeza;a tia se joga no chão pra pegar o buquê
Férias|descansar,viajar,trabalho,julho,praia|a resposta automática do e-mail avisa;trinta dias que parecem três;dá uma tristeza quando acabam
Insônia|dormir,sono,noite,acordado,carneirinho|três da manhã e você pensando numa conversa de 2014;o teto vira cinema;amanhã você vai ser um zumbi
Pneu furado|carro,estepe,trocar,borracheiro,macaco|acontece sempre na chuva e de roupa boa;prego na estrada;desculpa clássica de quem chega atrasado
Black Friday|promoção,desconto,novembro,compras,loja|tudo pela metade do dobro;televisão disputada no tapa;o site cai à meia-noite
Sexta-feira 13|azar,Jason,gato preto,superstição,agosto|máscara de hóquei e facão;não passe embaixo da escada;tem gente que nem sai de casa
Primeiro dia de aula|escola,professor,volta,fevereiro,mochila|a criança chora e a mãe chora mais;caderno novo com letra caprichada;ninguém sabe onde sentar
Apagão|luz,energia,escuro,vela,elétrica|a rua inteira comemora quando passa;o sorvete derrete no freezer;a família descobre que sabe conversar
Friendzone|amigo,namorar,gostar,apaixonado,crush|te vejo como um irmão;carrega as sacolas dela e ouve falar de outro cara;zona de onde ninguém sai
Rodízio|pizza,churrascaria,comer,carne,à vontade|plaquinha verde, plaquinha vermelha;você desabotoa a calça antes da sobremesa;em São Paulo depende do final da placa
Pagar mico|vergonha,passar,macaco,ridículo,público|cantou alto bem na hora que a música parou;acenou de volta, mas não era com você;chamou a professora de mãe
Chá de bebê|grávida,fralda,presente,nascer,mãe|brincadeira com papinha e olho vendado;bandeirinha rosa ou azul e lembrancinha;as tias adivinham o tamanho da barriga
` },
natureza: { nome: 'Natureza e ciência', cor: '#3f9b4f', cartas: `
Arco-íris|cores,chuva,sol,céu,sete|pote de ouro no final;o unicórnio adora;aparece quando o tempo não sabe se chora ou se ri
Furacão|vento,tempestade,destruir,Katrina,forte|sempre ganha nome de gente;tem olho, mas não enxerga;apelido do Athletico Paranaense
Vulcão|lava,erupção,montanha,quente,Pompeia|feira de ciências com vinagre e bicarbonato;o Havaí tem vários;acordou de mau humor e cancelou os voos da Europa
Terremoto|tremer,chão,Richter,Japão,abalo|o lustre começa a balançar sozinho;se esconda embaixo da mesa;apelido de criança que bagunça a casa toda
Raio|trovão,tempestade,elétrico,cair,céu|dizem que nunca repete o mesmo lugar;o Flash levou um e saiu correndo;não fique embaixo da árvore
Neve|frio,branca,inverno,boneco,gelo|Gramado lota quando ela está na previsão;a princesa dos sete anões tem esse sobrenome;os gringos esquiam nela
Chuva|água,molhar,nuvem,pingo,tempestade|São Pedro abriu a torneira;o cabelo escovado tem pavor;faz a roupa do varal dormir na sala
Vento|soprar,ventilador,brisa,forte,pipa|despenteia e leva o guarda-sol embora;o casal do filme antigo perdeu tudo pra ele no título;bate a porta do quarto e assusta todo mundo
Sol|quente,lua,amarelo,praia,calor|quem olha direto se arrepende;no desenho de criança ele mora no canto da folha;a Terra gira em volta e ele nem liga
Estrela cadente|pedido,céu,noite,desejo,meteoro|fecha o olho e não conta pra ninguém;dura um segundo e o distraído nunca vê;pedra pegando fogo que virou coisa romântica
Eclipse|sol,lua,escurecer,sombra,cobrir|precisa de óculos especial pra olhar;um se mete na frente do outro;Bonnie Tyler cantou um que era do coração
Cachoeira|água,queda,rio,banho,pedra|trilha, repelente e lá no fim o prêmio;gelada até no verão;tem sempre um doido que pula lá de cima
Montanha|subir,alta,pico,escalar,Everest|a russa fica no parque;se Maomé não vai até ela...;vista linda, e o ouvido entope no caminho
Onda|mar,surfista,praia,quebrar,água|leva o castelinho e o chinelo;a torcida faz uma com os braços;tirar uma é zoar com alguém
Caverna|escura,morcego,pré-história,pedra,Batman|o Platão tinha um mito sobre ela;no desenho do Mestre dos Magos, vem junto com o dragão;o primeiro apartamento da humanidade
Iceberg|Titanic,gelo,navio,ponta,mar|a gente só vê dez por cento;acabou com o romance do Jack e da Rose;tipo de alface, olha só
Cacto|espinho,deserto,verde,planta,seco|ideal pra quem esquece de regar;no desenho do Papa-Léguas tem um em cada curva;abraço dele ninguém quer
Girassol|flor,amarela,sol,semente,Van Gogh|vira o rosto pra acompanhar a luz;o papagaio adora o que ele dá;parece que está sempre de bom humor
Grama|verde,jardim,cortar,campo,capim|a do vizinho é sempre mais bonita;não pise!;mil fazem um quilo
Samambaia|planta,verde,vaso,pendurar,folha|a avó tem uma na varanda desde 1982;despenca do xaxim feito cabelo;enfeite clássico de sala de tia
Cogumelo|fungo,Mario,champignon,estrogonofe,venenoso|a Alice deu uma mordida e cresceu;nasce depois da chuva no pé da árvore;os Smurfs moram num
Bambu|panda,verde,comprido,China,vara|enverga, mas não quebra;andaime no Oriente é feito disso;cerca, flauta e cortina saem dele
Primavera|flor,estação,setembro,verão,jardim|a abelha faz hora extra;Tim Maia trazia uma rosa pra te dar por causa dela;vem logo depois do frio
Inverno|frio,estação,casaco,verão,junho|o urso dorme ele todinho;no Sul tem geada, no Norte ninguém percebeu;época de sopa, cobertor e nariz escorrendo
Gravidade|Newton,maçã,cair,Terra,chão|por causa dela o pão sempre vira com a manteiga pra baixo;o astronauta flutua porque não sente;puxa todo mundo e ninguém vê
Ímã|geladeira,atrair,metal,polo,grudar|telefone da pizzaria preso na cozinha;os opostos se juntam;o Magneto nasceu com esse poder
DNA|genética,pai,teste,sangue,cromossomo|o Ratinho abria o envelope ao vivo;escada torcida que a gente herda;um fio de cabelo entrega o criminoso
Buraco negro|espaço,galáxia,estrela,engolir,Einstein|nem a luz escapa dele;Stephen Hawking estudou a vida toda;é pra lá que vão as tampas dos potes
Marte|planeta,vermelho,espaço,foguete,verde|Matt Damon plantou batata lá;o Elon Musk quer se mudar;os homenzinhos de antena viriam dali
Saturno|anel,planeta,espaço,Júpiter,galáxia|o mais chique do sistema solar;o retorno dele acontece lá pelos 29 anos;usa bambolê faz bilhões de anos
Foguete|espaço,lançar,NASA,astronauta,Lua|dez, nove, oito, sete...;não tem ré;rabo de fogo e nariz pra cima
Telescópio|estrela,céu,olhar,longe,lente|Galileu apontou um pra Júpiter;o Hubble mora lá em cima;o vizinho tem um e jura que é pra astronomia
Microscópio|pequeno,lente,laboratório,aumentar,biologia|mostra quem está morando na sua esponja;a mosca vista nele parece um monstro;o cientista encosta o olho e gira um botãozinho
Diamante|pedra,anel,joia,brilhante,caro|o melhor amigo das mulheres, cantava a Marilyn;era carvão e teve paciência;corta até vidro
Ouro|medalha,amarelo,dourado,aliança,prata|nem tudo que reluz é;Serra Pelada virou formigueiro por causa dele;tudo que o rei Midas encostava virava isso
Petróleo|gasolina,preto,óleo,Petrobras,poço|cavou o quintal, achou, ficou rico;o xeique agradece todo dia;era dinossauro, virou saco plástico
Vacina|injeção,agulha,doença,gotinha,gripe|carteirinha cheia de carimbo desde bebê;uma picadinha e depois um pirulito;o braço dói hoje pra você não sofrer amanhã
Bactéria|micróbio,doença,lavar,antibiótico,germe|caiu no chão, em cinco segundos ela já subiu;o iogurte tem das boazinhas;mora aos milhões no seu celular
Termômetro|febre,temperatura,grau,quente,medir|a mãe põe embaixo do braço e manda ficar quieto;criança esperta encosta na lâmpada pra faltar na escola;o da rua nunca acerta
Einstein|gênio,relatividade,cientista,cabelo,física|mostrou a língua na foto mais famosa;E igual a eme cê ao quadrado;dizem que foi mal na escola, mas é lenda
Oxigênio|ar,respirar,pulmão,planta,gás|as máscaras cairão automaticamente;sem ele o mergulhador sobe correndo;dois hidrogênios e um dele dão água
Areia movediça|afundar,deserto,preso,filme,praia|quanto mais se mexe, pior;todo desenho antigo tinha uma, mas ninguém nunca viu de verdade;jogue um cipó, rápido!
Neblina|estrada,névoa,farol,enxergar,branca|Londres é famosa por ela;baixou, e o avião não pousa;capricha em qualquer cena de terror
Sombra|sol,árvore,escura,luz,praia|o Peter Pan perdeu a dele;todo mundo quer com água fresca;também vai na pálpebra antes da balada
Eco|repetir,voz,montanha,grito,caverna|responde sempre a mesma coisa que você disse;sala sem móvel tem bastante;oi... oi... oi...
Gelo|frio,água,congelar,copo,derreter|no fast-food vem mais dele do que refrigerante;põe na batida do joelho;pinguim patina em cima
Reciclagem|lixo,reciclar,plástico,papel,separar|latinha no cesto amarelo, vidro no verde;uma coisa velha ganha vida nova;três setinhas correndo em círculo
Extraterrestre|alienígena,nave,ET,disco voador,planeta|Varginha jura que viu um;cabeçudo, de olho grande e pele verde;levem-me ao seu líder
` },
jogos: { nome: 'Bola, jogo e música', cor: '#e8505b', cartas: `
Basquete|cesta,bola,NBA,quicar,enterrar|Michael Jordan e LeBron;nosso Oscar não ganhou estatueta, mas era Mão Santa;cinco gigantes de regata
Vôlei|rede,bola,saque,cortada,praia|o Bernardinho grita na beira da quadra;manchete e levantamento;aquilo ali não pode cair no chão
Natação|nadar,piscina,touca,borboleta,Cesar Cielo|a criança aprende com boia de braço;Michael Phelps ganhou até cansar;crawl, costas e peito
Judô|quimono,faixa,luta,tatame,Japão|o objetivo é jogar o outro de costas;ippon!;dá medalha pro Brasil em toda Olimpíada
Boxe|luva,ringue,soco,luta,nocaute|o Rocky subiu a escadaria por causa dele;Mike Tyson arrancou um pedaço de orelha;toca o sino e cada um vai pro seu canto
Surfe|onda,prancha,mar,praia,Medina|parafina e roupa de borracha;aloha, brother!;acordar às cinco só pra ver como está a maré
Skate|rodinha,prancha,manobra,pista,rampa|Rayssa Leal, a Fadinha;o Chorão vivia em cima de um;joelho ralado e calça larga
Fórmula 1|carro,corrida,Senna,piloto,Ferrari|domingo de manhã com o Galvão e a musiquinha da vitória;quatro pneus trocados em dois segundos;champanhe estourado no pódio
Xadrez|rei,rainha,peão,tabuleiro,xeque-mate|o cavalo anda em L;uma hora de partida sem ninguém falar;estampa de camisa de festa junina
Dominó|peça,pontinho,praça,encaixar,bater|os velhinhos passam a tarde inteira nisso;derrubou um, foram todos;quem não tem, passa
Pôquer|baralho,blefe,carta,aposta,fichas|óculos escuros e cara de paisagem;royal flush;não deixe ninguém ler seu rosto
Sinuca|taco,bola,mesa,caçapa,boteco|passa giz azul na ponta;o Rui Chapéu era o mestre;o pano é verde e quem perde paga a próxima
Truco|carta,blefe,gritar,baralho,manilha|seis, ladrão!;sinal com a sobrancelha pro parceiro;levanta da cadeira e bate na testa
Uno|carta,cor,mais quatro,jogo,última|acaba com amizade de anos;esqueceu de avisar, compra duas;a Fiat fez um carro quadradinho com esse nome
Banco Imobiliário|dinheiro,comprar,tabuleiro,aluguel,casa|dura quatro horas e termina em briga;vá para a prisão sem receber nada;todo mundo quer o Morumbi
Quebra-cabeça|peça,encaixar,montar,imagem,mil|falta uma só e o cachorro comeu;todo mundo começa pela borda;o céu azul é a parte mais chata
Amarelinha|pular,chão,giz,casa,número|vai do inferno ao céu num pé só;joga a pedrinha e não pode pisar nela;o recreio riscado na calçada
Pipa|voar,linha,vento,cerol,céu|papel de seda, vareta e rabiola;enroscou no poste, já era;o menino corre olhando pra cima
Bola de gude|vidro,buraco,menino,jogar,pequena|você dá um peteleco e tenta acertar a do outro;fazia barulho no bolso da bermuda;colorida por dentro e some embaixo do sofá
Queimada|bola,acertar,time,escola,desviar|pegou no corpo, vai pro cemitério;a aula de educação física se resolvia com ela;todo mundo mirava no mais lento
Ioiô|sobe,desce,corda,dedo,brinquedo|casal que termina e volta toda semana;passear com o cachorrinho é um truque dele;o da Coca-Cola foi uma febre
Jogo da velha|xis,bolinha,três,linha,cerquinha|dois participantes e quase sempre dá empate;qualquer guardanapo serve;virou a hashtag
Palavras cruzadas|jornal,revista,letra,horizontal,vertical|passatempo de avó com a caneta atrás da orelha;afluente do Reno com três;tem nível fácil, médio e difícil
Bingo|número,cartela,sorteio,prêmio,igreja|dois patinhos na lagoa, vinte e dois!;a velhinha marca com feijão;tá por uma!
Boliche|pino,bola,strike,pista,sapato|derrubou os dez de uma vez;você troca o calçado por um feio e alugado;o Fred Flintstone ia na pontinha do pé
Pebolim|boneco,mesa,futebol,gol,girar|totó no Rio, fla-flu no Sul;não vale roletinha!;os jogadores vivem presos num ferro
Golfe|buraco,taco,grama,rico,bola|o Tiger Woods;carrinho elétrico e calça xadrez;dezoito e muita paciência
Maratona|correr,quilômetros,longa,tênis,São Silvestre|quarenta e dois e uns quebrados;a de série é no sofá;o primeiro grego a fazer isso deu o recado e morreu
Violão|corda,tocar,instrumento,acorde,música|sempre tem um que leva pro churrasco;Legião Urbana em volta da fogueira;tem curva no corpo e buraco na barriga
Bateria|baquete,tambor,bumbo,prato,barulho|o vizinho chora quando o adolescente ganha uma;a do celular acaba no pior momento;nota dez na Sapucaí
Piano|tecla,cauda,Mozart,tocar,instrumento|preto e branco, com oitenta e oito;no desenho animado despenca em cima de alguém;carregar um até o terceiro andar é castigo
Sanfona|forró,Luiz Gonzaga,fole,acordeão,tocar|abre e fecha no peito do músico;Dominguinhos abraçava a dele;o ônibus comprido tem uma no meio
Microfone|cantor,voz,falar,som,palco|um, dois, testando;o Silvio Santos usava no peito;o colega esquece ligado na reunião e todos ouvem o cachorro
Rock|guitarra,banda,música,roqueiro,pesado|13 de julho é o dia dele;a Rita Lee era a rainha;cabelão, jaqueta de couro e chifrinho com a mão
Rap|rima,hip-hop,música,periferia,Racionais|Emicida e Mano Brown;batalha sem soco, só verso;ritmo e poesia, na sigla em inglês
Ópera|cantar,teatro,soprano,italiano,aguda|a taça racha com a nota;tem um fantasma que mora no porão;o Pavarotti lotava estádio com isso
Michael Jackson|pop,Thriller,moonwalk,luva,cantor|ia pra trás melhor que a gente pra frente;gravou clipe com o Olodum;Billie Jean não era namorada dele
Beatles|Liverpool,John Lennon,banda,Paul,inglês|quatro cabeludos atravessando a faixa de pedestre;ei, Jude;submarino amarelo
Raul Seixas|maluco beleza,cantor,metamorfose,rock,baiano|em todo show alguém grita pedindo uma dele;eu nasci há dez mil anos atrás;cavanhaque, óculos escuros e Sociedade Alternativa
Parabéns pra você|aniversário,cantar,bolo,vela,festa|quem recebe não sabe onde pôr a mão;é pique, é pique, é pique;com quem será? vem logo depois
Hino nacional|Brasil,cantar,bandeira,Ipiranga,jogo|ninguém sabe a segunda parte inteira;mão no peito antes da partida;tem brado, lábaro e impávido colosso
DJ|festa,música,disco,tocar,balada|fone numa orelha só e mão pra cima;o Alok é um;aperta um botão e a pista inteira pula
Balé|dança,ponta,sapatilha,bailarina,tutu|O Lago dos Cisnes;coque puxado e dor no pé;o do Bolshoi é o mais famoso do mundo
Pênalti|gol,goleiro,área,chute,falta|o Baggio isolou em 94;marca da cal e o estádio em silêncio;paradinha, e cada um pro seu canto
Impedimento|futebol,impedido,bandeirinha,atacante,gol|explicado na mesa do bar com saleiro e paliteiro;o VAR traça risquinho azul e vermelho;anulado por um dedão do pé
Cartão vermelho|expulso,juiz,futebol,falta,amarelo|vai mais cedo pro chuveiro;o time fica com dez;sai do bolso de trás e a torcida xinga
Paraquedas|pular,avião,cair,salto,céu|o instrutor vai grudado nas suas costas;se não abrir, reclame na loja;chegar de... é aparecer sem ser chamado
Cabo de guerra|corda,puxar,força,time,lama|os dois lados fazem careta e vão pra trás;em Round 6 quem perdia despencava;soltou, todo mundo sentou no chão
` },
acoes: { nome: 'Coisas que a gente faz', cor: '#ff8c42', cartas: `
Espirro|nariz,saúde,gripe,alergia,pimenta|atchim!;no cotovelo é mais educado;olhar pra luz ajuda a sair
Bocejo|sono,boca,abrir,cansado,dormir|pega de um pro outro;o professor vê e fica ofendido;até de ler isso dá vontade
Ronco|dormir,barulho,noite,nariz,marido|parece uma serra elétrica no quarto;cutucou, virou de lado, parou;o do motor avisa que é carro potente
Cochichar|baixinho,falar,ouvido,segredo,sussurrar|o rabo espicha de quem faz isso;a turma do fundão durante a aula;mão na frente da boca e olho em volta
Assobio|boca,som,chamar,música,passarinho|os sete anões trabalhavam assim;com farofa é impossível;faz bico e tenta, mas só sai ar
Abraço|braço,apertar,carinho,corpo,amigo|o de urso quase quebra a costela;termina e-mail educado;oferecido de graça com um cartaz na avenida Paulista
Piscadinha|olho,piscar,paquera,fechar,pálpebra|charme de galã de novela;emoji de segunda intenção;avisa o parceiro que é brincadeira sem dizer nada
Choro|lágrima,triste,olho,bebê,cebola|no fim do filme do cachorrinho ninguém escapa;também é o gênero do Pixinguinha;gole extra que o garçom bota no copo
Mentira|verdade,enganar,falso,Pinóquio,nariz|tem perna curta;primeiro de abril;já tô chegando, diz quem ainda nem saiu de casa
Paquera|olhar,gostar,namorar,flerte,balada|você vem sempre aqui?;curtiu três fotos antigas de uma vez;mexe no cabelo e ri de tudo
Pechinchar|desconto,preço,barato,comprar,feira|faz por vinte?;fingir que vai embora é a melhor técnica;levo dois se ficar por trinta
Tropeço|pé,cair,pedra,calçada,andar|dá uma corridinha pra disfarçar;olha pra trás e culpa o piso;todo mundo viu, mas você finge que não
Escorregão|molhado,cair,casca de banana,chão,piso|videocassetada clássica;sabão no azulejo;braços girando feito moinho
Baliza|carro,estacionar,vaga,ré,autoescola|três tentativas e o flanelinha dando palpite;reprova mais gente que a prova teórica;vem, vem, vem... bateu
Buzina|carro,trânsito,barulho,bibi,volante|o sinal abriu faz meio segundo e o de trás já usa;o Chacrinha apertava quando o calouro era ruim;no título do time a cidade inteira mete a mão
Pescaria|peixe,pescar,vara,anzol,isca|silêncio, cerveja e muita história aumentada;era deste tamanho, juro!;na festa junina tem uma na caixa de serragem
Mergulho|água,mar,nadar,fundo,tubo|cilindro nas costas e pé de pato;tampa o nariz e vai;o Jacques Cousteau fez disso uma profissão
Lavar a louça|pia,prato,detergente,esponja,sujo|quem cozinhou não faz;sempre aparece mais um copo no final;briga de irmão depois do almoço
Passar roupa|ferro,quente,tábua,amassada,camisa|todo mundo odeia, mas tem tia que relaxa;borrifa água e sai vapor;lençol com elástico é o chefão
Arrumar a cama|lençol,quarto,travesseiro,manhã,dormir|pra quê, se de noite bagunça tudo de novo?;a mãe pergunta antes de você sair;pro sargento, uma moeda tem que quicar em cima
Banho|chuveiro,sabonete,água,lavar,toalha|o de gato é com um paninho;show particular de quem canta mal;criança foge pra entrar e depois não quer sair
Roer unha|dedo,nervoso,ansiedade,dente,hábito|pênalti no último minuto dá nisso;esmalte de gosto ruim tenta impedir;economiza a manicure
Estalar os dedos|mão,barulho,junta,articulação,osso|vai engrossar, diz a avó;o Thanos fez isso e sumiu com metade do mundo;todo hacker de filme faz antes de digitar
Careta|cara,feia,língua,rosto,criança|se bater um vento, fica assim pra sempre;limão puro provoca na hora;na foto da turma sempre tem um fazendo
Piada|rir,engraçada,contar,papagaio,humor|um brasileiro, um português e um argentino entram num avião;a do tio é sempre a do pavê;se precisar explicar, perdeu
Carona|carro,dedão,estrada,pedir,levar|me deixa ali na esquina que tá bom;rachando a gasolina fica justo;a mãe manda nunca aceitar de estranho
Corte de cabelo|tesoura,salão,barbeiro,máquina,franja|era pra tirar só as pontinhas;gostou? e você mente que sim no espelho;depois do término muita gente muda o seu
Pular corda|bater,brincadeira,academia,girar,recreio|senhoras e senhores, ponham a mão no chão;boxeador faz pra aquecer;duas seguram nas pontas e a outra entra no meio
Bananeira|banana,cabeça pra baixo,mão,perna,plantar|as moedas despencam do bolso;quem faz na praia enche o cabelo de areia;encosta os pés na parede pra não tombar
Cambalhota|rolar,girar,corpo,chão,ginástica|o mundo vira de ponta-cabeça num segundo;criança faz na grama, ladeira abaixo;o Diego Hypolito fazia várias no ar
Palmas|mão,aplaudir,bater,show,parabéns|capital do Tocantins;quando o avião pousa tem quem faça;no fim da peça vêm de pé
Brinde|taça,copo,champanhe,saúde,festa|tim-tim!;olha no olho, senão dá azar;também é a caneta grátis da empresa
Falar sozinho|ninguém,louco,conversar,voz,pessoa|chegou gente, você finge que está no telefone;o melhor papo do dia, sem interrupção;todo mundo faz quando procura a chave
Chutar o balde|desistir,pé,raiva,largar,cansado|pediu demissão e foi vender coco na praia;a dieta acabou na quarta-feira;não tô nem aí pra mais nada
Engolir sapo|calar,desaforo,aguentar,boca,quieto|o chefe errou e você pediu desculpa;sorriso amarelo e fogo por dentro;o atendente faz isso o dia inteiro com o cliente
Viajar na maionese|ideia,imaginar,besteira,distraído,confuso|começou falando da conta e terminou nos ETs;delírio com gosto de salada de batata;volta pra Terra, meu filho!
Enfiar o pé na jaca|exagerar,beber,fruta,festa,comer|open bar na sexta, arrependimento no sábado;era só uma, foram quinze;o sapato nunca mais foi o mesmo
Procrastinar|depois,adiar,deixar,prazo,preguiça|amanhã eu começo, sem falta;de repente arrumar a gaveta virou urgente;o trabalho é pra hoje e você está vendo vídeo de gato
Desculpa|perdão,errar,arrepender,pedir,flor|foi mal, não faço mais;o orgulho atrapalha, mas é o certo;esfarrapada é a de quem chega atrasado
Beijo|boca,namorado,selinho,lábio,bochecha|acordou a Bela Adormecida;transformou um sapo em príncipe;no Rio são dois, em São Paulo é um
Votar|urna,eleição,voto,candidato,título|aperta o verde e confirma;um domingo de outubro na escola do bairro;o santinho fica todo jogado na rua
Colar na prova|copiar,professor,colega,escola,papelzinho|as respostas escritas no braço, debaixo da manga;olho comprido pra carteira do lado;zero pros dois!
Matar aula|escola,faltar,fugir,professor,estudar|foi pro shopping de uniforme;pulou o muro e deu de cara com a diretora;o filme Curtindo a Vida Adoidado é sobre isso
Dormir de conchinha|abraçado,casal,cama,costas,namorado|no começo é lindo, depois o braço formiga;um fica dentro e o outro fica fora;no verão ninguém aguenta
Amarrar o cadarço|tênis,laço,sapato,nó,pé|orelhinha de coelho, passa por baixo e puxa;criança vibra quando consegue pela primeira vez;o velcro aposentou isso
Encher balão|ar,festa,soprar,bexiga,boca|a bochecha dói e dá tontura;o pai faz cinquenta antes do aniversário;estourou na cara!
Segurar vela|casal,sobrar,amigo,terceiro,sozinho|cinema em três, e dois deles só se beijam;você é quem tira a foto dos pombinhos;mesa romântica com uma cadeira a mais
Quebrar o gelo|conversa,assunto,iniciar,timidez,frio|e esse tempo, hein?;dinâmica de grupo no primeiro dia de empresa;uma piadinha e todo mundo relaxa
` },
corpo: { nome: 'Corpo e coração', cor: '#c77dff', cartas: `
Umbigo|barriga,buraco,cordão,bebê,piercing|junta uma sujeirinha misteriosa;tem gente que acha que o mundo gira em volta do seu;pra dentro ou pra fora?
Joelho|perna,dobrar,ralar,ajoelhar,osso|o de jogador de futebol vive em cirurgia;depois dos quarenta ele avisa quando vai chover;criança tem sempre uma casquinha nele
Nariz|cheirar,respirar,rosto,meleca,palhaço|o Voldemort não tem;o dedo não devia entrar lá;o do Pinóquio entrega tudo
Orelha|ouvir,brinco,escutar,som,Dumbo|Van Gogh cortou uma;fica vermelha quando falam de você;livro também tem, com a vida do autor
Bigode|barba,pelo,boca,homem,português|o Mario tem, o Luigi também;o leite deixa um branco em você;antigamente um fio dele valia como contrato
Careca|cabelo,cabeça,lisa,peruca,brilhar|é dele que elas gostam mais, diz a marchinha;economiza xampu;o pneu velho fica assim
Sobrancelha|olho,pelo,pinça,testa,rosto|a Frida Kahlo emendou as duas;levanta uma e você já parece desconfiado;de henna fica marcada a semana toda
Barriga|umbigo,comida,gorda,tanquinho,grávida|ronca antes do almoço;a de chope é um investimento de anos;encolhe na hora da foto na praia
Coração|amor,bater,sangue,peito,vermelho|o Homem de Lata queria um;emoji que sua mãe põe em tudo;no churrasco vêm cinco no espeto
Cérebro|cabeça,pensar,inteligente,neurônio,mente|o parceiro do Pink, que quer conquistar o mundo;prato preferido do zumbi;você usa só dez por cento, diz a lenda
Esqueleto|osso,corpo,caveira,Halloween,morto|o inimigo do He-Man;todo mundo esconde um no armário;fica de pé no canto do laboratório da escola
Sangue|vermelho,veia,vampiro,corte,doar|O negativo serve pra todo mundo;tem gente que desmaia só de ver;o da nobreza é azul, dizem
Lágrima|chorar,olho,triste,gota,salgada|a de crocodilo é de mentirinha;borra o rímel;escorre no fim do Titanic
Suor|suar,calor,axila,academia,camisa|desce pela testa e arde na vista;o desodorante luta contra isso;noventa por cento do sucesso, o resto é inspiração
Chulé|pé,tênis,cheiro,meia,fedor|tirou o sapato, esvaziou a sala;talco ajuda;no ônibus de viagem alguém sempre solta
Bafo|boca,hálito,cheiro,dente,cebola|o de onça é de manhã cedo;aceita uma balinha? não é oferta, é pedido;jogo de virar figurinha com um tapa
Espinha|adolescente,rosto,pus,espremer,cravo|aparece bem na véspera da festa;o peixe tem outra que engasga;some a da testa, nasce a do queixo
Unha|dedo,esmalte,manicure,cortar,roer|a do gato rasga o sofá;encravada dói que é uma beleza;forma com a carne uma dupla inseparável
Língua|boca,lamber,gosto,falar,idioma|a de sogra desenrola e apita na festa;queimou no café, não sente mais nada;a do pê é um código secreto
Dente de leite|cair,criança,fada,janelinha,boca|joga no telhado e faz um pedido;amarra um barbante na maçaneta...;vale uma moeda embaixo do travesseiro
Pulmão|respirar,ar,cigarro,peito,tosse|são dois e trabalham sem parar;enche na hora de gritar gol;a Amazônia é o do mundo, dizem
Bunda|sentar,traseiro,calça,glúteo,nádega|a tanajura é famosa pela dela;injeção que dói no orgulho;agachamento é por causa dela
Pescoço|cabeça,colar,girafa,gravata,torcicolo|o vampiro mira direto nele;a curiosa estica pra ver a briga;dormiu torto, amanheceu duro
Ruga|velho,pele,idade,rosto,botox|o creme caro promete sumir com ela;pé de galinha ao lado do olho;a uva-passa tem várias
Covinha|bochecha,sorriso,rosto,furo,queixo|charme que uns têm e outros não;aparece quando a pessoa acha graça;a avó aperta bem ali
Canhoto|esquerda,mão,direita,escrever,destro|a carteira da escola nunca serviu pra ele;borra o caderno inteiro;Messi e Maradona, com o pé
Arrepio|pelo,frio,medo,pele,galinha|unha no quadro-negro;o hino cantado no estádio lotado dá;sobe pela espinha em filme de suspense
Febre|termômetro,quente,temperatura,gripe,doente|trinta e nove e meio, corre pro hospital;pano molhado na testa;moda que pega todo mundo por um mês
Gripe|nariz,tosse,febre,vírus,espirro|chazinho da vó e cama;lenço de papel pela casa toda;desculpa oficial de segunda-feira
Dor de cabeça|enxaqueca,remédio,testa,barulho,ressaca|hoje não, querido;boleto vencido dá;apaga a luz e fala baixo
Alergia|espirro,pó,coceira,camarão,gato|a primavera é um filme de terror;um amendoim e vai parar no pronto-socorro;o nariz vira torneira na faxina
Medo|susto,escuro,terror,coragem,fantasma|frio na barriga e perna bamba;quem tem não vai na montanha-russa;o de barata é o mais democrático
Ciúme|namorado,traição,possessivo,olhar,casal|quem é essa que curtiu sua foto?;Bentinho sofreu disso por causa da Capitu;o cachorro tem quando você faz carinho em outro
Raiva|bravo,nervoso,cachorro,ódio,gritar|respira e conta até dez;o Hulk fica verde;internet caindo no meio da reunião dá
Inveja|querer,outro,olho gordo,pecado,ciúme|a grama do vizinho causa;sal grosso e arruda na porta;a branca dizem que não faz mal
Preguiça|dormir,sofá,pecado,cansaço,trabalhar|o controle está a um metro e você pede pra alguém pegar;era o bordão do Macunaíma;domingo às duas da tarde
Paciência|esperar,calma,perder,tranquilo,jogo|Jó tinha de sobra;quem tem filho pequeno reza por mais;no computador do escritório era com baralho
Coragem|medo,valente,herói,enfrentar,corajoso|o leão do Mágico de Oz foi buscar;o cão covarde tem esse nome;mandar mensagem primeiro exige
Timidez|tímido,vergonha,calado,vermelho,introvertido|se esconde atrás da perna da mãe;ensaia dez vezes antes de ligar pra pizzaria;na festa faz amizade com o cachorro
Paixão|amor,apaixonado,coração,namorado,gostar|borboletas no estômago;você ri olhando pro celular;a de Cristo é encenada toda Sexta-feira Santa
Sorte|azar,trevo,loteria,ganhar,acaso|pé de coelho, menos pro coelho;dedos cruzados;o biscoito chinês traz uma frase dela
Esperança|última,morrer,verde,fé,acreditar|inseto parecido com gafanhoto;o brasileiro renova todo janeiro;o torcedor do time rebaixado ainda tem
Tédio|nada,chato,monótono,domingo,sono|você abre a geladeira sem fome só pra ver;contar azulejo no consultório;o celular descarregou e a fila não anda
Curiosidade|curioso,gato,perguntar,descobrir,espiar|Pandora abriu a caixa por causa dela;o que tem aí dentro, hein?;faz o vizinho abrir uma frestinha da cortina
Teimosia|teimoso,mula,insistir,cabeça-dura,birra|empaca e ninguém tira do lugar;já disse que o caminho é esse!;pai perdido que se recusa a ligar o GPS
Pesadelo|sonho,dormir,monstro,acordar,medo|o Freddy Krueger mora num;você está pelado na escola e tem prova;levanta suando e acende a luz
Amizade|amigo,colega,parceiro,irmão,confiança|a colorida tem benefícios;pulseirinha trançada no recreio;emprestar dinheiro acaba com ela
Fome|comer,barriga,comida,almoço,estômago|deixa a pessoa brava sem motivo;é o melhor tempero;nunca vá ao mercado com ela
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
