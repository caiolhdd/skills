# Letra de música no telão

> **In English:** A lyrics video for a projector: large text on black, one line at a time, in time with the music. [Main page in English](../README.md)

Faz o vídeo de letra para projetar: fundo preto, letra grande e um verso por tela, no tempo da música.

![Uma tela do vídeo de exemplo](exemplo/previa.gif)

## Peça assim

- “Coloque a letra desta música num vídeo para o telão.”
- “Faça o vídeo da letra com este playback.”

## O que você recebe

- Folha com todas as telas, para conferir a letra antes
- Vídeo MP4 em 1920×1080 com o áudio
- Letra com os tempos em SRT, para YouTube ou programa de projeção
- Aviso quando um verso passa depressa demais para ler
- Roteiro com o tempo de cada verso

## Material pronto

- [Guia para marcar os tempos e dividir a letra](marcar-tempos.md)

## O que precisa

Node 18+, Playwright e ffmpeg.

Para instalar, veja o [guia na página inicial](../README.pt-BR.md#instalar).

## Testar o exemplo

Nesta pasta:

```bash
# ponha um arquivo musica.mp3 na pasta exemplo
node scripts/gerar.js exemplo/roteiro.json letra.mp4
```

O passo a passo que o Claude segue está no [SKILL.md](SKILL.md).
