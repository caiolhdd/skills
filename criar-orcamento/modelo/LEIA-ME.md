# Modelo de orçamento

Um orçamento novo é só um `orcamento.json` e as telas do cliente. O visual não se copia.

1. Crie a pasta `<cliente>/orcamento/`, fora da pasta da skill, com `orcamento.json` e `telas/`.
   Comece copiando `../exemplo/orcamento.json`.
2. Rode `node gerar.js <pasta do orçamento>` (precisa do Playwright com Chromium).
   O PDF sai na pasta do cliente, com o nome do campo `arquivo`.
3. Confira as páginas (`pdftoppm -r 60 -png`).

- Com `tela` (imagem e legenda) são 2 páginas; sem ela, 1. Sempre texto formal e objetivo: sem conversa.
  Página 1: objeto, tela e escopo. Página 2: tabela de valores, condições e aprovação.
- `padrao.json`: o que se repete (cores, fontes e condições). O `orcamento.json`
  troca o que precisar; `tema` aceita só as cores que mudam.
- `servicos`: um por opção (nome, valor, parcelas); a tabela ganha uma linha por serviço.
- `moeda` é opcional: código de três letras (`EUR`, `USD`, `AOA`), padrão `BRL`. Só muda o símbolo; os valores já entram convertidos. Cotação, data e validade vão em `condicoes`.
- `empresa`: `nome`, `descricao` e, se houver, `logo` (caminho dentro da pasta do orçamento).
- `dominio` é opcional, para quem inclui um endereço de internet no serviço. A opção `incluso` já está no valor do serviço; as outras somam só a diferença (90 − 50 = 40).
- Parcelas, acréscimo e totais são calculados. O total precisa dividir certo nas parcelas.
- `*trecho*` em qualquer texto vira o realce da marca do cliente.
- Fontes disponíveis: lista `FONTES` em `gerar.js`. Fonte nova: arquivo em `fontes/` e uma linha na lista.
- O gerador para se o texto não couber na página ou se faltar imagem.
- Prometer só o que a empresa entrega; nada de prazo sem confirmação.
