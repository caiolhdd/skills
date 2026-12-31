---
name: criar-reel-de-sites
description: "Cria reel que mostra projetos digitais do portfólio funcionando na tela, com copy, narração, capa e legenda. Use em 'reel do portfólio', 'mostre meus projetos em vídeo'."
---

# Reel de portfólio

Mostra projetos reais funcionando, para quem assiste querer um também. A ordem que evita retrabalho é copy, prévia sem som, narração e vídeo final, com uma aprovação em cada parada.

Para o vídeo de um serviço feito (limpeza, reforma), use `criar-reel-de-servico`.

## Perguntar antes de começar

**Só comece com:**
1. Qual é a ideia: mostrar o conjunto, apresentar as pessoas por trás ou contar um caso só. São vídeos diferentes.
2. Quais projetos podem aparecer. Só entra o que o cliente autorizou.

**O que não for dito, assuma e avise:**
| O quê | Padrão |
| --- | --- |
| Tela | Versão de computador, em vídeo vertical 1080×1920 |
| Duração | De 30 a 40 s |
| Pessoas | Nome e produto, sem foto. Foto só com autorização dela |
| Voz | Natural, em português |

**Antes de criar:** faça as cinco checagens de `antes-de-criar.md` (norte, ramo, dor, público inteiro e tom) e abra a primeira resposta com a frase do norte. Aqui, os projetos escolhidos mostram ramos diferentes. Se todos forem do mesmo, avise e pergunte se é foco.

## Referências, ferramentas e resposta

- **Referências:** abra cada site e use antes de escrever. Anote numa tabela `projeto | ação que só ele tem | onde fica na página`. Se a pessoa mandar um reel de que gosta, diga se o que agrada é o ritmo, a abertura ou o visual.
- **Ferramentas:** navegador para achar as ações e os seletores; mensagens ou depoimentos do cliente, se a pessoa liberar, para tirar a dor com as palavras de quem comprou.
- **Resposta na primeira parada:** a dor, a promessa e a prova em uma linha cada, a tabela das cenas e as duas aberturas alternativas.

## 1. Copy, e parar

Em `roteiros.md` estão os quatro formatos, a dor por tipo de cliente, aberturas, encerramentos e legenda.

Antes de escrever, responda em uma linha cada: que dor tem quem vai comprar, por que resolveria com você e o que ganha. A abertura sai dessa dor.

Abra cada projeto e escolha uma coisa que só ele faz. Mande numa tabela: projeto, o que aparece, texto na tela, fala. Junte a legenda e duas aberturas alternativas. **Não grave antes do ok.**

- Evite contar clientes. Um número pequeno diminui; mostre que existe um portfólio.
- Uma fala curta por projeto, com a ação que se vê: "Esse deixa ler um capítulo antes de comprar."
- Mostre a coisa funcionando em vez de dizer que funciona. O mérito da obra é do cliente; o seu é o site.
- O fim faz um pedido só e retoma o vídeo. Quando der, a última imagem emenda na primeira.
- **Leia a tabela sem a coluna da fala.** Só com imagem e texto, dá para entender o que cada site faz? Muita gente assiste sem som.
- Diga em uma linha quem mandaria o vídeo para quem, e por quê. "Uma autora manda para outra autora" é bom; "todo mundo" não é resposta.
- Passe tudo por `revisar-texto.md`.

## 2. Prévia sem som, e parar

Os scripts ficam em `scripts/`, na pasta desta skill (`${CLAUDE_SKILL_DIR}`), e precisam de Node, Playwright e ffmpeg. A narração usa Python 3.9 ou mais novo.

1. Copie `exemplo/roteiro.json`. Ali ficam marca, cores, textos, falas, câmera e o que filmar em cada site.
2. `node scripts/gravar-cenas.js roteiro.json cenas/` grava os sites. Por padrão, cliques ficam bloqueados. Para autorizar um clique, a ação precisa ser um link `<a>` interno, sem formulário, sem `onclick` e sem abrir nova janela, e declarar `permitirCliqueInterno: true`. O script bloqueia navegações para outros domínios e submissões por navegação. Não use links que acionem operações transacionais ou alterem dados.
3. `node scripts/montar.js --quadros 1,5,10 roteiro.json cenas/ quadros.jpg` mostra alguns quadros. Olhe antes de seguir.
4. `node scripts/montar.js roteiro.json cenas/ previa.mp4` monta a prévia.

Antes de mostrar, confira nos quadros: a primeira imagem já tem site e texto, nenhum produto ou rosto cortado, nada importante na base nem na lateral direita, onde ficam os botões.

Entregue dizendo que ainda está sem som e pergunte do visual.

## 3. Narração

A chave da ElevenLabs fica na variável de ambiente `ELEVENLABS_API_KEY`. Nunca peça a chave na conversa.

1. Ponha o id da voz em `voz.id`, no roteiro. Para escolher, liste com `python3 scripts/narrar.py vozes` e mande a mesma fala em duas ou três, com `amostras`.
2. `python3 scripts/narrar.py gerar roteiro.json falas/` grava tudo numa tomada só e separa uma fala por cena. Frase a frase sai picotado.
3. `node scripts/montar.js roteiro.json cenas/ reel.mp4 falas/` ajusta cada cena à fala.
4. `node scripts/capa.js roteiro.json cenas/ capa.jpg` faz a capa.

Se a chave ou a rede faltar, a pessoa pode gerar o áudio no site da ElevenLabs e anexar: `python3 scripts/narrar.py cortar audio.mp3 roteiro.json falas/` divide pelas pausas.

Transcreva com `python3 scripts/narrar.py conferir falas/tomada.mp3` e compare os nomes próprios. Diga em que segundo está o nome duvidoso, para a pessoa ouvir.

## 4. Entregar e publicar

- Entregue o mp4, a capa e a legenda pronta, com 5 hashtags. Guarde o `roteiro.json` e a pasta `cenas/`: trocar um projeto depois é regravar uma cena, não o vídeo.
- Áudio em alta se põe dentro do app, na hora de postar.
- Se a copy mudou, diga qual arquivo antigo não deve ser postado.
- Publique só com o ok **para aquele vídeo**. O ok de um não vale para o outro.
- Avise que a voz é gerada por IA e pergunte se a pessoa quer o rótulo da rede.
