# Orçamento e proposta em PDF

> **In English:** Quotes and proposals in PDF. Prices are confirmed first, and code does the maths. [Main page in English](../README.md)

Monta o documento com os valores confirmados antes e as contas feitas por código.

![Orçamento de um estúdio fictício](exemplo/previa.jpg)

## Peça assim

- “Crie um orçamento de R$ 1.000 em 4 vezes para esta cliente.”
- “Transforme esta conversa numa proposta.”

## O que você recebe

- Tabela para confirmar valores
- Orçamento em PDF de até 2 páginas, com a sua marca
- Valor na moeda do cliente, quando ele é de outro país

O cliente fechou? O contrato é com a skill [criar-contrato](../criar-contrato/).

## Material pronto

- [Escopos por serviço, condições e mensagens de negociação](textos.md)

## O que precisa

Node 18+, Playwright.

Para instalar, veja o [guia na página inicial](../README.pt-BR.md#instalar).

## Testar o exemplo

Nesta pasta:

```bash
node modelo/gerar.js exemplo
```

O passo a passo que o Claude segue está no [SKILL.md](SKILL.md).
