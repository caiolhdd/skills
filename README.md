# Skills do Caio

Português · [English](README.en.md)

Skills em português para o Claude criar conteúdo e vender o seu serviço: carrossel, reels, narração, vídeos e orçamento.

![Reel, carrossel e tour de site feitos com as skills](.github/midia/capa.gif)

*Exemplos com empresas fictícias. [Assista ao reel com som](reel-de-portfolio/exemplo/reel.mp4).*

Uma skill é um roteiro que o Claude lê antes de trabalhar. As minhas dizem o que perguntar antes de começar, quando parar para você aprovar e o que conferir antes de entregar. É isso que evita refazer.

**[Instalar](#instalar)** · [As skills](#as-skills) · [Testes](#testes) · [Novidades](CHANGELOG.md)

## As skills

Cada pasta é uma skill completa, com explicação e, quando há script, um exemplo que roda.

| Skill | Para que serve | Onde funciona melhor |
| --- | --- | --- |
| [**carrossel-instagram**](carrossel-instagram/) | Carrossel e stories com material real | Celular ou computador |
| [**reel-de-servico**](reel-de-servico/) | Reel com vídeos e fotos de um trabalho feito | Celular, com vídeos curtos, ou computador |
| [**reel-de-portfolio**](reel-de-portfolio/) | Reel com projetos digitais funcionando na tela | Computador |
| [**narracao-elevenlabs**](narracao-elevenlabs/) | Narração em português com a sua conta da ElevenLabs | Computador; no celular, com o áudio feito no site da ElevenLabs |
| [**video-tour-do-site**](video-tour-do-site/) | Vídeo de um site em uso no computador | Computador |
| [**video-animado-infantil**](video-animado-infantil/) | Animação com personagens para crianças | Computador |
| [**proposta-comercial-pdf**](proposta-comercial-pdf/) | Orçamento, proposta e contrato em PDF | Celular ou computador |

### Extras

Saíram de trabalhos meus e podem servir para você.

| Skill | Para que serve | Onde funciona melhor |
| --- | --- | --- |
| [**video-letra-telao**](video-letra-telao/) | Letra de música para projetar no telão | Celular ou computador |
| [**projeto-no-portfolio**](projeto-no-portfolio/) | Projeto novo no portfólio do seu site | Claude Code |
| [**dominio-na-vercel**](dominio-na-vercel/) | Domínio próprio ligado a um projeto | Celular ou computador |

## Instalar

### Computador e celular, pelo Claude

Este caminho instala todas de uma vez e vale para a sua conta: você adiciona pelo navegador ou pelo app de computador, e elas aparecem também no app do celular.

1. Em [Configurações › Capacidades](https://claude.ai/settings/capabilities), ligue a **execução de código e criação de arquivos**.
2. Abra [claude.ai/customize/plugins](https://claude.ai/customize/plugins).
3. Toque em **Adicionar** e depois em **Adicionar marketplace**.
4. Digite `caiolhdd/skills` e adicione o plugin **skills-do-caio**.
5. Numa conversa nova, peça: “crie um carrossel com estas fotos”.

Os nomes dos menus podem mudar um pouco conforme a versão do app.

### Claude Code

```bash
claude plugin marketplace add caiolhdd/skills
claude plugin install skills-do-caio@caio
```

### Codex, Cursor e outros agentes

```bash
npx skills add caiolhdd/skills
```

O comando pergunta quais skills e em qual agente instalar.

### Uma skill só

Copie a pasta dela para `~/.claude/skills/`:

```bash
git clone https://github.com/caiolhdd/skills
mkdir -p ~/.claude/skills
cp -r skills/carrossel-instagram ~/.claude/skills/
```

## Preparar o computador

As skills de imagem, vídeo e PDF usam programas gratuitos. Se faltar algum, o script diz qual é.

| Programa | Para quê | Como instalar |
| --- | --- | --- |
| [Node 18+](https://nodejs.org) | Rodar os scripts | Pelo site |
| Playwright | Gerar telas e PDF | `npm install -g playwright` |
| Navegador | Usado pelo Playwright | Chrome ou Edge já instalado, ou `npx playwright install chromium` |
| ffmpeg | Montar vídeo e áudio | macOS: `brew install ffmpeg` · Ubuntu: `sudo apt install ffmpeg` · Windows: `winget install ffmpeg` |
| [Python 3.9+](https://python.org) | Narração | Pelo site |

## Narração com a ElevenLabs

Cada pessoa usa a própria conta. Nenhuma chave vem neste repositório.

1. Crie uma chave em [elevenlabs.io](https://elevenlabs.io/app/settings/api-keys), com acesso a Text to Speech, Speech to Text e Voices.
2. Guarde no computador e abra outro terminal:

   ```bash
   # macOS (zsh)
   echo 'export ELEVENLABS_API_KEY="sua-chave"' >> ~/.zshrc

   # Windows
   setx ELEVENLABS_API_KEY "sua-chave"
   ```

3. Confira pedindo ao Claude: “veja se a minha chave da ElevenLabs está funcionando”.

**No celular**, gere o áudio no site da ElevenLabs e anexe na conversa. A skill entrega o texto pronto para colar e divide o áudio por fala.

Nunca cole a chave numa conversa nem num arquivo que vá para o GitHub.

## O que aprendi pedindo trabalho para a IA

O retrabalho quase sempre começa antes da peça. Por isso, toda skill daqui segue cinco regras:

1. Perguntas numeradas, cada uma com uma sugestão.
2. Texto aprovado antes do visual.
3. Imagem parada aprovada antes do movimento.
4. Um item pronto para validar antes de fazer a série.
5. Nada é publicado ou enviado sem um ok para aquela peça.

## Testes

A pasta [evals](evals/) tem pedidos reais e o comportamento esperado de cada skill: pedir o material antes de criar, confirmar valores antes do PDF, recusar uma chave colada na conversa. Para rodar no Claude Code, na pasta do repositório:

```bash
claude plugin eval .
```

A cada envio, o GitHub também confere os links, a estrutura das skills e se não entrou nenhuma chave.

## Contribuir

Achou um erro ou tem uma ideia? [Abra uma issue](https://github.com/caiolhdd/skills/issues). Para criar uma skill, veja o [guia](.github/CONTRIBUTING.md).

## Licença

[MIT](LICENSE): use, mude e compartilhe. As fontes incluídas (Archivo, Cinzel, EB Garamond, Montserrat, Playfair Display e Poppins) seguem a [SIL Open Font License](https://openfontlicense.org).

Feito por [Caio](https://github.com/caiolhdd).
