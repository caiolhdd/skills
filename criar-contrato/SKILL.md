---
name: criar-contrato
description: "Cria contrato de serviço, aditivo, distrato e termo de entrega em PDF, com perguntas antes. Use em 'faça o contrato', 'o cliente fechou', 'ele quer cancelar', 'termo de entrega'."
---

# Contrato de prestação de serviço

O contrato registra o que já foi combinado, de um jeito que dê para cobrar depois. O erro mais caro é inventar escopo, prazo ou cláusula para o texto parecer completo. Por isso a ordem é perguntas, explicação, decisões, texto.

Para preço antes de fechar, use `criar-orcamento`.

## Escolher o documento

| Situação | Documento | Ponto de partida |
| --- | --- | --- |
| O cliente fechou | Contrato | `exemplo/contrato.json` |
| O trabalho foi entregue | Termo de entrega | `exemplo/termo-de-entrega.json` |
| Mudou valor, prazo ou escopo depois de assinado | Aditivo | `exemplo/aditivo.json` |
| Os dois querem parar | Distrato | `exemplo/distrato.json` |

Um lado quer parar e o outro não? Não é distrato. Leia a cláusula de encerramento, explique as opções e recomende um advogado antes de enviar qualquer coisa.

Pediram para **revisar** um contrato recebido? Siga `revisar-contrato.md` em vez das etapas abaixo. Não reescreva o contrato: diga o que cada ponto faz na prática, o que falta e o que pedir para mudar, começando pelo mais grave.

## Perguntar antes de começar

**Só comece com:**
1. **Quem são as partes.** Nome completo e CPF ou CNPJ. Empresa: quem assina por ela? Sem CNPJ, tem sócio que assina junto?
2. **Dinheiro.** Total, cada parcela com data ou evento, e forma de pagamento.
3. **O que será feito e até quando.** Se houver conversa, áudio ou orçamento, peça e tire dali.

**Pergunte na mesma mensagem, sem travar o trabalho:**
- O cliente é empresa ou consumidor final? Muda multa, garantia e desistência.
- O que está incluído no valor (hospedagem, material, viagem) e **até que data**?
- De quem é o resultado no fim, e a partir de qual pagamento?
- Quantas rodadas de ajuste entram? Uma rodada é uma lista só, mandada de uma vez. Como se cobra pedido novo?
- Se alguém desistir no meio, o que acontece com o que foi pago?
- Cidade de cada parte e como vão assinar.

Depois, veja em `clausulas.md` a linha do serviço e pergunte só o que ela pede e ainda não foi respondido.

**O que não for dito, assuma e avise:** nada vira cláusula. O que ninguém combinou vai para a lista de decisões.

## Referências, ferramentas e resposta

- **Referências:** de orçamento, conversa ou áudio, monte `ponto | o que foi dito | de onde veio`. Duas fontes que se contradizem viram pergunta, com as duas versões lado a lado. Contrato antigo serve de estrutura; cláusula dele só entra se foi combinada agora.
- **Ferramentas:** busca na web para ler a lei em vigor na fonte oficial; Drive ou Gmail para achar o combinado; o gerador do modelo para conferir documentos, somas e datas.
- **Resposta na primeira parada:** só os três blocos da etapa 1, abaixo. As decisões vêm numeradas, para a pessoa responder "1a, 2b".

## 1. Explicar e decidir, e parar

Mande três blocos curtos, em linguagem simples:

1. **O que entendi:** partes, serviço, valor, parcelas e prazo, em tabela, para a pessoa corrigir.
2. **O que a lei diz para este caso:** só os pontos que valem aqui, da tabela abaixo.
3. **O que falta decidir:** cada ponto com duas opções e a sua sugestão. Exemplo: "Se ele atrasar: (a) multa de 2% e juros de 1% ao mês, que sugiro, ou (b) só correção."

