# Não Pode!

Jogo de palavras proibidas em dois times, em português do Brasil e em inglês (onde se chama Nope!). HTML, CSS e JavaScript puros: sem framework, sem npm e sem etapa de build. As regras pra quem joga e o papel de cada arquivo estão no `README.md`.

## Fluxo de trabalho

- Trabalhe sempre direto no `main`, sem feature branch nem pull request.
- **Ao terminar uma mudança, sempre faça commit, push e publique**, sem perguntar antes. Só com os testes passando; depois confira se a versão nova entrou no ar.
- **Push no `main` publica o jogo**: o GitHub Pages serve a raiz do `main` em https://dliedke.github.io/NaoPode/.
- Textos, comentários, nomes no código e mensagens de commit são em português.

## Comandos

- Testes: `node testes/cartas.test.js` e `node --test testes/motor.test.js testes/narrador.test.js testes/lingua.test.js testes/sala.test.js`
- Rodar: abra `NaoPode.slnx` no Visual Studio 2026 e tecle F5, ou `dotnet run`. Sobe em http://localhost:5081. `mesa.html` mostra quatro jogadores na mesma tela.

`NaoPode.csproj`, `Program.cs` e `Properties/` são só um servidor de arquivos para desenvolver (.NET 11). Nada do jogo depende deles.

## Cuidados

- Scripts clássicos, não módulos: cada arquivo pendura o que exporta em `globalThis.NP`, e a ordem das tags `<script>` no `index.html` é a ordem de dependência.
- **Tudo em duas línguas**: texto de tela passa por `tr('texto em português')` e ganha a tradução em `js/lingua.js`. Frase de narrador, fala de robô e baralho têm uma lista por língua. A língua é da sala (`cfg.lang`), e o convite a leva no link.
- `lingua`, `cartas`, `cartas-en`, `texto`, `motor`, `robos` e `narrador` não tocam no DOM, porque os testes os carregam no Node.
- `Motor.visao()` decide o que cada jogador recebe. Quem adivinha nunca pode receber a carta.
- **Robôs jogam limpo**: quando sai uma proibida e há gente fiscalizando, eles ficam quietos por `CHANCE_FLAGRA` (`js/robos.js`), sem chutar, pular nem dar outra dica, para dar tempo de apertar o botão.
- **Voz do jogo não atrapalha gente**: com o turno rolando só saem frases de `CURTAS` (`js/narrador.js`), e nada fala enquanto quem dá as dicas usa o microfone, senão a escuta ouve o próprio jogo e acusa proibida.
- **A aba pode morrer a qualquer hora**: o Chrome descarta aba parada e, no Android, apaga o `sessionStorage` quando é encerrado. O que serve pra voltar ao jogo fica no `localStorage`, e uma trava (`navigator.locks`) mostra se outra aba já ocupa aquele lugar.
- Luz não pisca mais de 3 vezes por segundo (fotossensibilidade) e respeita `prefers-reduced-motion` e a chave "Luzes do show".
- As telas montam HTML com texto que vem de outros aparelhos: use sempre `h`, e `cru()` só com conteúdo do próprio código.
- `vendor/` é de terceiros: não edite.
