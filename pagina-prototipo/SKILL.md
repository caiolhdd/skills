---
name: pagina-prototipo
description: "Cria a página de alguém a partir do perfil, para aprovar e virar vídeo de apresentação. Use em 'crie uma página pra esse perfil', 'monte um protótipo pra ela', 'mostre como ficaria o site'."
---

# Página-protótipo

Mostra à pessoa como ficaria o site dela, com o conteúdo que ela já publica. O que mais volta para refazer é página montada com pouca pesquisa e vídeo gravado antes da aprovação.

## Perguntar antes de começar

**Só comece com:** o perfil ou o nome completo da pessoa e o que ela vende. O Instagram costuma bloquear a leitura automática: peça prints da bio, do link da bio e de alguns posts.

**Pergunte na mesma mensagem, sem travar o trabalho:** uma página de que quem pediu gosta, para servir de referência.

**O que não for dito, assuma e avise:**
| O quê | Padrão |
| --- | --- |
| Entrega para a pessoa | Vídeo da página em uso no computador. O código fica com quem pediu |
| Arquivo | Um HTML só, com imagens embutidas |
| Crédito de quem fez | Não aparece na página |
| Língua e moeda | As da pessoa. Em Portugal, português de lá, euros e código postal |

## 1. Pesquisar

Procure nesta ordem: prints, link da bio, editora ou lojas, site, YouTube e busca pelo nome com o título do trabalho. No Linktree, os links e a foto também estão no JSON `__NEXT_DATA__` da página.

Anote cada fato com a fonte: história, trabalhos, temas de que ela fala, onde vende, agenda, imagens e cores.

- Homônimo é comum. Confirme que o livro, a cidade ou a foto batem antes de usar.
- Se ela já tem site, avise antes de montar: a conversa muda de "crie um" para "o que falta no seu".
- Se o material for pouco, diga o que falta e peça. Não complete com texto genérico.

## 2. Planejar as seções

Cada seção responde uma pergunta que a anterior não respondeu. Nada se repete, nem texto nem imagem.

| Seção | Pergunta |
| --- | --- |
| Topo | Quem é e o que oferece de principal? |
| Trabalho | O que tem nele que só ele tem? |
| Pessoa | Por que ela faz isso e sobre o que pode falar? |
| Outros trabalhos | Por onde começo? |
| Compra ou contato | Como faço o pedido? |
| Agenda ou convite | Onde encontro ou como chamo? |

Compare a lista, seção por seção, com a página de referência. O que ela oferece e a sua não oferece entra, ou tem um motivo para ficar de fora.

**Compra completa:** quantidade, presente ou dedicatória, entrega pelo CEP, dados, total e pagamento. Se a venda é por conversa, o formulário mostra a mensagem se montando enquanto a pessoa preenche.

## 3. Montar

**Conteúdo**
- Nunca invente fato, sinopse, preço, prazo, número ou depoimento.
- Dado que falta vira marcador neutro, como `R$ 00,00` ou `000 páginas`. "Falta o preço" escrito na página soa como cobrança; a lista do que falta vai na sua resposta.

**Visual**
- Cores e letras saem da capa, da marca ou dos posts da pessoa.
- Um efeito principal ligado ao tema, como o livro que abre ou a foto que se revela. Vários efeitos soltos competem entre si.
- Respeite `prefers-reduced-motion` e o uso pelo teclado.

**O que dá cara de página feita por IA, e por isso volta:** degradê em texto, brilho colorido em botão, pílulas, rótulo pequeno em cima de cada título, fileira de três cartões ou três números iguais, círculos 1-2-3, tudo com canto muito redondo e o mesmo espaço entre todas as seções. Prefira botão reto de cor sólida, uma cor de destaque, linhas finas no lugar de caixas e blocos de tamanhos diferentes.

## 4. Conferir e parar

Tire fotos da página inteira em 1920×1080 e em 390×844 e olhe cada uma:

- Coluna vazia ao lado de texto curto na tela grande é o defeito mais comum.
- Imagem com `width` e `height` no HTML precisa de `height: auto` no CSS, senão estica.
- Sem rolagem lateral, sem foto em branco e sem erro no console.
- Clique em tudo: abas, formulário, menu.

Mostre a página por um link privado ou por imagens, com a lista de dados que faltam. **Não grave o vídeo antes do ok.** Cada mudança na página obriga a gravar de novo.

## 5. Gravar e entregar

Use a skill `video-tour-do-site` com `"tela": { "largura": 1920, "altura": 1080 }`: passe pela página inteira, use o efeito principal, preencha a compra com dados de exemplo e volte ao topo. Sem ela, grave a tela com o navegador, no mesmo percurso.

Entregue o mp4 solto, com a duração e uma mensagem curta para mandar junto. A página usa nome, foto e obra de outra pessoa: não publique nem divulgue antes de ela aprovar.
