# Safety Match

A private quiz for two adults. Each person answers alone, and only the things both said yes to are revealed.

*Safety Match is a working name.*

## Run it

```bash
npm install
```

```bash
npm start
```

Then open http://localhost:4321.

Opening `dist/index.html` directly also works, but only for the "One phone" game.

## Change things

| What | Where |
|---|---|
| Questions, dares, safety tips, label names | `src/content.js` |
| Landing page text | `index.html` |
| Colours, type and layout | `src/styles.css` and `INK` in `src/labels.js` |
| Label drawings | `src/labels.js` |
| 3D matchbox scene | `src/scene.js` |
| Matching and privacy rules | `src/logic.js` |
| Two-phone server | `server.mjs` |

Run `npm test` after changing anything in `logic.js` or `server.mjs`.

## Privacy rules the tests protect

- A No, or a skipped question, is never revealed.
- With two or more matches, one is always held back, and players aren't told.
- Raw answers are deleted when the second person finishes.
- Matches are deleted after 24 hours, or when either person presses delete.

## Before it goes public

- Get legal advice on the wording and the age check.
- Host it with HTTPS on a service that accepts adult topics.
- Games are kept in memory, so restarting the server ends games in progress. It must run as a single copy.
- Behind a proxy, every visitor shares one address for the 40-games-an-hour limit. Change `limit()` in `server.mjs` to use the proxy's visitor address.
