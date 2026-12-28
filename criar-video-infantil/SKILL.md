---
name: criar-video-infantil
description: "Cria vídeo com personagens animados ou retrospectiva com fotos da turma. Use em 'bonequinhos animados', 'minifilme das crianças', 'mensagem do Papai Noel', 'retrospectiva da creche'."
---

# Vídeo animado infantil

"Animado" aqui é personagem desenhado que se mexe e encena a história. Imagem pronta com texto por cima não é animação.

Se a pessoa mandou fotos reais da turma e quer lembrar o ano, o pedido é outro: vá para [Retrospectiva com fotos](#retrospectiva-com-fotos).

Para vídeo só com a letra da música, use `criar-letra-no-telao`.

## Perguntar antes de começar

**Só comece com:**
1. O roteiro, PDF ou mensagem. Se ele disser "o print" e não houver anexo, peça o arquivo.
2. Quem fala: narração gerada, gravação que ele vai pôr depois ou sem voz.
3. Onde vai passar: telão (1920×1080) ou celular (1080×1920).

**Pergunte na mesma mensagem, com uma sugestão em cada:**
- De que cena até que cena, e quanto tempo no total.
- Quantas crianças, quantas meninas e quantos meninos. Repita a conta para ele confirmar.
- Nome de quem recebe e como se pronuncia.
- Vai ter QR code? Então, onde o vídeo fica hospedado? Decida antes, porque o código impresso não muda.

## Referências, ferramentas e resposta

- **Referências:** de um desenho de que a pessoa goste, aproveite clima, cores e ritmo, e crie personagens próprios. Não copie personagem conhecido. De foto da criança, com autorização, use só os traços que a família quer ver, como óculos ou cachos.
- **Ferramentas:** Drive para receber fotos em original; `criar-narracao` para as vozes; o gravador com `--quadros` para mostrar a cena parada.
- **Resposta na primeira parada:** a lista de cenas em tabela, com a duração total, e as dúvidas numeradas com sugestão.

## Etapas, com uma aprovação em cada

1. **A história em três frases.** Como começa, o que muda, como termina. Escolha um objeto que aparece no começo e volta no fim com outro sentido: é ele que emociona. Se as três frases não prendem, a animação não salva.
2. **Lista de cenas.** Se não houver roteiro, ofereça um de `roteiros.md`, que também tem movimento, divisão do tempo e pedido de autorização. Se houver, tire do roteiro o que acontece em cada uma: quem aparece, o que faz, o que se ouve. Siga o PDF à risca e pergunte antes de cortar ou inventar.
3. **Estilo.** De três a quatro imagens paradas, com os personagens e cenários definitivos. Uma delas é a do **momento mais difícil** de desenhar: abraço, multidão, chuva. Se ela funcionar, o resto funciona.
4. **Movimento.** Um teste de 10 s da cena mais importante.
5. **Uma cena completa.** Só então as outras, uma por vez.

Quando ele pedir "um para eu ver", entregue um. Fazer todos gasta tempo e tokens num estilo que pode mudar.

## Produzir

- Personagens e cenários próprios, em vetor, numa biblioteca reaproveitada em todas as cenas. Nada de foto ou pintura da internet sem pedido.
- Parta de `exemplo/cena.html` e `exemplo/personagens.js`. A cena define `window.cena` (tamanho e duração) e `window.quadro(t)`, que desenha qualquer instante.
- Confira com `node scripts/gravar-cena.js --quadros 1,4,8 cena.html quadros.jpg`. Depois grave com `node scripts/gravar-cena.js cena.html video.mp4 [audio]`. O caminho é a partir da pasta desta skill, `${CLAUDE_SKILL_DIR}`.
- **A voz manda e a imagem segue.** Com narração, gere a voz primeiro e encaixe as ações no segundo em que cada palavra é dita.
- Nenhum segundo fica congelado: alguém respira, pisca ou o vento mexe em algo.
- Cenário em camadas (fundo, meio, frente), que andam em velocidades diferentes. Dá profundidade sem desenhar mais.
- Em `quadro(t)`, nada de sorteio: use só o tempo. Com `Math.random`, cada gravação sai diferente e o desenho treme.
- Música e efeito ficam de 12 a 18 dB abaixo da voz.
- Mostre a ação em vez de escrevê-la. Texto na tela só quando a criança precisa ler.
- No telão, letra grande o bastante para o fundo da sala.
- Voz: use a skill `criar-narracao`, se estiver instalada. Mande amostras de duas opções com a mesma frase. Depois sincronize pelo tempo de cada palavra.
- Se a narração vem depois, deixe o tempo da fala livre e entregue uma lista com o segundo em que cada uma entra.
- Música e letra: só com direito de uso, em domínio público ou compostas para o vídeo. A letra protegida vem de quem pede.
- Gravação e foto de criança ficam na pasta do projeto, nunca em repositório.

## Retrospectiva com fotos

**Só comece com:** as fotos de cada tema, o título de cada tema e onde vai passar. Os temas podem chegar em partes; monte por tema e junte no fim.

- **Texto:** só o que a pessoa mandou. Legenda, ano, "tema 1" e agradecimento inventados são o que mais volta.
- **Uma foto por vez,** grande, inteira e sem cortar rosto. Nada de colagem.
- **Sem repetir:** compare as fotos antes de montar. A mesma cena costuma vir em dois arquivos.
- **Telão:** 1920×1080, letra grossa sobre fundo sólido, legível do fundo da sala. Letra cursiva fina some.
- **Visual:** moldura e transições variadas, com uma cor por tema. A foto é a protagonista.
- **Música:** instrumental, em domínio público ou composta para o vídeo.
- **Fim:** a mensagem que a pessoa escolheu.

Mostre quadros parados de cada tema e **espere o ok antes de gravar**. O mesmo `gravar-cena.js` grava: a cena desenha a foto de cada instante.

Antes de entregar, conte as fotos recebidas e as que aparecem. Foto de criança fica na pasta do projeto: nunca em repositório nem em link público, e só com autorização da família ou da escola.

## Conferir e entregar

Tire uma folha com 8 quadros de cada cena e veja: o movimento aparece de um para o outro? O rosto está visível? O corte entre cenas faz sentido?

Olhe quadros de todas as cenas e compare com a lista de cenas do passo 2. Diga com franqueza onde o tempo é estimado. Entregue o mp4 solto, com a duração e a próxima cena que espera aprovação.