| Assunto | O que explicar (Brasil) |
| --- | --- |
| Sem CNPJ | Pessoa física pode contratar e prestar serviço (Código Civil, arts. 593 a 609). Imposto e recibo são com o contador |
| Consumidor | Multa por atraso de até 2%, 90 dias para reclamar de defeito em serviço durável e 7 dias para desistir se contratou a distância (CDC, arts. 26, 49 e 52) |
| Desistência | Sem cláusula, quem dispensa o prestador sem motivo pode ter que pagar metade do que faltava (Código Civil, art. 603) |
| Propriedade | Cessão de direito autoral só vale por escrito (Lei 9.610/98). Programa feito por contrato tende a ser de quem contratou, salvo acordo (Lei 9.609/98, art. 4º) |
| Foro | Só vale cidade ligada a uma das partes ou ao serviço (CPC, art. 63) |
| Cobrança | Com duas testemunhas, ou assinatura eletrônica com integridade conferida por provedor, o contrato pode ser cobrado como título executivo (CPC, art. 784) |
| Dados pessoais | Sistema com dados de terceiros precisa dizer quem decide e quem só opera (LGPD) |

Confira a lei em vigor antes de citar um artigo. **Não redija antes das respostas.**

## 2. Redigir

1. Copie o exemplo do documento para uma pasta do cliente, **fora da skill e fora de repositório**, e tire o campo `exemplo`.
2. Monte com as cláusulas de `clausulas.md` que correspondem ao combinado. Um serviço simples cabe em duas ou três páginas; não ponha cláusula só para encorpar.
3. Enquanto faltar resposta, use `"rascunho": true` e deixe a lacuna entre colchetes: ela sai em amarelo.
4. Gere: `node ${CLAUDE_SKILL_DIR}/modelo/gerar.js contrato.json contrato.pdf` (Node e Playwright; campos em `modelo/LEIA-ME.md`). Ele confere CPF, CNPJ, soma das parcelas, datas e lacunas, e escreve os valores por extenso.

Sem Node, como no celular, entregue o texto completo num documento e faça as mesmas conferências à mão.

**Escrita**
- Uma obrigação por item: quem faz, o quê, até quando.
- "Contratante" e "Contratado" do começo ao fim. Trocar o nome no meio abre dúvida.
- Nada de "brevemente", "se necessário" ou "conforme combinado". Escreva a data, a condição ou o que foi combinado.
- **O que está incluído** leva prazo. "Hospedagem inclusa" sem data vira obrigação para sempre.
- **Escopo longo** vai em anexo. **Escopo que chega aos poucos** vale pelo que for combinado por escrito e se registra no termo de entrega.
- Dado que a pessoa não vai informar sai do texto.

## 3. Conferir

1. Releia cada item e aponte de que resposta ele veio. Sem origem, tire.
2. Leia como o cliente: ele aceitaria? Alguma obrigação ou multa vale só para um lado?
3. Leia como quem vai cobrar: dá para provar que foi ou não foi cumprido?
4. Procure o que falta: o que acontece se o cliente sumir, atrasar material ou pedir para parar na metade?
5. Compare nomes, documentos, valores e datas com o que a pessoa mandou. Dígito errado volta para ela, não se adivinha.
6. Converta em imagem (`pdftoppm -r 70 -png`) e olhe cada página: tabela partida, título sozinho, assinatura isolada.

## 4. Entregar e assinar

Entregue o PDF com três listas curtas: o que você assumiu, o que ficou de fora e o que ainda depende da pessoa. Junte uma mensagem pronta para mandar ao cliente, pedindo que ele leia e aponte mudanças antes de assinar.

**Assinatura pelo gov.br:** gratuita, com conta prata ou ouro. Um assina, baixa o arquivo e manda **esse mesmo arquivo** para o próximo; imprimir ou converter apaga a assinatura. No fim, confira em validar.iti.gov.br e guarde o PDF assinado, com cópia para todos. Mudou uma vírgula, todos assinam de novo.

É um rascunho e não substitui advogado. Recomende a revisão sempre, e insista quando houver valor alto para a pessoa, dado de saúde ou de criança, sociedade, exclusividade, trabalho contínuo com cara de emprego ou cliente de outro país.

Quem envia e assina é a pessoa. CPF, endereço e valores nunca vão para repositório nem para link público.
