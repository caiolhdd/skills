# Tour do site em vídeo

> **In English:** A video tour of a website, with cursor, scrolling, clicks and typing. It rehearses every step before recording. [Main page in English](../README.md)

Grava um site em uso no computador, com cursor, rolagem, cliques e digitação.

![Três momentos do tour de uma livraria fictícia](exemplo/previa.gif)

## Peça assim

- “Faça um vídeo mostrando este site.”
- “Grave a tela clicando no menu e no formulário.”

## O que você recebe

- Ensaio antes de gravar: uma foto de cada passo e a lista do que não funcionou
- Vídeo MP4 em 1440×900 ou no tamanho que você escolher, com legenda na tela se quiser
- Roteiro que regrava tudo quando o site muda

## Material pronto

- [Percursos por tipo de site e mensagens para mandar com o vídeo](roteiros.md)

## O que precisa

Node 18+, Playwright e ffmpeg.

Para instalar, veja o [guia na página inicial](../README.pt-BR.md#instalar).

## Testar o exemplo

Nesta pasta:

```bash
node scripts/gravar-tour.js --ensaio exemplo/roteiro.json passos.jpg
node scripts/gravar-tour.js exemplo/roteiro.json tour.mp4
```

O passo a passo que o Claude segue está no [SKILL.md](SKILL.md).
