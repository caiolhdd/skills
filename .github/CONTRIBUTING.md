# Como criar a próxima skill

Vale criar quando o mesmo tipo de trabalho apareceu duas vezes e parte do retrabalho se repetiu.

## O que responder antes

1. **Qual é o pedido, com as palavras de quem pede?** Copie duas ou três frases reais. Elas vão na descrição e decidem quando a skill é usada.
2. **Qual é a entrega?** Formato, tamanho e quantidade.
3. **O que trava o começo?** Só o que não dá para assumir, no máximo três itens.
4. **O que tem padrão?** Cada pergunta com a resposta que vale se ninguém responder.
5. **Onde parar para aprovação?** O ponto mais barato de mudar de ideia.
6. **O que já foi reprovado?** Com o motivo, não só a proibição.
7. **O que não pode ser desfeito?** Publicar, enviar e apagar pedem um ok na hora.
8. **Como saber que ficou certo?** Uma conferência que dê para fazer.

## Estrutura

```markdown
---
name: nome-curto
description: "O que faz. Use em 'frase real', 'outra frase'."
---

# Nome

Uma frase com o resultado e o erro que a skill evita.

## Perguntar antes de começar
## Fazer
## Conferir e entregar
```

A pasta fica na raiz do repositório, com o mesmo nome da skill, um `SKILL.md` e um `README.md`. Script que se repete vai em `scripts/`, e um caso fictício que roda vai em `exemplo/`. Script usado por mais de uma skill mora em `.github/comum/`: mude lá e rode `node .github/ferramentas/sincronizar.mjs`. Regra de um cliente só fica na memória daquele cliente, não na skill.

## Depois de usar

Quando algo voltar, pergunte se vale para o próximo trabalho. Se valer, mude a skill e escreva o motivo.

## Antes de enviar

1. Ponha a pasta em `skills`, no `.claude-plugin/plugin.json`, e na tabela do `README.md`.
2. Rode `node .github/ferramentas/conferir.mjs` e `claude plugin validate .`.
3. Confira que não há chave, nome de cliente, contato nem valor real em lugar nenhum.
