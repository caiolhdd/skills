# Reel de serviço

> **In English:** A vertical video of a finished job, such as cleaning or repairs, from real clips and photos. [Main page in English](../README.md)

Monta um reel com vídeos e fotos reais de um trabalho feito: limpeza, reforma, beleza, conserto.

![Quatro cenas do reel de uma padaria fictícia](exemplo/previa.jpg)

[Assista com som](exemplo/video.mp4) (20 s, feito só com cinco fotos e narração da [ElevenLabs](../criar-narracao/)).

## Peça assim

- “Faça um reel com os vídeos deste atendimento.”
- “Quero um vídeo de antes e depois para o Instagram.”

## O que você recebe

- Análise do que cada mídia mostra
- Três ângulos e um roteiro
- Vídeo vertical com legenda na tela e volume ajustado
- Capa e texto do post

## Material pronto

- [Roteiros por tipo de serviço e a lista do que filmar](roteiros.md)

## O que precisa

Node 18+, Playwright e ffmpeg. Combina com a skill [criar-narracao](../criar-narracao/).

Para instalar, veja o [guia na página inicial](../README.pt-BR.md#instalar).

## Testar o exemplo

Nesta pasta:

```bash
node scripts/gravar-cena.js exemplo/reel.html reel.mp4 exemplo/narracao.mp3
```

O passo a passo que o Claude segue está no [SKILL.md](SKILL.md).
