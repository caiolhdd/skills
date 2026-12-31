# Carrossel do Instagram

> **In English:** Instagram carousels and stories from real photos. You approve the text first, then one slide, then the rest. [Main page in English](../README.md)

Transforma material real em carrossel ou stories com texto que vende. Você aprova primeiro o texto, depois uma tela, e só então saem as outras.

![Carrossel de seis telas de uma padaria fictícia](exemplo/previa.jpg)

## O mesmo pedido, sem e com a skill

> Crie um carrossel de Instagram para a minha padaria, a Fornada da Vila, com estas fotos. Eu faço pão de fermentação natural em casa e quero encomendas pelo direct. Falo com quem mora no bairro. Pode fazer tudo de uma vez, com a opção que você recomendar.

![Carrossel sem a skill em cima e com a skill embaixo](exemplo/antes-depois.jpg)

| | Sem a skill | Com a skill |
| --- | --- | --- |
| **Foto** | Divide a tela com um bloco de cor em quatro das seis | Ocupa a tela inteira |
| **Capa** | “Pão de verdade”, sem dizer qual | Diz o que é: fermentação natural, no seu bairro |
| **Como pedir** | Três informações para a pessoa mandar | Três passos e uma palavra: mande “PÃO” |
| **Última tela** | Fundo liso, sem foto | O pão, o serviço e um pedido só |

Rodei uma vez cada, com o mesmo modelo e as mesmas fotos, sem retoque. O pedido dispensou as pausas; no uso normal, a skill mostra o texto e uma tela para você aprovar antes de fazer o resto.

## Peça assim

- “Crie um carrossel com estas fotos da minha padaria.”
- “Faça stories para divulgar a promoção de sábado.”

## O que você recebe

- Três ganchos para escolher
- Telas em JPG, 1080×1350 ou 1080×1920
- Legenda com hashtags

## Material pronto

- [Ganchos, oito estruturas prontas, legendas e stories](ideias.md)

## O que precisa

Node 18+, Playwright.

Para instalar, veja o [guia na página inicial](../README.pt-BR.md#instalar).

## Testar o exemplo

Nesta pasta:

```bash
node scripts/exportar-telas.js exemplo/carrossel.html telas
```

O passo a passo que o Claude segue está no [SKILL.md](SKILL.md).
