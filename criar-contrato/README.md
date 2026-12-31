# Contrato de prestação de serviço

> **In English:** Service contracts, amendments, terminations and delivery terms in PDF, based on Brazilian law. A draft, not legal advice. [Main page in English](../README.md)

Pergunta o que foi combinado, explica a parte jurídica em linguagem simples e só então monta o contrato em PDF. Também faz termo de entrega, aditivo e distrato.

![Páginas de um contrato fictício](exemplo/previa.jpg)

## Peça assim

- “O cliente fechou. Faça o contrato.”
- “Ele pediu uma função nova. Preciso de um aditivo.”
- “Entreguei o site. Faça o termo de entrega.”
- “Me mandaram este contrato. O que é perigoso nele e o que falta?”

## O que você recebe

- Resumo do que a lei diz para o seu caso
- Lista do que falta decidir, com opções e uma sugestão
- PDF com cláusulas numeradas, tabela de parcelas, anexo e assinaturas
- Mensagem para mandar ao cliente e o passo a passo para assinar pelo gov.br

O gerador para se um CPF ou CNPJ tiver dígito errado, se as parcelas não somarem o total ou se sobrar um espaço em branco.

## O que tem dentro

- [Roteiro para revisar um contrato que você recebeu](revisar-contrato.md): dez categorias, o que falta, gravidade e o texto para pedir a mudança
- [28 cláusulas prontas](clausulas.md), com a pergunta a fazer, o texto, as opções e o limite da lei
- Quais usar em cada serviço: site, sistema, serviço mensal, foto, evento, aula, obra
- Quatro documentos de exemplo: [contrato](exemplo/contrato.json), [termo de entrega](exemplo/termo-de-entrega.json), [aditivo](exemplo/aditivo.json) e [distrato](exemplo/distrato.json)

## O que precisa

O que foi combinado: partes, valor, parcelas, escopo e prazo. Para o PDF, Node 18+ e Playwright; no celular, sai o texto completo. As referências são da lei brasileira.

O resultado é um rascunho e não substitui um advogado. Guarde os contratos fora de repositório: eles têm CPF e endereço.

Para instalar, veja o [guia na página inicial](../README.pt-BR.md#instalar).

## Testar o exemplo

Nesta pasta:

```bash
node modelo/gerar.js exemplo/contrato.json contrato.pdf
```

O passo a passo que o Claude segue está no [SKILL.md](SKILL.md).
