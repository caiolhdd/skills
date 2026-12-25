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
2. Rode `node scripts/gravar-tour.js roteiro.json saida.mp4`. Se um passo falhar, o erro diz qual é.
3. Tire quadros e olhe: `ffmpeg -i saida.mp4 -vf "fps=1/3,scale=480:-1,tile=4x4" -frames:v 1 quadros.jpg`. Em vídeo de até 20 s, use `fps=1`.

## Conferir antes de entregar

- O topo aparece carregado, sem foto em branco.
- Nenhuma coluna vazia na largura gravada. Uma página boa no notebook pode ficar com buracos em 1920.
- O cursor e os cliques fazem sentido para quem nunca viu o site.
- Todo pedido do cliente aparece.
- Os dados digitados são fictícios. O roteiro nunca conclui compra real nem envia mensagem de verdade.
- O fim para na ação principal do site ou de volta ao topo.

Entregue o mp4 solto, com a duração e o que ele mostra em uma linha. Se o site mudar depois, regrave com o mesmo roteiro.
