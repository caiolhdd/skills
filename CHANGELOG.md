# Novidades

## Próxima versão

- **gravar-site**: o ensaio não clica nem digita mais. Com `--ensaio --interagir`, ele clica, mas não sai do site nem envia dados.
- **criar-reel-de-sites**: clique só com `"permitirCliqueInterno": true` na ação, e a gravação barra envio de dados e saída do site. **Roteiros antigos com clique precisam dessa linha.**
- **criar-reel-de-sites**: clique em link que abre outra página do site não derruba mais a gravação.
- Testes que tentam burlar esse bloqueio rodam a cada envio.

## 1.7.0 (28/12/2026)

- **Cinco checagens antes de criar** em carrossel, reels, orçamento e portfólio: o que a peça vende e para quem, exemplos do ramo, dor de quem compra, público inteiro e tom. Estão em `antes-de-criar.md`, dentro de cada uma dessas skills.
- **Perfil do negócio**: no fim do trabalho, a skill oferece guardar o que aprendeu, para a próxima peça começar sem perguntas.
- **`revisar-texto.md`**, em seis skills: o que deixa um texto com cara de IA e o que pôr no lugar.
- Melhorias a partir da leitura de skills parecidas, [listadas na página inicial](README.pt-BR.md#skills-que-estudei):
  - **criar-contrato**: roteiro completo para revisar um contrato recebido e duas cláusulas novas, imprevisto e renovação.
  - **criar-orcamento**: como chegar ao preço pelo histórico da pessoa, riscos ditos só a quem vende, formatos de preço, depois do aceite e orçamento perdido.
  - **criar-carrossel**: ligação entre as telas, três estruturas novas e como tirar várias peças de um material longo.
  - **criar-reel-de-servico** e **criar-reel-de-sites**: versão sem som primeiro, ficha para desmontar um reel de referência, legenda na tela e teste de gancho.
  - **criar-narracao**: modelo Eleven v4, duas leituras para escolher (`--tomadas 2`), pronúncia pelo alfabeto fonético e música abaixo da voz.
  - **gravar-site**: ensaio que lista todos os passos com erro antes de gravar (`--ensaio`) e legenda na tela.
  - **criar-letra-no-telao**: letra com os tempos em `.srt` (`--legenda`) e aviso de verso rápido demais.
  - **criar-video-infantil**: história em três frases antes da lista de cenas, a voz manda no tempo e passagens entre cenas.
  - **atualizar-portfolio**: de onde vem cada afirmação, caminhos descartados e perguntas de quem desconfia.
  - **conectar-dominio**: escolher e registrar, e e-mail no domínio (SPF, DKIM e DMARC).
- Nove testes novos em `evals/`.

## 1.6.0 (24/12/2026)

Todas as skills agora trazem material pronto para adaptar, além do passo a passo.

- **Como pedir melhor**: guia novo com dicas do criador do Claude Code, da Anthropic e de usuários, e um pedido pronto para cada skill.
- **Todas as skills**: o que aproveitar de cada referência, que ferramentas ligar e o formato da resposta em cada parada.
- **criar-carrossel**: ganchos por família, oito estruturas tela por tela, legendas e stories.
- **criar-reel-de-servico**: roteiros por tipo de serviço e a lista do que pedir para filmar.
- **criar-reel-de-sites**: quatro formatos, a dor de cada cliente, aberturas e encerramentos.
- **criar-orcamento**: escopos por serviço, condições e mensagens de negociação.
- **atualizar-portfolio**: perguntas, estrutura da página e pedido de depoimento.
- **criar-narracao**: duração por palavras, números e siglas, pausas e modelos de texto.
- **gravar-site**: percursos por tipo de site, tempos de pausa e solução de erros.
- **criar-video-infantil**: miniroteiros, movimento e pedido de autorização de imagem.
- **criar-letra-no-telao**: tabela de tempos por andamento e cuidados do dia.
- **conectar-dominio**: causa por sintoma e mensagens prontas para o cliente.

## 1.5.0 (24/12/2026)

- **criar-contrato** ficou completa:
  - 26 cláusulas prontas, com a pergunta a fazer, as opções e o limite da lei, e quais usar em cada serviço;
  - gerador de PDF que confere CPF, CNPJ, soma das parcelas, datas e espaço em branco, e escreve os valores por extenso;
  - termo de entrega, aditivo e distrato, além do contrato, com um exemplo fictício de cada;
  - revisão de contrato recebido e passo a passo da assinatura pelo gov.br.

## 1.4.0 (24/12/2026)

Todas as skills mudaram de nome e agora começam pelo que fazem. Quem copiou uma pasta precisa apagar a antiga.

| Antes | Agora |
| --- | --- |
| carrossel-instagram | **criar-carrossel** |
| contrato-de-servico | **criar-contrato** |
| proposta-comercial-pdf | **criar-orcamento** |
| dominio-na-vercel | **conectar-dominio** |
| narracao-elevenlabs | **criar-narracao** |
| projeto-no-portfolio | **atualizar-portfolio** |
| reel-de-portfolio | **criar-reel-de-sites** |
| reel-de-servico | **criar-reel-de-servico** |
| video-animado-infantil | **criar-video-infantil** |
| video-letra-telao | **criar-letra-no-telao** |
| video-tour-do-site | **gravar-site** |

O que melhorou:

- **criar-orcamento**: valor na moeda do cliente, com o campo `moeda`; cotação e validade nas condições.
- **gravar-site**: tamanho da tela no roteiro, `ocultar` para aviso de cookies e as ações `topo` e `escolher`.
- **criar-narracao**: `narrar.py legenda` cria a legenda em SRT, sem gastar créditos.
- **criar-letra-no-telao**: `--folha` mostra todas as telas antes do vídeo, e tempo errado para com aviso.
- **criar-carrossel**: story com texto embaixo dos botões do Instagram é recusado; texto alternativo e um link por peça.
- **criar-video-infantil**: retrospectiva com fotos da turma.
- **criar-reel-de-servico** e **criar-video-infantil**: o volume do áudio sai ajustado.
- **criar-reel-de-servico**: legenda na tela e cuidado com o que identifica o cliente.
- **criar-reel-de-sites**: a copy começa pela dor de quem compra.
- **atualizar-portfolio**: mensagem pronta para pedir autorização ao cliente.
- **conectar-dominio**: protege o e-mail, guarda como desfazer e avisa o vencimento.

## 1.3.0 (24/12/2026)

- **contrato-de-servico** (nova): saiu da skill de proposta. Pergunta e explica a parte jurídica antes de escrever, sem inventar cláusula.
- **proposta-comercial-pdf**: fica só com orçamento e proposta.

## 1.2.0 (24/12/2026)

- A página abre com o carrossel, um começo em 1 minuto e o mesmo pedido feito sem e com a skill.
- **reel-de-servico**: exemplo com som e um modelo de reel feito de fotos.
- **video-animado-infantil**: exemplo com som, personagens prontos para reaproveitar e um script que grava a cena.
- **carrossel-instagram**: exemplo com fotos reais; aceita “faça tudo de uma vez”; só descreve o que a foto mostra; a exportação não recusa mais foto maior que a tela, e os arquivos saem como `01.jpg`, `02.jpg`.
- **narracao-elevenlabs**: a busca de vozes agora entende português, como `feminina brasileira`.

## 1.1.0 (24/12/2026)

Correções que saíram de testar sete skills com pedidos de verdade.

- **proposta-comercial-pdf**: a imagem do trabalho virou opcional (sem ela, o orçamento sai em uma página), e o modelo não promete mais revisões que ninguém confirmou.
- **video-letra-telao**: um verso não se mistura mais com o outro na tela, e o áudio é procurado na pasta do roteiro.
- **video-tour-do-site**: o cursor já aparece no lugar certo desde o primeiro quadro.
- **narracao-elevenlabs**: sem chave, a skill já oferece o caminho pelo site da ElevenLabs.
- **carrossel-instagram**: roteiro para quem vende produto.
- **Todas**: as perguntas do começo ficaram mais claras.
- Demonstrações em movimento, versão em inglês e testes em `evals/`.

## 1.0.0 (24/12/2026)

Primeira versão, com 10 skills.
