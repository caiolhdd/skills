# Reel de serviço

Monta um reel com vídeos e fotos reais de um trabalho feito: limpeza, reforma, beleza, conserto.

![Quatro cenas do reel de uma padaria fictícia](exemplo/previa.jpg)

[Assista com som](exemplo/video.mp4) (20 s, feito só com cinco fotos e narração da [ElevenLabs](../narracao-elevenlabs/)).

## Peça assim

- “Faça um reel com os vídeos deste atendimento.”
- “Quero um vídeo de antes e depois para o Instagram.”

## O que você recebe

- Análise do que cada mídia mostra
- Três ângulos e um roteiro
- Vídeo vertical com legenda na tela e volume ajustado
- Capa e texto do post

## O que precisa

Node 18+, Playwright e ffmpeg. Combina com a skill [narracao-elevenlabs](../narracao-elevenlabs/).

Para instalar, veja o [guia na página inicial](../README.md#instalar).

## Testar o exemplo

Nesta pasta:

```bash
node scripts/gravar-cena.js exemplo/reel.html reel.mp4 exemplo/narracao.mp3
```

O passo a passo que o Claude segue está no [SKILL.md](SKILL.md).
