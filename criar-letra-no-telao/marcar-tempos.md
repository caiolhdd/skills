# Marcar o tempo de cada verso

## Com versão cantada

Transcreva com o segundo de cada palavra (skill `criar-narracao`, `narrar.py conferir musica.mp3`) e ache a **primeira palavra** de cada verso. O `inicio` é esse segundo menos 0,35. A transcrição erra em música: use só o tempo dela e mantenha a letra enviada.

Marque **cada** verso pelo canto. Dividir a estrofe em partes iguais parece certo na folha e desencontra na segunda linha, porque ninguém canta em partes iguais.

Se a versão cantada e o playback têm durações diferentes, compare o começo de duas seções distantes. Diferença constante se soma em todos os versos; diferença que cresce indica outro andamento, e aí os tempos precisam ser refeitos no playback.

## Só com playback

1. Ache o andamento: conte as batidas de 15 s e multiplique por 4.
2. Ache o segundo em que a primeira estrofe entra.
3. Some a duração de cada verso pela tabela, em compasso de 4 tempos.

| Batidas por minuto | 1 compasso | 2 compassos | 4 compassos |
| --- | --- | --- | --- |
| 60 | 4,00 s | 8,00 s | 16,00 s |
| 70 | 3,43 s | 6,86 s | 13,71 s |
| 80 | 3,00 s | 6,00 s | 12,00 s |
| 90 | 2,67 s | 5,33 s | 10,67 s |
| 100 | 2,40 s | 4,80 s | 9,60 s |
| 110 | 2,18 s | 4,36 s | 8,73 s |
| 120 | 2,00 s | 4,00 s | 8,00 s |
| 130 | 1,85 s | 3,69 s | 7,38 s |
| 140 | 1,71 s | 3,43 s | 6,86 s |

Em compasso de 3 tempos, como valsa, use três quartos do valor.

**Exemplo:** 80 batidas por minuto, voz em 12 s, versos de 2 compassos: 12, 18, 24, 30. Com o adiantamento, `inicio` fica 11,65, 17,65, 23,65 e 29,65.

4. Confira no começo do refrão, onde a música muda de volume. Se bateu ali, a estrofe também está certa.
5. Diga quais tempos são estimados e peça a quem canta que veja uma vez.

## Dividir a letra

- Quebre onde o cantor respira, não onde a linha enche.
- Um ou dois versos por tela. Refrão conhecido aguenta dois.
- Não separe artigo do nome: "a / casa".
- Palavra segurada por muito tempo fica sozinha na tela.
- Verso repetido aparece de novo. Não escreva "2x": quem canta perde a conta.
- Pausa de mais de 5 s: trecho com `texto` vazio, que mostra o próximo verso em cinza.
- Segunda voz ou resposta do coro entre parênteses, na mesma tela.

## Conferir a letra

Compare com a que foi enviada, verso por verso:

- acento e "ç" em maiúscula: ORAÇÃO, VOCÊ, ESTÁ;
- "mas" e "mais", "há" e "a", "nós" e "nos";
- nomes próprios;
- a ordem das repetições na gravação, que muda entre versões.

Dúvida na letra volta para quem enviou. Não complete de memória.

## Roteiro com refrão repetido

```json
{
  "titulo": "Nome da música",
  "audio": "playback.mp3",
  "trechos": [
    { "inicio": 11.65, "texto": "Primeiro verso\ncontinua aqui" },
    { "inicio": 17.65, "texto": "Segundo verso" },
    { "inicio": 23.65, "texto": "Refrão, primeira parte" },
    { "inicio": 29.65, "texto": "Refrão, segunda parte" },
    { "inicio": 35.65, "texto": "" },
    { "inicio": 47.65, "texto": "Refrão, primeira parte" }
  ]
}
```

## No dia

| Antes | Durante |
| --- | --- |
| Copiar o vídeo para o computador do local, sem depender de internet | Deixar o vídeo pausado na tela do título |
| Testar som e imagem com o cabo de lá | Uma pessoa só no comando |
| Desligar protetor de tela, notificação e economia de energia | Combinar o sinal de começar com quem canta |
| Ler da última fila com a luz acesa | Ter a letra impressa como reserva |

Vários vídeos: numere os arquivos na ordem, "01 Nome", "02 Nome".

## Direitos

Projetar letra e tocar gravação em público pode exigir licença, conforme o lugar e o uso. Avise quem pediu e, na dúvida, indique consultar o Ecad ou a editora da música. Publicar o vídeo na internet é outro uso e costuma ser bloqueado.
