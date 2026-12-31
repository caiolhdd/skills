---
name: gravar-site
description: "Grava vídeo de tour de um site no computador, com cursor, rolagem e cliques, para mandar ao cliente. Use em 'faça o vídeo do site', 'mostre o site em vídeo', 'vídeo clicando nas coisas'."
---

# Vídeo de tour do site

O vídeo mostra o site inteiro funcionando na **tela do computador**. Grave a versão de celular só se a pessoa pedir.

## Perguntar antes de começar

**Só comece com:** o link do site, já na versão que o cliente vai ver. Se a página ainda não foi aprovada por quem pediu, mostre e espere o ok: cada mudança obriga a gravar de novo.

**O que não for dito, assuma e avise:**
| O quê | Padrão |
| --- | --- |
| Tela | Computador, 1440×900. Use 1920×1080 se o vídeo for para tela grande |
| Conteúdo | O site inteiro, passando por tudo que o cliente pediu |
| Duração | O que o site precisar, em geral de 40 a 90 s |
| Som | Sem narração |

Se o cliente fez pedidos em prints ou mensagens, liste-os: cada um precisa aparecer no vídeo.

## Referências, ferramentas e resposta

- **Referências:** dos prints e mensagens do cliente, monte `pedido | em que passo aparece`. Pedido sem passo volta como pergunta. Se houver um vídeo anterior aprovado, siga o ritmo e a duração dele.
- **Ferramentas:** navegador para percorrer o site antes e achar os seletores; ffmpeg para olhar os quadros.
- **Resposta antes de gravar:** o percurso em até 8 linhas, a duração estimada e onde o vídeo para. Se a pessoa já pediu o vídeo direto, grave e mande o percurso junto.

## A ordem conta uma história

1. **Chegada:** o topo carregado, tempo de ler o título.
2. **Contexto:** o que existe ali, sem clicar em tudo.
3. **A ação principal,** inteira e sem pressa. É o motivo do vídeo.
4. **Uma variação:** outro filtro, outro produto, para mostrar que não é encenação.
5. **Resultado:** a tela que prova que deu certo, parada por 2 s.

Em sistema, leve o cursor até os números que mudaram, com `mostrar`: o olho de quem assiste vai atrás dele.

## Gravar

O gravador é `scripts/gravar-tour.js` e precisa de Node, Playwright e ffmpeg. O caminho é a partir da pasta desta skill (`${CLAUDE_SKILL_DIR}`). Há um exemplo pronto em `exemplo/`.

1. Escreva o `roteiro.json`. Em `roteiros.md` há percursos por tipo de site, tempos de pausa, dicas de seletor e solução de erros:

```json
{
  "url": "https://exemplo.com.br",
  "tela": { "largura": 1920, "altura": 1080 },
  "passos": [
    { "acao": "esperar", "ms": 1000 },
    { "acao": "clicar", "seletor": "nav a[href='#livros']" },
    { "acao": "mostrar", "seletor": "#livros img" },
    { "acao": "rolar", "px": 900, "ms": 1800 },
    { "acao": "digitar", "seletor": "#nome", "texto": "Maria Exemplo", "pausa": 1200 },
    { "acao": "topo" }
  ]
}
```

   - `url` aceita um site no ar ou um arquivo HTML ao lado do roteiro.
   - `tela` é opcional.
   - `ocultar` é opcional: lista de seletores que somem da gravação, como `["#cookies", ".balao-do-chat"]`. Não esconda defeito do site.
   - `mostrar` rola até o elemento e leva o cursor. `clicar`, `digitar` e `escolher` fazem isso antes de agir.
   - `escolher` marca um item de lista: `{ "acao": "escolher", "seletor": "#estado", "opcao": "RJ" }`. `topo` volta ao começo da página.
   - `pausa` é o tempo parado depois do passo, em ms (padrão 900). Dê mais tempo onde há texto para ler.
   - `legenda`, em qualquer passo, escreve uma frase na parte de baixo da tela até o próximo passo com `legenda`. Vazia (`""`), some. Use quando o vídeo vai sem ninguém explicando: até 8 palavras, dizendo o que o visitante ganha, não onde você clicou.
2. **Ensaie:** `node scripts/gravar-tour.js --ensaio roteiro.json passos.jpg`. Ele passa por tudo depressa, sem gravar, lista **todos** os passos com erro de uma vez, com o que estava visível na hora, e entrega uma foto de cada passo. O ensaio não clica nem digita, então o que só aparece depois de um clique sai como "sem conferir". Para conferir isso também, use `--ensaio --interagir`: ele clica e digita, mas não sai do site e barra envio de dados (não cobre pedido GET que muda dados nem WebSocket). Corrija até sair "todos certos".
3. Grave: `node scripts/gravar-tour.js roteiro.json saida.mp4`.
4. Tire quadros e olhe: `ffmpeg -i saida.mp4 -vf "fps=1/3,scale=480:-1,tile=4x4" -frames:v 1 quadros.jpg`. Em vídeo de até 20 s, use `fps=1`.

## Conferir antes de entregar

- O topo aparece carregado, sem foto em branco.
- Nenhuma coluna vazia na largura gravada. Uma página boa no notebook pode ficar com buracos em 1920.
- O cursor e os cliques fazem sentido para quem nunca viu o site.
- Todo pedido do cliente aparece.
- Assista uma vez sem parar. Onde você quis pular, corte ou encurte a `pausa`.
- Os dados digitados são fictícios. A gravação clica de verdade e não tem bloqueio: o roteiro nunca conclui compra real nem envia mensagem.
- O fim para na ação principal do site ou de volta ao topo.

Pediram um GIF, para e-mail ou README? Só de um trecho curto: `ffmpeg -ss 5 -t 6 -i saida.mp4 -vf "fps=12,scale=800:-1,split[a][b];[a]palettegen[p];[b][p]paletteuse" trecho.gif`.

Entregue o mp4 solto, com a duração e o que ele mostra em uma linha. Se o site mudar depois, regrave com o mesmo roteiro.
