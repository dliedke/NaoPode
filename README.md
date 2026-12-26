# Não Pode!

Jogo de festa em dois times, no navegador do celular ou do computador. Uma pessoa vê a carta e faz o time adivinhar a palavra **sem falar as proibidas**. O time adversário vê a mesma carta e, se ouvir uma proibida, aperta o botão vermelho, diz qual foi e acaba com o turno.

São 288 cartas em português, em 8 baralhos, mais as que a galera inventar na hora.

## Jogar

Abra o site, crie uma sala e mande o link, o código de 5 letras ou o QR code. Cada pessoa entra no próprio aparelho. Dá pra jogar no mesmo lugar, numa chamada de voz, ou só digitando (opção "Dicas digitadas" nas regras).

Quem quiser só assistir pode ir pra plateia. Funciona bem numa TV, porque a plateia não vê a carta.

## Testar sozinho

- **Treinar com robôs**: você e um robô contra dois. Eles dão dicas, chutam palpites, escorregam em palavra proibida e flagram você se escorregar. Quando um deles escorrega, os robôs ficam 6 segundos quietos pra dar tempo de você apertar o botão.
- **Mesa de teste** (`mesa.html`): quatro celulares na mesma tela, cada um um jogador de verdade na mesma sala.

## Regras

- Acertou: 1 ponto pro time que está adivinhando.
- Falou proibida (ou a própria palavra, ou parente dela): o turno acaba e o time que flagrou ganha 1 ponto. Nas regras dá pra trocar por "só perde a carta".
- O tempo congela enquanto o fiscal escolhe a palavra. Alarme falso devolve o tempo. Também dá pra apontar a carta anterior, se a pessoa já tinha passado pra próxima.
- Empate no fim: um turno extra pra cada time até desempatar.
- O dono da sala corrige o placar no menu, entre um turno e outro.

Atalhos no computador: `espaço` = acertaram ou NÃO PODE, `→` = pular, `1` a `6` = escolher a palavra dita.

## Rodar

É um site estático, sem instalação nem compilação. Serve pro GitHub Pages do jeito que está. Pra rodar na sua máquina:

```
python3 -m http.server 8000
```

e abra `http://localhost:8000`. As salas online precisam de `https` ou `localhost`, por causa da criptografia do navegador.

No Visual Studio 2026, abra `NaoPode.slnx` e tecle F5 (precisa do .NET 11; ele só serve a pasta, o jogo não usa .NET). Sobe em `http://localhost:5081`; o perfil "Mesa de teste" abre direto a `mesa.html`.

```
node testes/cartas.test.js        # confere o baralho (nenhuma dica de robô fala proibida)
node --test testes/motor.test.js  # regras do jogo e robôs
```

## Como funciona

| Arquivo | O que faz |
| --- | --- |
| `js/cartas.js` | o baralho; carta nova é uma linha nova |
| `js/texto.js` | compara palavras: plural, acento, parentes, erro de digitação |
| `js/motor.js` | as regras, sem tela nem rede |
| `js/robos.js` | os robôs |
| `js/rede.js` | mensagens entre aparelhos |
| `js/sala.js` | quem manda na sala e o que acontece quando alguém cai |
| `js/tela.js`, `js/app.js` | telas e botões |
| `js/som.js`, `js/efeitos.js`, `js/bonecos.js` | sons, confete e desenhos, tudo gerado na hora |

Não existe servidor próprio. Um dos aparelhos da sala roda as regras e manda pra cada jogador só o que ele pode ver; quem adivinha não recebe a carta. Se esse aparelho cair, outro assume em alguns segundos com o placar e o tempo preservados.

As mensagens passam por servidores MQTT públicos e gratuitos (EMQX, HiveMQ, shiftr.io e Mosquitto), todos ao mesmo tempo, então a sala continua se um deles cair. O conteúdo vai criptografado com uma chave tirada do código da sala: quem tem o código entra, quem não tem não lê. Como são serviços públicos, não há garantia de disponibilidade. Pra usar um broker seu, troque a lista `BROKERS` em `js/rede.js`.

O microfone fiscal (opcional, Chrome e Safari) usa o reconhecimento de voz do próprio navegador, que pode mandar o áudio pra nuvem do fabricante. Ele só acende a palavra na tela dos fiscais; quem decide apertar o botão é gente.

## Créditos

Fontes Lilita One, de Juan Montoreano, e [Nunito](https://github.com/googlefonts/nunito) (SIL OFL). QR code por [Kazuhiko Arase](https://github.com/kazuhikoarase/qrcode-generator) (MIT).
