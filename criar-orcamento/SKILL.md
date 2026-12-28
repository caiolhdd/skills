---
name: criar-orcamento
description: "Cria orçamento ou proposta em PDF para um cliente. Use em 'crie um orçamento pra ela', 'monte a proposta', 'quanto fica em euro'."
---

# Orçamento e proposta em PDF

Preço errado num PDF enviado custa mais que uma pergunta. Por isso os valores se confirmam antes, e o visual vem de um modelo.

## Escolher o documento

- **Orçamento:** até 2 páginas, objetivo e formal, com uma ou mais opções de preço. É o padrão e tem modelo pronto.
- **Proposta:** quando é preciso convencer. Usa o visual do cliente e imagens do trabalho.
- **Contrato:** quando o cliente já fechou. Use a skill `criar-contrato`.

## Perguntar antes de começar

**Só comece com:**
1. Cliente e serviço.
2. Valor de cada opção. Se o texto for ambíguo, repita o que entendeu numa tabela curta e peça o ok.
3. Parcelas e forma de pagamento. Diga se o parcelamento vale para todas as opções.
4. Nome da empresa, WhatsApp e o que entra no serviço.

**Pergunte na mesma mensagem, sem travar o trabalho:**
- O que o cliente disse que quer resolver, com as palavras dele?
- O que ele pode achar que está incluso e não está?
- O que muda entre as opções? Duas opções com a mesma lista confundem o cliente.
- Tem logo ou site? Logo, cores e fontes da empresa entram já na primeira versão.

Se o cliente mandou mensagem ou áudio, transforme em lista o que ele pediu. Cada pedido aparece no escopo ou volta como pergunta.

**O que não for dito, assuma e avise:**
| O quê | Padrão |
| --- | --- |
| Pagamento | Pix ou cartão |
| Fora do valor | Aparece sempre. Liste o que você deduziu e peça o ok |
| Validade | Não aparece. Sugira uma, e em moeda estrangeira ela é obrigatória |
| Suporte depois da entrega | Não aparece. Só entra com confirmação |
| Extras | Documento à parte |
| Imagem do trabalho | Opcional. Sem ela, o orçamento sai em 1 página |
| Revisões | Não aparecem. Só entram com confirmação |
| Prazo | Não aparece. Prazo só entra com confirmação |

**Antes de criar:** faça as cinco checagens de `antes-de-criar.md` (norte, ramo, dor, público inteiro e tom) e abra a primeira resposta com a frase do norte. Aqui, o tom é formal por padrão; a dor é o que o cliente contou na conversa e abre só a proposta; o ramo serve para achar item esquecido no escopo, nunca para sugerir preço.

## Referências, ferramentas e resposta

- **Referências:** da conversa com o cliente, monte `pedido | onde ele disse | entra em qual opção`. Orçamento antigo serve para tom e condições, não para preço: confirme o valor de hoje.
- **Ferramentas:** busca na web para câmbio e taxa do dia, com fonte e data; Gmail ou Drive para achar o que foi combinado; o gerador do modelo para as contas.
- **Resposta antes do PDF:** uma tabela `opção | o que inclui | total | parcelas`, o que falta confirmar e o que você assumiu. Na entrega, junte a mensagem pronta para enviar.

## Quando a pessoa não sabe quanto cobrar

Não sugira um número do nada nem use preço achado na internet como se fosse o dela. Peça **dois ou três trabalhos parecidos que ela já cobrou** e monte com ela: `trabalho | valor | o que tinha a mais ou a menos`. Daí sai uma faixa com motivo. Sem histórico, some horas, custos, imposto e taxa (veja `textos.md`). O valor final quem diz é ela.

## O que se diz só para quem vende

Antes do PDF, avise **na conversa**, nunca no documento:

- o que pode dar errado: escopo aberto, prazo que depende do cliente, custo que se repete;
- o que muda no preço se uma suposição estiver errada: "assumi que ele manda os textos; se você escrever, são mais horas";
- sinal de alerta: pressa sem motivo, pedido de começar sem entrada, quem decide não apareceu.

## Orçamento pelo modelo

O modelo fica em `modelo/`, na pasta desta skill (`${CLAUDE_SKILL_DIR}`), e precisa de Node e Playwright. Leia o `LEIA-ME.md` dele e guarde os dados da empresa num `orcamento.json` da própria pessoa, para reaproveitar. Não mude os arquivos da skill: uma atualização apaga.

1. Crie a pasta do cliente com `orcamento.json` e `telas/`, partindo do exemplo.
2. Rode `node modelo/gerar.js <pasta>`. Parcelas e totais são calculados, e o gerador para se algo não couber.
3. Não copie HTML de um orçamento antigo. Melhoria visual entra no modelo e vale para todos.

## Cliente de outro país

- Mostre o valor na moeda dele, com `"moeda": "EUR"` (ou `USD`, `AOA`) no `orcamento.json`. Os valores do arquivo já entram convertidos.
- Busque o câmbio do dia e escreva nas condições a cotação, a fonte, a data e a validade.
- Arredonde para um valor que divida certo nas parcelas e mostre a conta na conversa.
- Antes de prometer um meio de pagamento, confira na página oficial em que moeda ele recebe e que conta exige.

## Texto

Em `textos.md` há escopos por serviço, condições, estrutura de proposta e mensagens para enviar, retomar e responder "está caro".

- Formal e direto.
- Passe por `revisar-texto.md`. Economia ou retorno para o cliente só com número dele.
- Se o prazo depende do cliente, escreva o que ele precisa mandar e até quando.
- Termine com **um** próximo passo: responder "aprovado" ou marcar uma conversa, não os dois.
- Prometa só o que a empresa entrega, em linguagem que o cliente entende.
- Valor à vista, número de parcelas e valor da parcela sempre juntos.

## PDF que abre no iPhone

O leitor do iPhone já mostrou um brilho translúcido como bloco preto na capa. Use só cores sólidas: sem gradiente transparente, sombra borrada, `filter` ou `backdrop-filter`.

## Conferir e entregar

1. Converta em imagem (`pdftoppm -r 80 -png`) e olhe cada página.
2. Refaça as contas: parcelas × valor = total, em cada opção.
3. Confira nome, moeda e WhatsApp.
4. Entregue o PDF e diga em uma linha o que você assumiu, para a pessoa confirmar **antes de enviar** ao cliente.

CPF, endereço e valores de cliente nunca vão para repositório.
