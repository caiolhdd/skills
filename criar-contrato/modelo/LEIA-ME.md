# Gerador de contrato em PDF

`node gerar.js documento.json saida.pdf` (Node e Playwright). O mesmo gerador faz contrato, termo de entrega, aditivo e distrato: muda só o JSON. Comece copiando um de `../exemplo/`, para uma pasta fora da skill e fora de repositório.

| Campo | O que é |
| --- | --- |
| `titulo`, `local` | Obrigatórios. `data` é opcional; sem ela, vale a da última assinatura eletrônica |
| `partes` | `papel`, `nome`, `documento` (CPF ou CNPJ) e, se houver, `qualificacao`, `endereco`, `contato`. Empresa leva `representante` com `nome` e `cpf` |
| `abertura`, `fecho` | Parágrafo antes das cláusulas e antes das assinaturas. Opcionais |
| `pagamento` | `total` e `parcelas`, cada uma com `valor` e `data` (`2027-02-10`) ou `quando` ("na entrega") |
| `clausulas` | `titulo` e `itens`. Um item é um texto ou `{ "texto": "...", "lista": ["..."] }`. A numeração é automática |
| `anexos` | Igual às cláusulas, cada um numa página nova. Bom para o escopo detalhado |
| `testemunhas` | Quantas linhas de testemunha. Sem o campo, nenhuma |
| `rascunho` | `true` aceita lacuna entre colchetes, pinta de amarelo e avisa no topo para não assinar |

Dentro dos textos:

- `{{total}}`: valor em número e por extenso.
- `{{valor:150}}` e `{{data:2027-02-10}}`: outro valor ou data, no mesmo formato.
- `{{clausula:Pagamento}}`: número da cláusula com esse título. Se a ordem mudar, a referência acompanha.
- `"{{parcelas}}"` sozinho num item: a tabela das parcelas.

O gerador para e diz o motivo quando:

- um CPF ou CNPJ tem dígito errado (aceita o CNPJ com letras);
- as parcelas não somam o total, uma data não existe ou está fora de ordem;
- sobra colchete, "a definir" ou "a combinar" no texto;
- uma cláusula cita outra que não existe.

`exemplo: true` só existe para os arquivos de demonstração, que usam documentos inválidos de propósito.
