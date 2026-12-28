---
name: criar-narracao
description: "Gera narração em português com a ElevenLabs: escolhe a voz, grava, divide por fala e confere os nomes. Use em 'narre esse texto', 'voz para o vídeo', 'gere o áudio', 'troque a voz'."
---

# Narração com a ElevenLabs

Voz boa vem de texto escrito para ser ouvido e de uma tomada só. Gravar frase a frase sai picotado, e nome próprio errado só se descobre conferindo.

O script é `scripts/narrar.py`, na pasta desta skill (`${CLAUDE_SKILL_DIR}`). Precisa de Python 3.9 ou mais novo e, para dividir em falas, do ffmpeg.

## Perguntar antes de começar

**Só comece com:**
1. O texto final aprovado. Cada geração gasta créditos da pessoa.
2. Onde a narração entra: vídeo com cenas, áudio corrido ou mensagem.

**Pergunte na mesma mensagem, sem travar o trabalho:** como se pronunciam os nomes próprios e uma voz de que a pessoa goste.

**O que não for dito, assuma e avise:** português do Brasil, voz natural e um pouco mais lenta que a de locutor.

## Referências, ferramentas e resposta

- **Referências:** se houver um áudio de que a pessoa goste, descreva o que ouviu ou transcreveu (velocidade, pausas, energia) e confirme antes de procurar voz parecida. Imitar a voz de alguém exige autorização dessa pessoa.
- **Ferramentas:** `narrar.py` para vozes, amostras e conferência; site ou perfil de quem é citado para confirmar nome e pronúncia.
- **Resposta antes de gerar:** o texto já escrito para a voz, a duração estimada, a lista `como se escreve | como se fala` e quantos caracteres vai gastar, contando as amostras e cada tomada. O texto passa antes por `revisar-texto.md`.

## 1. Conferir a chave

Rode `python3 scripts/narrar.py conta`. Se faltar a chave, ofereça os dois caminhos na mesma mensagem: configurar, como abaixo, ou gerar no site da ElevenLabs (veja "Sem chave ou sem rede"). Já peça também o texto.

1. Criar em https://elevenlabs.io/app/settings/api-keys, com acesso a Text to Speech, Speech to Text e Voices.
2. Guardar na variável de ambiente `ELEVENLABS_API_KEY`:
   - **macOS e Linux:** linha `export ELEVENLABS_API_KEY="..."` no `~/.zshrc` ou `~/.bashrc`, e abrir outro terminal.
   - **Windows:** `setx ELEVENLABS_API_KEY "..."`, e abrir outro terminal.
   - **Claude Code na nuvem:** nas configurações do ambiente, com `api.elevenlabs.io` liberado na rede.

Quem guarda a chave é a pessoa: nunca peça a chave na conversa, não a escreva em arquivo nem a imprima. Se ela aparecer na conversa, avise que é melhor trocar.

## 2. Escolher a voz, e parar

1. `python3 scripts/narrar.py vozes --busca "feminina brasileira"` lista as vozes da conta.
2. `python3 scripts/narrar.py amostras amostras/ --vozes ID1,ID2 --texto "Primeira frase do texto"` grava a mesma frase em cada uma.

Mande duas ou três amostras, com uma recomendada, e espere a escolha. Erro 402 quer dizer que aquela voz da biblioteca pede plano pago: ofereça outra. Voz clonada só com autorização de quem é o dono dela.

## 3. Escrever para o ouvido

Em `escrever-para-voz.md` estão a duração por quantidade de palavras, como escrever números e siglas, pausas, modelos de texto e o que fazer quando a voz sai errada.

- Um bloco por fala, com uma linha em branco entre eles.
- Frases curtas. Número, sigla e endereço por extenso, como se fala.
- Nome difícil: escreva como soa e guarde a grafia certa para a tela.

## 4. Gerar

`python3 scripts/narrar.py gerar fala.txt voz/ --voz ID`

O modelo padrão é o Eleven v4, o mais novo da ElevenLabs. Se uma voz antiga ficar pior nele, compare com `--modelo eleven_v3`.

**Texto que abre o vídeo ou tem emoção:** grave duas leituras com `--tomadas 2`. Elas saem em `voz/1` e `voz/2`, cada uma gasta créditos, e a mesma frase nunca sai igual. Mande as duas e diga qual recomenda. Vídeo comprido de explicação não precisa.

Sai `tomada.mp3` (inteira), `f0.wav`, `f1.wav`… (uma por fala), `duracoes.json` e `tempos.json` (o tempo de cada letra, para legenda). Monte o vídeo pela duração real das falas.

### Legenda

`python3 scripts/narrar.py legenda voz/ legenda.srt` cria a legenda sincronizada com a `tomada.mp3`, sem gastar créditos. Em vídeo vertical, use `--letras 28`. Muita gente assiste sem som: ofereça sempre que a narração for para vídeo.

- A legenda segue o texto falado. Se você escreveu um nome "como soa", troque pela grafia certa no `.srt`.
- Se as falas foram afastadas na montagem do vídeo, os tempos mudam: acerte pelos inícios de cada cena.

### Música

A voz manda: deixe a trilha de 12 a 18 dB abaixo dela, e só use música com direito de uso.

`ffmpeg -i voz/tomada.mp3 -stream_loop -1 -i musica.mp3 -filter_complex "[1:a]volume=-16dB[m];[0:a][m]amix=inputs=2:duration=first:normalize=0" final.mp3`

Peça para ouvir no celular. Se uma palavra exigir esforço, baixe mais a música.

## Sem chave ou sem rede

Funciona também no celular: entregue o texto pronto para colar no site da ElevenLabs, com as falas separadas por linha em branco, e peça o mp3 de volta. Depois:

`python3 scripts/narrar.py cortar audio.mp3 fala.txt voz/`

O corte é pelas pausas mais longas. Sem chave não há transcrição: peça à pessoa que ouça os nomes próprios.

## Conferir e entregar

1. `python3 scripts/narrar.py conferir voz/tomada.mp3` transcreve com o segundo de cada palavra. Compare com o texto e aponte os nomes duvidosos.
2. Entregue o mp3, a duração, a voz usada e quantos créditos restam.
3. Diga que a voz é gerada por IA e pergunte se a pessoa quer o rótulo da rede ao publicar.
