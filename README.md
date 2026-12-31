# AI skills for people who sell a service

[![Checks](https://github.com/caiolhdd/skills/actions/workflows/conferir.yml/badge.svg)](https://github.com/caiolhdd/skills/actions/workflows/conferir.yml)

English · [Português](README.pt-BR.md)

Eleven skills that help Claude and other AI agents make carousels, videos, quotes and contracts from material you already have. Made by [Caio Gomes](https://www.caio.app.br).

A skill is a folder of instructions and scripts that the agent reads before it starts a job. These tell it what to ask first, when to stop for your approval and what to check before delivering. **They are written in Brazilian Portuguese.** You can ask for the result in another language.

[![Carousel for a bakery, made with the skill](criar-carrossel/exemplo/previa.jpg)](criar-carrossel/)

*Five photos and one request became these six slides. The bakery is fictional.*

## Same request, with and without the skill

[![Carousel without the skill on top, with the skill below](criar-carrossel/exemplo/antes-depois.jpg)](criar-carrossel/#o-mesmo-pedido-sem-e-com-a-skill)

Same model, same photos, one attempt each. With the skill, the photo fills the slide, the cover says what is for sale and the last slide has one clear call to action. In normal use, the agent also asks for what is missing and shows you the text and one slide before making the rest.

## Where I used them

- **gravar-site** recorded the tour of FUN!, a tour marketplace I'm building. The rehearsal caught a click that didn't work, and showed that the skill gave up on slow pages. I fixed both. [Watch the video](.github/midia/tour-fun.mp4) or [read the script](gravar-site/exemplo/roteiro-fun.json).
- **criar-orcamento** began as the skill I use for quotes at Mobyze, where I build websites for clients. Its rule about solid colours came from a cover that showed a black block on an iPhone.

## The skills

| Skill | What it does | Works best on |
| --- | --- | --- |
| [**criar-carrossel**](criar-carrossel/) | Instagram carousels and stories from real photos | Phone or computer |
| [**criar-reel-de-servico**](criar-reel-de-servico/) | Vertical video of a finished job | Phone with short clips, or computer |
| [**criar-reel-de-sites**](criar-reel-de-sites/) | Vertical video of digital projects running on screen | Computer |
| [**criar-narracao**](criar-narracao/) | Voice-over in Portuguese with your own ElevenLabs account | Computer; on a phone, with audio made on the ElevenLabs website |
| [**gravar-site**](gravar-site/) | Video tour of a website in use | Computer |
| [**criar-video-infantil**](criar-video-infantil/) | Animation with characters, or a class photo retrospective | Computer |
| [**criar-orcamento**](criar-orcamento/) | Quotes and proposals in PDF | Phone or computer |
| [**criar-contrato**](criar-contrato/) | Contracts, amendments, terminations and delivery terms in PDF, based on Brazilian law, and review of a contract you received | Phone or computer |
| [**criar-letra-no-telao**](criar-letra-no-telao/) | Song lyrics for a projector | Phone or computer |
| [**atualizar-portfolio**](atualizar-portfolio/) | A new project on your portfolio site | Claude Code |
| [**conectar-dominio**](conectar-dominio/) | Your own domain connected to a Vercel project | Phone or computer |

Samples with sound: [service reel](criar-reel-de-servico/exemplo/video.mp4), [animation](criar-video-infantil/exemplo/video.mp4) and [portfolio reel](criar-reel-de-sites/exemplo/reel.mp4). All the companies in them are fictional.

## How they work

1. Questions are numbered, and each one comes with a suggestion.
2. The text is approved before the visuals.
3. A still image is approved before anything moves.
4. One finished item is approved before the whole series.
5. Nothing is published or sent without a yes for that item.

Anything that has to be exact runs in code, not in the model. The quote generator calculates totals and instalments. The contract generator stops if a tax ID is invalid, if the instalments don't add up or if a blank was left.

## Tests

The [evals](evals/) folder has 16 cases, each with a request and the rule for passing: ask for the material first, confirm prices before the PDF, never invent a price, refuse an API key pasted into the chat. I have not published scores yet. To run them in Claude Code, from the repository folder:

```bash
claude plugin eval .
```

On every pull request and every push to `main`, GitHub Actions checks the links and the structure of each skill, and scans for API keys.

## Install

**Claude, on computer and phone.** Turn on code execution in [Settings › Capabilities](https://claude.ai/settings/capabilities). Then open [claude.ai/customize/plugins](https://claude.ai/customize/plugins), add the marketplace `caiolhdd/skills` and the plugin **skills-do-caio**. It is tied to your account, so the skills also show up in the mobile app.

**Claude Code**

```bash
claude plugin marketplace add caiolhdd/skills
claude plugin install skills-do-caio@caio
```

**Codex, Cursor and other agents**

```bash
npx skills add caiolhdd/skills
```

The image, video and PDF skills need [Node 18+](https://nodejs.org), Playwright (`npm install -g playwright`), Chrome or Edge, and ffmpeg. Narration also needs [Python 3.9+](https://python.org) and your own key in the `ELEVENLABS_API_KEY` environment variable. No key ships with this repository, and you should never paste yours into a chat.

## More

- [How to ask for better results](como-pedir.md), with a ready-made request for each skill (in Portuguese)
- [Skills I studied](README.pt-BR.md#skills-que-estudei) to find what mine were missing
- [Contributing](.github/CONTRIBUTING.md) (in Portuguese) and [issues](https://github.com/caiolhdd/skills/issues)

## License

[MIT](LICENSE). Bundled fonts follow the [SIL Open Font License](https://openfontlicense.org). The sample photos are [CC0](criar-carrossel/exemplo/fotos/CREDITOS.md).
