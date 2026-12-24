---
name: video-animado-infantil
description: "Cria vídeo de animação com personagens desenhados (Natal, igreja, mensagem para criança). Use em 'vídeo motion', 'bonequinhos animados', 'minifilme das crianças', 'mensagem do Papai Noel'."
---

# Vídeo animado infantil

"Animado" aqui é personagem desenhado que se mexe e encena a história. Imagem pronta com texto por cima não é animação.

Para vídeo só com a letra da música, use `video-letra-telao`.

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

## Etapas, com uma aprovação em cada

1. **Lista de cenas.** Tire do roteiro o que acontece em cada uma: quem aparece, o que faz, o que se ouve. Siga o PDF à risca e pergunte antes de cortar ou inventar.
2. **Estilo.** De três a quatro imagens paradas, com os personagens e cenários definitivos.
3. **Movimento.** Um teste de 10 s da cena mais importante.
4. **Uma cena completa.** Só então as outras, uma por vez.

Quando ele pedir "um para eu ver", entregue um. Fazer todos gasta tempo e tokens num estilo que pode mudar.

## Produzir

- Personagens e cenários próprios, em vetor, numa biblioteca reaproveitada em todas as cenas. Nada de foto ou pintura da internet sem pedido.
- Parta de `exemplo/cena.html` e `exemplo/personagens.js`. A cena define `window.cena` (tamanho e duração) e `window.quadro(t)`, que desenha qualquer instante.
- Confira com `node scripts/gravar-cena.js --quadros 1,4,8 cena.html quadros.jpg`. Depois grave com `node scripts/gravar-cena.js cena.html video.mp4 [audio]`. O caminho é a partir da pasta desta skill, `${CLAUDE_SKILL_DIR}`.
- Mostre a ação em vez de escrevê-la. Texto na tela só quando a criança precisa ler.
- No telão, letra grande o bastante para o fundo da sala.
- Voz: use a skill `narracao-elevenlabs`, se estiver instalada. Mande amostras de duas opções com a mesma frase. Depois sincronize pelo tempo de cada palavra.
- Se a narração vem depois, deixe o tempo da fala livre e entregue uma lista com o segundo em que cada uma entra.
- Música e letra: só com direito de uso, em domínio público ou compostas para o vídeo. A letra protegida vem de quem pede.
- Gravação e foto de criança ficam na pasta do projeto, nunca em repositório.

## Conferir e entregar

Olhe quadros de todas as cenas e compare com a lista do passo 1. Diga com franqueza onde o tempo é estimado. Entregue o mp4 solto, com a duração e a próxima cena que espera aprovação.
