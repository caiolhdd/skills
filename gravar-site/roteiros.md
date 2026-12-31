# Roteiros por tipo de site

Troque os seletores pelos do site. A ordem conta a visita de um cliente, não a do menu.

## O que mostrar

| Site | Percurso | Momento principal |
| --- | --- | --- |
| Livro ou autor | Topo, livro, sinopse, autor, pedido preenchido | A mensagem ou o pagamento pronto |
| Restaurante | Topo, categoria, prato, carrinho, entrega | O pedido somando |
| Loja | Vitrine, filtro, produto, variação, carrinho | O filtro mudando a lista |
| Clínica ou salão | Serviços, profissional, horário, confirmação | O horário escolhido |
| Escola | Turmas, estrutura, mapa, visita | O formulário de visita |
| Portfólio | Capa, projeto aberto, detalhe, contato | O projeto em tela cheia |
| Sistema | Entrada, lista, ficha, mudança, resultado | O dado que muda em outra tela |

Em sistema, use dados fictícios. Nome, telefone e valor de cliente real não aparecem.

## Loja ou livro

```json
{
  "url": "https://exemplo.com.br",
  "tela": { "largura": 1920, "altura": 1080 },
  "ocultar": ["#cookies"],
  "passos": [
    { "acao": "esperar", "ms": 1500 },
    { "acao": "mostrar", "seletor": "h1", "pausa": 1500 },
    { "acao": "clicar", "seletor": "nav a[href='#livro']", "pausa": 1500 },
    { "acao": "mostrar", "seletor": "#livro .sinopse", "pausa": 3000 },
    { "acao": "clicar", "seletor": "#livro .comprar", "pausa": 1200 },
    { "acao": "digitar", "seletor": "#nome", "texto": "Maria Exemplo", "pausa": 500 },
    { "acao": "digitar", "seletor": "#cep", "texto": "00000-000", "pausa": 800 },
    { "acao": "mostrar", "seletor": "#total", "pausa": 2000 },
    { "acao": "topo", "pausa": 1500 }
  ]
}
```

## Agendamento

```json
{
  "url": "https://exemplo.com.br",
  "passos": [
    { "acao": "esperar", "ms": 1500 },
    { "acao": "clicar", "seletor": "text=Agendar", "pausa": 1200 },
    { "acao": "escolher", "seletor": "#servico", "opcao": "Corte", "pausa": 1000 },
    { "acao": "clicar", "seletor": ".dia:not(.lotado)", "pausa": 1000 },
    { "acao": "clicar", "seletor": ".hora:not([disabled])", "pausa": 1500 },
    { "acao": "digitar", "seletor": "#nome", "texto": "João Exemplo", "pausa": 1500 }
  ]
}
```

Pare antes do botão que envia. Num site de teste, pode concluir.

## Achar o seletor

- Prefira `id`, `name` e texto visível: `text=Comprar`, `button:has-text('Enviar')`.
- Classe com letras aleatórias, como `.css-1x2y3z`, muda na próxima publicação.
- Vários iguais? O roteiro usa o primeiro. Seja específico: `#livros article:nth-child(2) button`.
- Precisa abrir um menu antes? Ponha o clique do menu como passo anterior.

**Para `ocultar`:** aviso de cookies, balão de conversa, pop-up de e-mail e barra de promoção vencida. Ache o elemento de fora, não só o texto.

## Ritmo

| Momento | `pausa` |
| --- | --- |
| Título curto | 1200 |
| Parágrafo de 3 linhas | 3000 |
| Foto importante | 1500 a 2000 |
| Entre campos do formulário | 400 a 600 |
| Total, confirmação | 2000 |

Rolagem de uma tela inteira: `"px": 900, "ms": 1800`. Mais rápido que isso, ninguém lê.

## Legendas que ajudam

| Descreve o clique | Diz o que a pessoa ganha |
| --- | --- |
| "Clicando em Filtros" | "Ache o livro pelo assunto" |
| "Página de contato" | "O pedido já vai escrito no WhatsApp" |
| "Painel administrativo" | "Você muda o preço em dois toques" |

Uma legenda por ideia, de 4 a 6 no vídeo. Se o texto da página já diz, não repita.

## Quando dá errado

O ensaio (`--ensaio`) mostra o que estava visível quando o passo falhou: quase sempre o seletor certo está naquela lista.

| Sintoma | Causa comum | Solução |
| --- | --- | --- |
| Passo com erro de tempo (`Timeout`) | Está dentro de aba ou menu fechado | Clicar para abrir antes |
| Passo "sem conferir" no ensaio | Depende de um clique, e o ensaio não clica | Rodar com `--ensaio --interagir` |
| Foto em branco | Carrega só ao rolar | `mostrar` a foto e `esperar` 800 |
| Animação já terminou | Rodou antes da gravação | Rolar até ela com calma ou recarregar a seção |
| Clique abriu outra aba | O link tem `target="_blank"` | Mostrar o botão sem clicar |
| Site bloqueia o navegador | Proteção contra robô | Gravar uma prévia ou a versão local |

## Mensagens para mandar com o vídeo

**Prévia para aprovar**
> Oi, [nome]! Gravei o site em uso para você ver do jeito que o visitante vê. Os dados do formulário são de exemplo. Me diz o que quer mudar: se puder, com o minuto do vídeo.

**Entrega**
> Oi, [nome]! O site está no ar: [link]. O vídeo mostra como fazer [ação principal]. Se for divulgar, pode usar o vídeo nos seus stories.

**Apresentação para quem ainda não é cliente**
> Oi, [nome]! Montei uma ideia de como ficaria a página do seu [trabalho]. É só uma prévia, não está publicada. O que você achou?
