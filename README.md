# Safety Match

**A private quiz for two that shows only what you both said yes to.**

Two people answer 15 questions alone: No, Curious or Love it. When both finish, they strike a match to reveal each thing they have in common. Then they get a collectible matchbox label.

*Version 0.1, for private testing. For adults aged 21 and over. Safety Match is a working name.*

## Run it

You need [Node.js](https://nodejs.org). Version 24 is the one it has been tested on.

```bash
npm install
```

```bash
npm start
```

Open http://localhost:4321.

| Way to play | What it needs |
|---|---|
| **One phone:** answer, then pass it over | Works anywhere, even by opening `dist/index.html` after a build |
| **Two phones:** answer, then send a link | The server. On a laptop, the link only opens on that laptop |

## What's in it

- A 3D scroll scene where you travel into a giant matchbox
- 15 main questions, plus four five-question Friday boxes that rotate
- A drag-to-strike reveal, with a question, a flirty dare and a safety tip
- 13 matchbox labels to collect, save and share
- A plain version of the landing page if 3D can't load

## How it works

```
Person A answers ──> server keeps the answers in memory ──> link for Person B
                                                                  │
Both see the matches <── matches worked out, answers deleted <── B answers
```

In the one-phone game, nothing is sent to a server.

| File | What it does |
|---|---|
| `src/content.js` | Every question, dare, safety tip and label name |
| `src/logic.js` | Matching rules, labels and the Friday rotation |
| `src/main.js` | Every game screen |
| `src/scene.js` | The 3D matchbox |
| `src/labels.js` | Label drawings and print colours |
| `src/styles.css` | Layout, type and colour |
| `index.html` | Landing page |
| `server.mjs` | The two-phone server |
| `test/game.test.mjs` | Tests for matching, privacy and the server |

## Test it

```bash
npm test
```

Run this after any change to `logic.js`, `content.js` or `server.mjs`.

## Privacy today

- There are no accounts, names, emails or analytics.
- The site never shows a No, or a topic only one person liked.
- Raw answers are deleted when the second person finishes.
- Matches are deleted within about 24 hours, or when either person presses delete.
- The browser remembers collected labels, never answers.

**Known limit:** someone who says yes to everything can sometimes guess what their partner refused. See [Guessing a No](docs/SECURITY.md#guessing-a-no).

## Not built yet

Hosting, visit counts, a privacy policy page, payments and a feedback form. The [roadmap](docs/ROADMAP.md) says when each one is needed.

## Documents

| Read this | For |
|---|---|
| [CLAUDE.md](CLAUDE.md) | The idea, the rules and the current stage |
| [Roadmap](docs/ROADMAP.md) | The test rounds and what each one needs |
| [Testing](docs/TESTING.md) | What to ask testers, and a place for their answers |
| [Design](docs/DESIGN.md) | The look, the voice and how to add content |
| [Tracking](docs/TRACKING.md) | Counting returning couples without spying on them |
| [Privacy](docs/PRIVACY.md) | Draft privacy policy and terms |
| [Security](docs/SECURITY.md) | Known weaknesses and the security test plan |
| [Original plan](docs/original-plan/README.md) | The bigger game this grew out of |
