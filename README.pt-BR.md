# Skills para vender o seu serviço

[English](README.md) · Português

Onze skills em português para o Claude criar carrossel, reels, narração, vídeos, orçamento e contrato com o material que você já tem. Feitas pelo [Caio](https://github.com/caiolhdd), a partir do que ele usa no dia a dia.

[![Carrossel de uma padaria feito com a skill](criar-carrossel/exemplo/previa.jpg)](criar-carrossel/)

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

[![Carrossel sem a skill em cima e com a skill embaixo](criar-carrossel/exemplo/antes-depois.jpg)](criar-carrossel/#o-mesmo-pedido-sem-e-com-a-skill)

Mesmo modelo, mesmas fotos, uma tentativa cada. Com a skill, a foto ocupa a tela, a capa diz o que está à venda e o fim tem um pedido só. [Veja o pedido e a comparação](criar-carrossel/#o-mesmo-pedido-sem-e-com-a-skill).

O maior ganho não aparece na imagem: a skill pergunta o que falta antes de começar e mostra o texto e uma tela para você aprovar.

## Como pedir melhor

Diga o que quer, mostre exemplos e explique como saber que ficou certo. O guia [como-pedir.md](como-pedir.md) reúne o que o criador do Claude Code, a Anthropic e usuários recomendam, com **um pedido pronto para cada skill**.

## As skills

Cada pasta é uma skill completa, com explicação e, quando há script, um exemplo que roda.

| Skill | Para que serve | Onde funciona melhor |
| --- | --- | --- |
| [**criar-carrossel**](criar-carrossel/) | Carrossel e stories com material real | Celular ou computador |
| [**criar-reel-de-servico**](criar-reel-de-servico/) | Reel com vídeos e fotos de um trabalho feito | Celular, com vídeos curtos, ou computador |
| [**criar-reel-de-sites**](criar-reel-de-sites/) | Reel com projetos digitais funcionando na tela | Computador |
| [**criar-narracao**](criar-narracao/) | Narração em português com a sua conta da ElevenLabs | Computador; no celular, com o áudio feito no site da ElevenLabs |
| [**gravar-site**](gravar-site/) | Vídeo de um site em uso no computador | Computador |
| [**criar-video-infantil**](criar-video-infantil/) | Animação com personagens ou retrospectiva com fotos da turma | Computador |
| [**criar-orcamento**](criar-orcamento/) | Orçamento e proposta em PDF | Celular ou computador |
| [**criar-contrato**](criar-contrato/) | Contrato, aditivo, distrato e termo de entrega em PDF, e revisão do contrato que você recebeu | Celular ou computador |

### Extras

Saíram de trabalhos meus e podem servir para você.

| Skill | Para que serve | Onde funciona melhor |
| --- | --- | --- |
| [**criar-letra-no-telao**](criar-letra-no-telao/) | Letra de música para projetar no telão | Celular ou computador |
| [**atualizar-portfolio**](atualizar-portfolio/) | Projeto novo no portfólio do seu site | Claude Code |
| [**conectar-dominio**](conectar-dominio/) | Domínio próprio ligado a um projeto | Celular ou computador |

## Onde usei

- **gravar-site:** gravei o tour do FUN!, o marketplace de passeios que estou fazendo. O ensaio achou um clique que não funcionava e mostrou que a skill desistia de página lenta. Os dois foram corrigidos. [Veja o vídeo](.github/midia/tour-fun.mp4) ou [leia o roteiro](gravar-site/exemplo/roteiro-fun.json).
- **criar-orcamento:** nasceu da skill que uso nos orçamentos da Mobyze. A regra de usar só cores sólidas veio de uma capa que apareceu com um bloco preto no iPhone.

## Mais exemplos

| Reel de serviço | Animação | Reel de portfólio, carrossel e tour |
| --- | --- | --- |
| [![Reel de uma padaria](criar-reel-de-servico/exemplo/previa.jpg)](criar-reel-de-servico/exemplo/video.mp4) | [![Nina e o girassol](criar-video-infantil/exemplo/previa.gif)](criar-video-infantil/exemplo/video.mp4) | [![Reel, carrossel e tour](.github/midia/capa.gif)](criar-reel-de-sites/exemplo/reel.mp4) |
| [Assista com som](criar-reel-de-servico/exemplo/video.mp4) | [Assista com som](criar-video-infantil/exemplo/video.mp4) | [Assista com som](criar-reel-de-sites/exemplo/reel.mp4) |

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
cp -r skills/criar-carrossel ~/.claude/skills/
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

Toda skill daqui segue cinco regras:

1. Perguntas numeradas, cada uma com uma sugestão.
2. Texto aprovado antes do visual.
3. Imagem parada aprovada antes do movimento.
4. Um item pronto para validar antes de fazer a série.
5. Nada é publicado ou enviado sem um ok para aquela peça.

## Testes

A pasta [evals](evals/) tem pedidos reais e o comportamento esperado de cada skill: pedir o material antes de criar, confirmar valores antes do PDF, não inventar preço, recusar uma chave colada na conversa. Para rodar no Claude Code, na pasta do repositório:

```bash
claude plugin eval .
```

A cada envio, o GitHub também confere os links, a estrutura das skills e se não entrou nenhuma chave.

## Skills que estudei

Li estas para achar o que faltava nas minhas. As ideias foram reescritas para o Brasil e para quem vende o próprio serviço; nenhum texto foi copiado.

| Assunto | Skills |
| --- | --- |
| Carrossel e legenda | [marcolang/instagram-carousel](https://www.skills.sh/marcolang/marketing-skills/instagram-carousel), [coreyhaines31/social](https://www.skills.sh/coreyhaines31/marketingskills/social), [coreyhaines31/copywriting](https://www.skills.sh/coreyhaines31/marketingskills/copywriting) |
| Reels | [social-media-skills/reels-script](https://www.skills.sh/social-media-skills/skills/reels-script), [charlie947/reels-scripting](https://www.skills.sh/charlie947/social-media-skills/reels-scripting), [coreyhaines31/video](https://www.skills.sh/coreyhaines31/marketingskills/video), [iart-ai/caption-animation](https://www.skills.sh/iart-ai/tiktok-video-skills/caption-animation) |
| Orçamento | [anthropics/proposal-builder](https://www.skills.sh/anthropics/knowledge-work-plugins/proposal-builder), [jezweb/proposal-writer](https://www.skills.sh/jezweb/claude-skills/proposal-writer), [iart-ai/client-revisions](https://www.skills.sh/iart-ai/freelance-motion-skills/client-revisions) |
| Contrato | [anthropics/contract-review](https://www.skills.sh/anthropics/knowledge-work-plugins/contract-review), [mohitagw15856/contract-red-flags](https://www.skills.sh/mohitagw15856/pm-claude-skills/contract-red-flags), [alirezarezvani/contract-and-proposal-writer](https://www.skills.sh/alirezarezvani/claude-skills/contract-and-proposal-writer) |
| Narração | [elevenlabs/text-to-speech](https://www.skills.sh/elevenlabs/skills/text-to-speech), [digitalsamba/elevenlabs](https://www.skills.sh/digitalsamba/agent-video-toolkit/elevenlabs) |
| Vídeo de site | [affaan-m/ui-demo](https://www.skills.sh/affaan-m/ecc/ui-demo), [vercel-labs/webreel](https://www.skills.sh/vercel-labs/webreel/webreel) |
| Portfólio | [paramchoudhary/portfolio-case-study-writer](https://www.skills.sh/paramchoudhary/resumeskills/portfolio-case-study-writer), [owl-listener/case-study](https://www.skills.sh/owl-listener/designer-skills/case-study), [jpoindexter/case-study](https://www.skills.sh/jpoindexter/design-case-study-skills/case-study) |
| Domínio | [vercel/domains](https://www.skills.sh/vercel/vercel-plugin/domains), [guia-matthieu/dns-zonefile-config](https://www.skills.sh/guia-matthieu/clawfu-skills/dns-zonefile-config), [sickn33/dns-management](https://www.skills.sh/sickn33/agentic-awesome-skills/dns-management) |
| Telão e animação | [iart-ai/kinetic-typography](https://www.skills.sh/iart-ai/kinetic-typography-skills/kinetic-typography), [deenukhan/story-animator](https://www.skills.sh/deenukhan/story-animator/story-animator), [edenfunf/crayon-storybook](https://www.skills.sh/edenfunf/reelmimic/crayon-storybook), [buildwithhanif/claude-animation](https://www.skills.sh/buildwithhanif/claude-animation-skill/claude-animation) |

## Contribuir

Achou um erro ou tem uma ideia? [Abra uma issue](https://github.com/caiolhdd/skills/issues). Para criar uma skill, veja o [guia](.github/CONTRIBUTING.md).

## Licença

[MIT](LICENSE): use, mude e compartilhe. As fontes incluídas (Archivo, Baloo 2, Cinzel, EB Garamond, Montserrat, Playfair Display e Poppins) seguem a [SIL Open Font License](https://openfontlicense.org). As fotos dos exemplos são [CC0](criar-carrossel/exemplo/fotos/CREDITOS.md).

Feito por [Caio](https://github.com/caiolhdd).
