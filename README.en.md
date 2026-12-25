# Skills to sell your services

[Português](README.md) · English

Claude skills for creating content and selling your services: Instagram carousels, reels, narration, videos and quotes. **The instructions and default output are in Brazilian Portuguese**; you can ask for another language in your request.

[![Carousel for a bakery, made with the skill](criar-carrossel/exemplo/previa.jpg)](criar-carrossel/)

*Five photos and one request became these six slides. The bakery is fictional.*

A skill is a playbook Claude reads before working. These tell it what to ask first, when to stop for your approval, and what to check before delivering.

## Same request, without and with the skill

![Without the skill on top, with the skill below](criar-carrossel/exemplo/antes-depois.jpg)

Same model, same photos, one attempt each.

More samples, with sound: [service reel](criar-reel-de-servico/exemplo/video.mp4), [children's animation](criar-video-infantil/exemplo/video.mp4) and [portfolio reel](criar-reel-de-sites/exemplo/reel.mp4).

## Asking for better results

[como-pedir.md](como-pedir.md) (in Portuguese) gathers advice from the creator of Claude Code, Anthropic and everyday users, with a ready-made request for each skill.

## Skills

| Skill | What it does | Works best on |
| --- | --- | --- |
| [**criar-carrossel**](criar-carrossel/) | Instagram carousels and stories from real material | Phone or computer |
| [**criar-reel-de-servico**](criar-reel-de-servico/) | Reel from clips and photos of a finished job | Phone with short clips, or computer |
| [**criar-reel-de-sites**](criar-reel-de-sites/) | Reel of digital projects running on screen | Computer |
| [**criar-narracao**](criar-narracao/) | Narration with your own ElevenLabs account | Computer; on a phone, with audio made on the ElevenLabs website |
| [**gravar-site**](gravar-site/) | Desktop video tour of a website | Computer |
| [**criar-video-infantil**](criar-video-infantil/) | Character animation for children, or a class photo retrospective | Computer |
| [**criar-orcamento**](criar-orcamento/) | Quotes and proposals in PDF | Phone or computer |
| [**criar-contrato**](criar-contrato/) | Service contracts, amendments, terminations and delivery terms in PDF, based on Brazilian law | Phone or computer |

Extras: [**criar-letra-no-telao**](criar-letra-no-telao/) (song lyrics for a projector), [**atualizar-portfolio**](atualizar-portfolio/) (add a project to your portfolio site) and [**conectar-dominio**](conectar-dominio/) (connect a custom domain on Vercel).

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

## Requirements

Image, video and PDF skills use [Node 18+](https://nodejs.org), Playwright (`npm install -g playwright`), a Chrome or Edge browser and ffmpeg. Narration also needs [Python 3.9+](https://python.org) and your own key in the `ELEVENLABS_API_KEY` environment variable. No key ships with this repository, and you should never paste yours into a chat.

## Tests

The [evals](evals/) folder has real requests and the expected behavior. Run them with `claude plugin eval .`.

## License

[MIT](LICENSE). Bundled fonts follow the [SIL Open Font License](https://openfontlicense.org).

Made by [Caio](https://github.com/caiolhdd).
