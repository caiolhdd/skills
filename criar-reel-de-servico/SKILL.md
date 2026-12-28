---
name: criar-reel-de-servico
description: "Cria reel vertical com vídeos e fotos reais de um serviço feito, com roteiro, narração, capa e legenda. Use em 'faça um reel', 'vídeo pro Instagram', 'mídias do atendimento no Drive'."
---

# Reel de serviço

Para mostrar projetos digitais, use `criar-reel-de-sites`.

Um bom reel de serviço abre com o trabalho acontecendo, vende uma ideia e termina num pedido. O retrabalho vem de gerar o vídeo antes de aprovar roteiro, quadros e voz.

## Perguntar antes de começar

**Só comece com:**
1. Qual cliente.
2. Os vídeos e as fotos do atendimento, em original. Print e vídeo reenviado perdem qualidade.
3. O pedido do fim: orçamento por foto, link, visita.

**Pergunte na mesma mensagem, sem travar o trabalho:** logo em PNG sem fundo, se alguém pode aparecer, se o cliente deixou mostrar a casa ou o objeto dele e um reel de que a pessoa goste.

**O que não for dito, assuma e avise:** 1080×1920, de 20 a 23 s, narração em português, sem rosto, WhatsApp no fim.

Se houver memória ou arquivos do projeto sobre o cliente, leia antes: voz, cores e o que foi reprovado. Se a pessoa citar uma pasta do Drive e ele estiver conectado, procure lá.

Faltou o "antes"? Não simule: conte o processo e feche no resultado. Se o "depois" está molhado, peça uma foto seca.

**Antes de criar:** faça as cinco checagens de `antes-de-criar.md` (norte, ramo, dor, público inteiro e tom) e abra a primeira resposta com a frase do norte. Aqui, a dor aparece nos dois primeiros segundos: o incômodo de quem precisa do serviço, não a máquina.

## Referências, ferramentas e resposta

- **Referências:** numa tabela, `arquivo | o que mostra | melhor trecho | uso`. Do reel que a pessoa gosta, anote o tempo até a primeira ação, quantos cortes há e como termina, e diga o que vai aproveitar.
- **Ferramentas:** Drive para os originais; ffmpeg para tirar quadros e ver o vídeo inteiro antes de opinar; `criar-narracao` para voz e legenda.
- **Resposta na primeira parada:** a tabela das mídias, os três ângulos, o roteiro do recomendado e uma pergunta só: "sigo com este?".

## 1. Analisar as mídias

Olhe cada arquivo, inclusive quadros dos vídeos. Anote o que mostra, o melhor trecho em segundos e o que não serve. Diga o que a imagem prova de verdade: tecido molhado parece mais escuro e não é "a cor voltando".

## 2. Aprovar antes de gerar

Mande numa mensagem só e espere o ok:

1. **Três ângulos**, em uma frase cada, com o quadro principal.
2. **Roteiro** do ângulo recomendado, em tabela: cena, trecho, texto na tela, fala.
3. **Duas ou três amostras de voz** com a primeira frase.

### Roteiro

**Escreva primeiro a versão sem som.** Só imagem e texto na tela: se a história não se entende assim, a fala não salva. Depois responda em uma linha: **quem mandaria este vídeo para quem, e por quê?** Sem resposta, o ângulo ainda não é bom.

Em `roteiros.md` há modelos por tipo de serviço, ganchos, capa e a lista do que pedir para filmar. Se o material ainda não existe, mande essa lista primeiro.

- 0 a 2 s: gancho nos três lugares ao mesmo tempo: a imagem já em movimento, o texto na tela e a fala, os três sobre a mesma coisa. O que ele promete o vídeo mostra. O trabalho aparece no primeiro quadro.
- Meio: a imagem muda a cada frase e cada fala combina com o que se vê.
- Virada: o resultado em tela cheia, com ANTES e DEPOIS quando houver.
- Fim: um pedido só, que retoma uma palavra do gancho. Quando der, a última imagem emenda na primeira, e quem assiste vê de novo sem perceber.
- Texto na tela com até 6 palavras, dentro da área livre do Instagram (y de 230 a 1440).

Passe fala, texto da tela e legenda por `revisar-texto.md`.

O texto tem que vender. "A extratora lava o veludo" só descreve. "Pensando em trocar de sofá? Olha isso antes." fala com quem compra.

## 3. Gerar

- Para a voz, use a skill `criar-narracao`, se estiver instalada.
- Gere a voz primeiro e monte as cenas pela duração real de cada frase, com uma pausa entre elas.
- Voz natural, um pouco mais lenta, gravada numa tomada só. Evite voz de locutor de rede social.
- Reel de fotos: parta de `exemplo/reel.html` e grave com `node scripts/gravar-cena.js reel.html reel.mp4 narracao.mp3` (o caminho é a partir da pasta desta skill, `${CLAUDE_SKILL_DIR}`). Com `--quadros 0,5,12` antes do arquivo, sai uma folha para conferir. Vídeos: corte e junte com ffmpeg.
- Corte seco ou movimento de câmera. Efeito que volta à cena anterior parece travamento.
- Logo sem fundo. Sem caixa colorida atrás de texto, sem lupa, código de cor ou explicação técnica.
- Legenda no vídeo, porque muita gente assiste sem som. Com a `criar-narracao`, ela sai de `narrar.py legenda`; uma ou duas linhas, dentro da área livre. Para o estilo de poucas palavras por vez, veja "Legenda na tela" em `roteiros.md`.
- Esconda placa de carro, número de casa, documento e rosto de quem não autorizou.
- Música, se houver, fica bem abaixo da voz (12 a 18 dB) e só com direito de uso. Áudio em alta se põe dentro do app, na hora de postar: deixe o vídeo pronto sem ele.
- Confira alguns quadros antes do render final e transcreva o áudio para ver se a fala saiu certa.

## 4. Entregar

- O mp4 solto, a capa 1080×1920 (o que importa dentro do corte 3:4 da grade) e a legenda pronta para copiar.
- A pasta do projeto, com o roteiro e o comando que gera o vídeo, para corrigir uma cena sem recomeçar.
- Legenda: gancho com a palavra que a pessoa digitaria na busca, o que aparece na imagem, um pedido e 5 hashtags.
- Não invente preço, prazo, garantia nem depoimento.
- Material com marca d'água de outro aplicativo volta para a pessoa: peça o original.
- Voz gerada por IA: diga antes de postar e pergunte se a pessoa quer o rótulo da rede.
- Publicar só com o ok para aquele post.

No fim, diga o que foi aprovado e reprovado, com o motivo, para a pessoa guardar ou para a memória do projeto.
