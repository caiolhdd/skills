# Skills to sell your services

[Português](README.md) · English

Claude skills for creating content and selling your services: prospecting, Instagram carousels, reels, videos, prototype pages, quotes and contracts. **The instructions and default output are in Brazilian Portuguese**; you can ask for another language in your request.

[![Carousel for a bakery, made with the skill](carrossel-instagram/exemplo/previa.jpg)](carrossel-instagram/)

*Five photos and one request became these six slides. The bakery is fictional.*

A skill is a playbook Claude reads before working. These tell it what to ask first, when to stop for your approval, and what to check before delivering.

## Same request, without and with the skill

![Without the skill on top, with the skill below](carrossel-instagram/exemplo/antes-depois.jpg)

Same model, same photos, one attempt each.

More samples, with sound: [service reel](reel-de-servico/exemplo/video.mp4), [children's animation](video-animado-infantil/exemplo/video.mp4) and [portfolio reel](reel-de-portfolio/exemplo/reel.mp4).

## Skills

| Skill | What it does | Works best on |
| --- | --- | --- |
| [**carrossel-instagram**](carrossel-instagram/) | Instagram carousels and stories from real material | Phone or computer |
| [**reel-de-servico**](reel-de-servico/) | Reel from clips and photos of a finished job | Phone with short clips, or computer |
| [**reel-de-portfolio**](reel-de-portfolio/) | Reel of digital projects running on screen | Computer |
| [**narracao-elevenlabs**](narracao-elevenlabs/) | Narration with your own ElevenLabs account | Computer; on a phone, with audio made on the ElevenLabs website |
| [**video-tour-do-site**](video-tour-do-site/) | Desktop video tour of a website | Computer |
| [**video-animado-infantil**](video-animado-infantil/) | Character animation for children, or a class photo retrospective | Computer |
| [**prospeccao-instagram**](prospeccao-instagram/) | List of potential clients and messages ready to send | Phone or computer |
| [**pagina-prototipo**](pagina-prototipo/) | Prototype page built from someone's public profile | Computer |
| [**proposta-comercial-pdf**](proposta-comercial-pdf/) | Quotes and proposals in PDF | Phone or computer |
| [**contrato-de-servico**](contrato-de-servico/) | Service contract drafts, based on Brazilian law | Phone or computer |

Extras: [**video-letra-telao**](video-letra-telao/) (song lyrics for a projector), [**projeto-no-portfolio**](projeto-no-portfolio/) (add a project to your portfolio site) and [**dominio-na-vercel**](dominio-na-vercel/) (connect a custom domain on Vercel).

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
