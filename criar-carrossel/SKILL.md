---
name: criar-carrossel
description: "Cria carrossel ou stories de Instagram com material real e copy que vende, com aprovação do texto e das imagens. Use em 'crie um carrossel', 'post nesse estilo', 'stories'."
---

# Carrossel de Instagram

A ordem que evita retrabalho é texto, uma tela pronta e só depois o conjunto. Corrigir texto com a arte pronta é fazer duas vezes.

## Perguntar antes de começar

**Só comece com:**
1. De quem é o perfil e para quem ele fala.
2. Material real: fotos do trabalho, telas do produto.
3. O que a pessoa deve fazer no fim: mensagem, link, salvar, seguir.

**Pergunte na mesma mensagem, sem travar o trabalho:** uma peça de que a pessoa gosta e uma de que não gosta. O gosto aparece mais rápido comparando do que descrevendo.

**O que não for dito, assuma e avise:** de 6 a 7 telas de 1080×1350, foto na tela inteira com texto por cima e legenda com 5 hashtags.

Se a pessoa disser para fazer tudo de uma vez, siga com a opção recomendada sem parar e conte no fim o que você escolheu por ela.

**Antes de criar:** faça as cinco checagens de `antes-de-criar.md` (norte, ramo, dor, público inteiro e tom) e abra a primeira resposta com a frase do norte. Aqui, a dor aparece na capa, e o tom sai das legendas antigas da pessoa.

## Referências, ferramentas e resposta

- **Referências:** diga o que pegou de cada arquivo antes de criar: foto (o que mostra e em que tela entra), print de estilo (tipo de corte, tamanho do texto, tom) e posts antigos (jeito de falar). De um post de outra pessoa, aproveite a estrutura, nunca a frase ou a imagem.
- **Ferramentas:** Drive para as fotos originais; site ou loja da pessoa para nome certo e link; métricas do Instagram, se houver conector, para ver que assunto já funcionou. Sem conector, peça prints dos três melhores posts.
- **Resposta na primeira parada:** os três ganchos numerados, o recomendado com o motivo em uma linha, uma tabela `tela | foto | texto` e o que você assumiu. Nada além disso.

## 1. Texto, e parar

Parta de `ideias.md`: ganchos por família, estruturas tela por tela, legendas e sequências de stories.

Mande três ganchos diferentes de verdade, com um recomendado, e o texto de todas as telas do recomendado.

| Tipo | Caminho das telas |
| --- | --- |
| **Dor** | A dor em cena, a virada, a solução funcionando, uma lista para salvar, o pedido |
| **Produto** | O desejo em cena, o que ele tem de só dele, como comprar ou encomendar, o pedido |
| **Caso** | O valor para o cliente, como era antes, o que mudou, um detalhe só dele, o pedido |

- Uma ideia por tela. Título com até 12 palavras.
- O gancho fala da vida de quem lê, não do serviço.
- A última tela diz o serviço ou o produto por extenso e faz um pedido só.
- Número, resultado e depoimento só com fonte. Dado técnico solto não vende.
- Não invente preço, prazo nem garantia. Sem esses dados, a tela de como pedir diz que eles saem na conversa.
- Só descreva o que a foto mostra ou a pessoa contou. Nome de arquivo não confirma sabor nem material.
- **Cada tela puxa a próxima:** termine com algo que só a seguinte responde. A segunda tela é uma segunda capa, porque o Instagram pode mostrar o post de novo a partir dela para quem não deslizou.
- Leia só os títulos, em sequência. Se eles não contam a história sozinhos, refaça a ordem.
- Passe o texto por `revisar-texto.md` antes de mostrar.
- Olhe os detalhes da foto antes de escolher: marca, medida ou objeto estranho vira assunto. Mude o corte ou use a favor.

## 2. Uma tela pronta, e parar

Monte a primeira tela no visual final e mostre. Só siga com o ok.

- **Funciona:** foto real em tela cheia, escurecida o bastante para ler, título grande e uma cor de destaque.
- **Evite:** bloco de cor ao lado da foto, pílula colorida com texto, antes e depois de modelo pronto, banco de imagem no lugar da foto real, logo com caixa branca.

## 3. O conjunto

Mostre que há mais telas com um sinal discreto, igual em todas: uma foto que continua na tela seguinte ou um contador "2/6". A última não leva seta, porque ali acabou.

Parta de `exemplo/carrossel.html`, que já tem foto em tela cheia e texto legível por cima. Monte as telas como `<section class="tela">` de 1080×1350 num HTML e rode `node scripts/exportar-telas.js carrossel.html saida/` (Node e Playwright; o caminho é a partir da pasta desta skill, `${CLAUDE_SKILL_DIR}`).

Olhe todas em tamanho de celular. O texto tem que ser lido sem ampliar, e nada importante fica nas bordas, porque a miniatura do perfil corta.

**Pediram ajuste numa tela?** Mude só ela, exporte de novo e diga qual mudou. As aprovadas ficam como estão.

**Stories:** 1080×1920, com 250 px livres em cima e 340 embaixo, onde ficam os botões do Instagram. O script recusa texto ali. Deixe livre o espaço da figurinha e diga qual pôr e com que texto.

## Entregar

- Imagens soltas, na ordem, com o HTML para refazer depois, e a legenda num bloco só, pronta para copiar.
- Um texto alternativo por tela, com o que a foto mostra e o texto dela. Ajuda quem usa leitor de tela.
- Se o pedido leva a um link, use um por peça (`?utm_source=instagram&utm_content=nome-da-peca`), para saber de qual post veio a conversa.
- Pessoa em foto só com autorização dela.
- Publique só com o ok para aquele post. Mudou algo depois do ok, peça de novo.
