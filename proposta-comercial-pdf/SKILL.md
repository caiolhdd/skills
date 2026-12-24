---
name: proposta-comercial-pdf
description: "Cria orçamento, proposta ou contrato em PDF para um cliente. Use em 'crie um orçamento pra ela', 'monte a proposta', 'faça o contrato'."
---

# Orçamento, proposta e contrato em PDF

Preço errado num PDF enviado custa mais que uma pergunta. Por isso os valores se confirmam antes, e o visual vem de um modelo.

## Escolher o documento

- **Orçamento:** até 2 páginas, objetivo e formal, com uma ou mais opções de preço. É o padrão e tem modelo pronto.
- **Proposta:** quando é preciso convencer. Usa o visual do cliente e imagens do trabalho.
- **Contrato:** quando o cliente já fechou. Tem partes, obrigações, prazos e saída.

## Perguntar antes de começar

**Só comece com:**
1. Cliente e serviço.
2. Valor de cada opção. Se o texto for ambíguo, repita o que entendeu numa tabela curta e peça o ok.
3. Parcelas e forma de pagamento. Diga se o parcelamento vale para todas as opções.
4. Nome da empresa, WhatsApp e o que entra no serviço.

**Para contrato, também:**
5. Nome completo e CPF ou CNPJ de cada parte. Quem assina pela empresa?
6. Entrada, prazo de entrega e o que acontece se o cliente sair.
7. O que muda entre os planos. Dois planos com a mesma lista confundem o cliente.
8. Comissão: percentual, sobre qual valor e quando é paga.

**O que não for dito, assuma e avise:**
| O quê | Padrão |
| --- | --- |
| Pagamento | Pix ou cartão |
| Extras | Documento à parte, fora do contrato |
| Imagem do trabalho | Opcional. Sem ela, o orçamento sai em 1 página |
| Revisões | Não aparecem. Só entram com confirmação |
| Prazo | Não aparece. Prazo só entra com confirmação |

## Orçamento pelo modelo

O modelo fica em `modelo/`, na pasta desta skill (`${CLAUDE_SKILL_DIR}`), e precisa de Node e Playwright. Leia o `LEIA-ME.md` dele e guarde os dados da empresa num `orcamento.json` da própria pessoa, para reaproveitar. Não mude os arquivos da skill: uma atualização apaga.

1. Crie a pasta do cliente com `orcamento.json` e `telas/`, partindo do exemplo.
2. Rode `node modelo/gerar.js <pasta>`. Parcelas e totais são calculados, e o gerador para se algo não couber.
3. Não copie HTML de um orçamento antigo. Melhoria visual entra no modelo e vale para todos.

## Texto

- Formal e direto.
- Prometa só o que a empresa entrega, em linguagem que o cliente entende.
- Valor à vista, número de parcelas e valor da parcela sempre juntos.

## PDF que abre no iPhone

O leitor do iPhone já mostrou um brilho translúcido como bloco preto na capa. Use só cores sólidas: sem gradiente transparente, sombra borrada, `filter` ou `backdrop-filter`.

## Conferir e entregar

1. Converta em imagem (`pdftoppm -r 80 -png`) e olhe cada página.
2. Refaça as contas: parcelas × valor = total, em cada opção.
3. Confira nome, moeda e WhatsApp.
4. Entregue o PDF e diga em uma linha o que você assumiu, para a pessoa confirmar **antes de enviar** ao cliente.

Contrato é rascunho comercial: recomende a revisão de um advogado antes da assinatura. CPF, endereço e valores de cliente nunca vão para repositório.
