---
name: criar-letra-no-telao
description: "Gera vídeo de letra para telão (fundo preto, letra grande) a partir de um áudio e da letra enviada. Use em 'letra no telão', 'vídeo com a letra da música', 'playback da igreja'."
---

# Vídeo de letra para telão

Um verso por tela, em letra grande, no tempo da música.

## Perguntar antes de começar

**Só comece com:**
1. O áudio.
2. O título e a letra, enviada por quem pede. Não copie de sites de letras, por causa dos direitos autorais.

**Pergunte na mesma mensagem, sem travar o trabalho:** existe uma versão cantada? Playback sem voz obriga a estimar o tempo; com a voz ele fica certo.

## Referências, ferramentas e resposta

- **Referências:** diga o papel de cada arquivo: playback é o som do vídeo, versão cantada serve para o tempo, letra enviada é a que vale na escrita. Se a gravação canta algo diferente da letra, mostre o verso e pergunte.
- **Ferramentas:** `narrar.py conferir`, da `criar-narracao`, para achar o segundo de cada palavra; ffmpeg para ver onde a música muda de volume.
- **Resposta antes do vídeo:** a folha com todas as telas, os trechos com tempo estimado e os versos em dúvida.

## Fazer

1. Escreva o roteiro:

```json
{
  "numero": 1,
  "titulo": "Nome da música",
  "audio": "musica.mp3",
  "trechos": [
    { "inicio": 10.5, "texto": "" },
    { "inicio": 17.6, "texto": "Primeiro verso" }
  ]
}
```

   - `audio` é o caminho a partir da pasta do roteiro.
   - `numero` é opcional e mostra "Música 1" na abertura.
   - O título fica na tela de 0 s até o primeiro trecho. `texto` vazio marca trecho instrumental e mostra o próximo verso em cinza.
   - `\n` separa os versos. Cada verso ocupa até duas linhas.

2. Marque os tempos (`marcar-tempos.md` tem a tabela por andamento, como dividir a letra e o que conferir no dia). Estrofes iguais costumam cair em seções iguais, e cada verso dura 2 ou 4 compassos. Em `inicio`, ponha o segundo do canto menos 0,35, para a tela entrar um pouco antes.
3. Rode `node scripts/gerar.js --folha roteiro.json telas.jpg` e mande a imagem: a pessoa confere a letra inteira antes do vídeo. Erro de letra no telão todo mundo vê.
   O script avisa quando um verso passa depressa demais para ler. Confira o tempo; se a música for mesmo rápida, divida o trecho.
4. Com o ok, rode `node scripts/gerar.js roteiro.json saida.mp4` (Node, Playwright e ffmpeg; o caminho é a partir da pasta desta skill, `${CLAUDE_SKILL_DIR}`). Sai em 1920×1080. O script recusa verso fora de ordem ou depois do fim da música.

Com várias músicas, entregue uma e espere o ok antes das outras.

## Conferir e entregar

Confira o tempo em três versos, no começo, no meio e no fim: `ffmpeg -ss 23.6 -i saida.mp4 -frames:v 1 q.jpg` com o segundo em que o canto entra. O verso já tem que estar inteiro na tela.

Entregue também a letra com os tempos, em `.srt`: `node scripts/gerar.js --legenda roteiro.json letra.srt`. Serve para YouTube, editor de vídeo ou programa de projeção, e é a cópia de segurança se o vídeo não abrir no dia.

Peça para testar no projetor do lugar antes do dia, com o som.

Olhe quadros do começo, do meio e do fim. Diga com franqueza onde o tempo foi estimado. Para ajustar, a pessoa diz "o verso X entra no segundo Y": mude o roteiro e gere de novo.
