# Narração com a ElevenLabs

> **In English:** Voice-over in Brazilian Portuguese with your own ElevenLabs account, split by line, with subtitles. [Main page in English](../README.md)

Grava narração natural em português com a sua conta da ElevenLabs, divide o áudio por fala e confere se os nomes saíram certos.

[Ouça um exemplo](exemplo/narracao-do-reel.mp3), a narração do reel de portfólio.

## Peça assim

- “Narre este texto com uma voz feminina.”
- “Me mostre três vozes com a primeira frase.”
- “Troque a voz deste vídeo.”

## O que você recebe

- Amostras para escolher a voz
- Áudio inteiro em MP3 e um arquivo por fala
- Legenda em SRT, no tempo da fala
- Transcrição com o segundo de cada palavra

## Material pronto

- [Guia de texto para voz](escrever-para-voz.md): duração, números, pausas e modelos

## O que precisa

Python 3.9+, ffmpeg e uma chave da ElevenLabs.

Para instalar, veja o [guia na página inicial](../README.pt-BR.md#instalar).

## Testar o exemplo

Nesta pasta:

```bash
python3 scripts/narrar.py conta
python3 scripts/narrar.py vozes
python3 scripts/narrar.py gerar exemplo/fala.txt voz --voz ID_DA_VOZ
```

O passo a passo que o Claude segue está no [SKILL.md](SKILL.md).
