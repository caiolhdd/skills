# Vídeo animado infantil

> **In English:** Animation with characters drawn in code, or a retrospective with class photos. [Main page in English](../README.md)

Cria animação com personagens desenhados para festa, escola, igreja ou uma mensagem para uma criança.

![Nina rega uma semente e nasce um girassol](exemplo/previa.gif)

[Assista com som](exemplo/video.mp4) (13 s). Personagens, cenário e movimento são desenhados em código, por isso dá para trocar o nome, as cores e a cena.

## Peça assim

- “Faça um minifilme com este roteiro.”
- “Monte a retrospectiva da turma com estas fotos.”
- “Crie uma mensagem animada para o aniversário da minha sobrinha.”

## O que você recebe

- Lista de cenas
- Estilo dos personagens para aprovar
- Vídeo para telão ou celular

## Material pronto

- [Miniroteiros, movimento e pedido de autorização de imagem](roteiros.md)

## O que precisa

Node 18+, Playwright e ffmpeg. Combina com a skill [criar-narracao](../criar-narracao/).

Para instalar, veja o [guia na página inicial](../README.pt-BR.md#instalar).

## Testar o exemplo

Nesta pasta:

```bash
node scripts/gravar-cena.js exemplo/cena.html video.mp4 exemplo/musica.mp3
```

O passo a passo que o Claude segue está no [SKILL.md](SKILL.md).
