# Escrever para a voz

**Nesta página:** quanto texto cabe · do papel para o ouvido · pausa, ênfase e emoção · antes de gerar · modelos · escolher a voz · quando algo sai errado.

## Quanto texto cabe

Voz natural em português fala perto de 2,3 palavras por segundo, contando as pausas. Serve para estimar; a duração certa só aparece no áudio.

| Duração | Palavras |
| --- | --- |
| 15 s | até 35 |
| 30 s | até 70 |
| 60 s | até 140 |
| 3 min | até 410 |

Passou? Corte frase, não acelere a voz.

## Do papel para o ouvido

| No texto | Para narrar |
| --- | --- |
| R$ 49,90 | quarenta e nove e noventa |
| R$ 1.200 | mil e duzentos reais |
| 24/12 às 19h30 | vinte e quatro de dezembro, às sete e meia da noite |
| (00) 98765-4321 | nove oito sete meia cinco, quatro três dois um |
| 50% | cinquenta por cento |
| 2ª edição | segunda edição |
| 3x | três vezes |
| Dra. | doutora |
| CNPJ, IBGE | cê ene pê jota; i bê gê é |
| ONU, SENAC | ônu; senaque |
| site.com.br/loja | site ponto com ponto bê erre, barra loja |
| @perfil.oficial | arroba perfil ponto oficial |
| kg, m², km/h | quilos; metros quadrados; quilômetros por hora |

Endereço longo não se narra: ponha na tela e diga "o endereço está aqui".

**Nome próprio e palavra estrangeira:** escreva como soa, só no texto da voz. "Thayná" pode virar "Tainá"; "Wi-Fi", "uai fai". Acento ajuda a marcar a sílaba forte. Guarde uma lista com a grafia certa ao lado, para a legenda.

Se nem assim sair certo, o v4 aceita o alfabeto fonético entre barras, no lugar da palavra: `/tajˈna/`. Gere uma amostra só dela antes, porque o resultado varia conforme a voz.

## Pausa, ênfase e emoção

O script usa o modelo Eleven v4. As regras abaixo seguem o guia oficial dele, conferido em dezembro de 2026:

- **Vírgula e ponto** dão o ritmo. Frase curta sozinha num parágrafo ganha peso.
- **Reticências** seguram um instante e dão peso. Uma ou duas no texto inteiro: em excesso, a voz pode hesitar ou soltar um som. Pausa que precisa de tempo exato se faz na montagem, com silêncio entre as falas.
- **MAIÚSCULA** numa palavra dá ênfase. Na frase toda, soa como grito.
- **Marcação entre colchetes** orienta a voz e não é falada: `[whispers]`, `[laughs]`, `[sighs]`, `[excited]`, `[curious]`. Ponha antes do trecho. Uma por fala basta; o resultado muda conforme a voz, então teste numa amostra.
- **Descreva a voz, não um som.** O modelo também faz efeito sonoro: `[calm, warm voice]` é claro; `[storm]` pode virar um trovão.
- **Sotaque:** se escapar em alguma palavra, comece a fala com a direção, como `[Brazilian Portuguese accent, unhurried]`.
- **`<break>` não funciona** neste modelo.

Se a marcação for lida em voz alta, tire e resolva com a pontuação. No v4 só existem estabilidade e semelhança: velocidade se resolve no texto e na direção. `--estabilidade` mais baixa deixa a voz mais expressiva e menos previsível; mais alta, mais uniforme.

## Antes de gerar

Leia em voz alta. Troque o que travar:

- Três "de" ou "que" seguidos: quebre em duas frases.
- Palavras parecidas em sequência: "sem sessenta", "três tristes".
- Parênteses e travessão: vire outra frase.
- Voz passiva: "foi feito por nós" vira "a gente fez".
- Encontro ruim entre fim e começo: "uma mão", "por cada".

## Modelos

Uma fala por bloco, como o script espera.

**Reel de negócio (20 s)**
```
[Cena que o cliente reconhece].

[O que você faz com isso, em ação].

[Um detalhe que só você tem].

[Pedido, com uma palavra do começo].
```

**Apresentação da empresa (45 s)**
```
Em [cidade], [quem você atende] procura [o quê].

A [empresa] nasceu para isso, em [ano confirmado].

Aqui, [como o trabalho acontece, em uma cena].

[O que o cliente leva].

[Convite e onde encontrar].
```

**Mensagem de atendimento**
```
Oi! Você ligou para a [empresa].

Atendemos de [dia] a [dia], das [hora] às [hora].

Se preferir, mande mensagem no WhatsApp, neste mesmo número.
```

**Aula ou tutorial (por etapa)**
```
Agora, [ação].

Repare em [detalhe da tela].

Se aparecer [problema], [solução].
```

**Homenagem**
```
[Nome], essa mensagem é para você.

[Uma lembrança concreta, enviada por quem pediu].

[O que as pessoas querem dizer].

[Quem assina].
```

## Escolher a voz

Compare na **mesma frase**, de preferência a mais difícil do texto. Ouça no celular, sem fone:

1. Dá para entender tudo na primeira vez?
2. Parece alguém falando com uma pessoa, ou um anúncio?
3. O sotaque combina com o público?
4. Os nomes próprios saíram certos?

## Quando algo sai errado

| O que se ouve | O que fazer |
| --- | --- |
| Nome errado | Escrever como soa e gerar uma amostra só dele |
| Voz mudou no meio | Gerar tudo numa tomada só, com estabilidade maior |
| Correu no final | Pôr a última frase num parágrafo próprio |
| Sotaque estranho | Trocar a voz por uma marcada como brasileira |
| Leitura sem vida | Estabilidade menor (0,35 a 0,45) e duas tomadas para escolher |
| Número lido em outro idioma | Escrever por extenso |
| Chiado ou respiro forte | Gerar de novo antes de tentar limpar |
