# Skills para vender o seu serviço

Português · [English](README.en.md)

Treze skills em português para o Claude achar clientes, criar carrossel, reels, vídeos e páginas, e fechar com orçamento e contrato. Feitas pelo [Caio](https://github.com/caiolhdd), a partir do que ele usa no dia a dia.

[![Carrossel de uma padaria feito com a skill](carrossel-instagram/exemplo/previa.jpg)](carrossel-instagram/)

*Cinco fotos e um pedido viraram estas seis telas. A padaria é fictícia.*

## Comece em 1 minuto

Funciona no computador e no celular, sem chave e sem programa para instalar.

1. No Claude, ligue a **execução de código** em [Configurações › Capacidades](https://claude.ai/settings/capabilities).
2. Abra [claude.ai/customize/plugins](https://claude.ai/customize/plugins), toque em **Adicionar › Adicionar marketplace** e digite `caiolhdd/skills`.
3. Adicione o plugin **skills-do-caio**.
4. Numa conversa nova, anexe algumas fotos do seu trabalho e peça:

> Crie um carrossel com estas fotos. Meu negócio é [o quê], falo com [quem] e quero que a pessoa [mande mensagem].

As skills ficam na sua conta: você adiciona no navegador e elas aparecem também no app do celular. Usa Claude Code, Codex ou Cursor? Veja [outras formas de instalar](#instalar).

## O mesmo pedido, sem e com a skill

[![Carrossel sem a skill em cima e com a skill embaixo](carrossel-instagram/exemplo/antes-depois.jpg)](carrossel-instagram/#o-mesmo-pedido-sem-e-com-a-skill)

Mesmo modelo, mesmas fotos, uma tentativa cada. Com a skill, a foto ocupa a tela, a capa diz o que está à venda e o fim tem um pedido só. [Veja o pedido e a comparação](carrossel-instagram/#o-mesmo-pedido-sem-e-com-a-skill).

O maior ganho não aparece na imagem: a skill pergunta o que falta antes de começar e mostra o texto e uma tela para você aprovar. É isso que evita refazer.

## As skills

Cada pasta é uma skill completa, com explicação e, quando há script, um exemplo que roda.

| Skill | Para que serve | Onde funciona melhor |
| --- | --- | --- |
| [**carrossel-instagram**](carrossel-instagram/) | Carrossel e stories com material real | Celular ou computador |
| [**reel-de-servico**](reel-de-servico/) | Reel com vídeos e fotos de um trabalho feito | Celular, com vídeos curtos, ou computador |
| [**reel-de-portfolio**](reel-de-portfolio/) | Reel com projetos digitais funcionando na tela | Computador |
| [**narracao-elevenlabs**](narracao-elevenlabs/) | Narração em português com a sua conta da ElevenLabs | Computador; no celular, com o áudio feito no site da ElevenLabs |
| [**video-tour-do-site**](video-tour-do-site/) | Vídeo de um site em uso no computador | Computador |
| [**video-animado-infantil**](video-animado-infantil/) | Animação com personagens ou retrospectiva com fotos da turma | Computador |
| [**prospeccao-instagram**](prospeccao-instagram/) | Lista de possíveis clientes e mensagens prontas para enviar | Celular ou computador |
| [**pagina-prototipo**](pagina-prototipo/) | Página de alguém feita a partir do perfil, para apresentar | Computador |
| [**proposta-comercial-pdf**](proposta-comercial-pdf/) | Orçamento e proposta em PDF | Celular ou computador |
| [**contrato-de-servico**](contrato-de-servico/) | Contrato e termo de entrega, só com o que foi combinado | Celular ou computador |

### Extras

Saíram de trabalhos meus e podem servir para você.

| Skill | Para que serve | Onde funciona melhor |
| --- | --- | --- |
| [**video-letra-telao**](video-letra-telao/) | Letra de música para projetar no telão | Celular ou computador |
| [**projeto-no-portfolio**](projeto-no-portfolio/) | Projeto novo no portfólio do seu site | Claude Code |
| [**dominio-na-vercel**](dominio-na-vercel/) | Domínio próprio ligado a um projeto | Celular ou computador |

## Mais exemplos

| Reel de serviço | Animação | Reel de portfólio, carrossel e tour |
| --- | --- | --- |
| [![Reel de uma padaria](reel-de-servico/exemplo/previa.jpg)](reel-de-servico/exemplo/video.mp4) | [![Nina e o girassol](video-animado-infantil/exemplo/previa.gif)](video-animado-infantil/exemplo/video.mp4) | [![Reel, carrossel e tour](.github/midia/capa.gif)](reel-de-portfolio/exemplo/reel.mp4) |
| [Assista com som](reel-de-servico/exemplo/video.mp4) | [Assista com som](video-animado-infantil/exemplo/video.mp4) | [Assista com som](reel-de-portfolio/exemplo/reel.mp4) |

*Todas as empresas são fictícias.*

## Instalar

O caminho pelo Claude está em [Comece em 1 minuto](#comece-em-1-minuto). Os nomes dos menus podem mudar um pouco conforme a versão do app.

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

Só para quem usa Claude Code ou outro agente no próprio computador. As skills de imagem, vídeo e PDF usam programas gratuitos. Se faltar algum, o script diz qual é.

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

[MIT](LICENSE): use, mude e compartilhe. As fontes incluídas (Archivo, Baloo 2, Cinzel, EB Garamond, Montserrat, Playfair Display e Poppins) seguem a [SIL Open Font License](https://openfontlicense.org). As fotos dos exemplos são [CC0](carrossel-instagram/exemplo/fotos/CREDITOS.md).

Feito por [Caio](https://github.com/caiolhdd).
