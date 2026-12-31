# Reel de portfólio

> **In English:** A vertical video of digital projects running on screen, with script, narration and cover. [Main page in English](../README.md)

Mostra seus projetos digitais funcionando na tela, num vídeo vertical com título, câmera, narração e capa.

![Quadros de um reel com dois sites fictícios](exemplo/previa.gif)

[Assista com som](exemplo/reel.mp4) (19 s, narração feita com a skill [criar-narracao](../criar-narracao/)).

## Peça assim

- “Faça um reel do meu portfólio com estes três sites.”
- “Mostre meus projetos em vídeo.”

## O que você recebe

- Roteiro em tabela
- Prévia sem som para aprovar
- Vídeo 1080×1920, capa e legenda

## Material pronto

- [Quatro formatos, a dor de cada cliente e falas prontas](roteiros.md)

## O que precisa

Node 18+, Playwright, ffmpeg e, para a voz, Python 3.9+ e uma chave da ElevenLabs.

Para instalar, veja o [guia na página inicial](../README.pt-BR.md#instalar).

## Testar o exemplo

Nesta pasta:

```bash
node scripts/gravar-cenas.js exemplo/roteiro.json cenas
node scripts/montar.js exemplo/roteiro.json cenas previa.mp4
```

O passo a passo que o Claude segue está no [SKILL.md](SKILL.md).
