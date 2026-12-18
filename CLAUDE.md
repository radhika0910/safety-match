# Safety Match

A private quiz for two adults. Both answer alone, and the app reveals only what they both said yes to. Read this first, then open the linked file for the task.

## The idea in one line

It's hard to say "I'm into this" out loud, so the app says it for you, **only if your partner said it too.**

## What must not be lost

1. **The reveal is the product.** Little effort, then a real surprise. Don't turn it into a long survey.
2. **Never show a No.** One-sided answers never leave the server.
3. **The matchbox world.** Everything comes from printed Indian matchbox labels. See [docs/DESIGN.md](docs/DESIGN.md).
4. **Dry, warm humour.** It teases both people and never shames anyone.
5. **Suggestive, never graphic.** This keeps the legal risk lower.

## Hard rules

- 21 and over, with both people agreeing to play.
- No explicit wording, photos, audio or video. Dares stay flirty and clothed.
- No text written by users for other users.
- Nothing about minors, family, drunkenness, force, or pressuring a partner.
- Never store, log, count or send to analytics: topics, answers, matches or label names. A label hints at what the couple matched on.
- No outside scripts, fonts or trackers. Everything is served from our own site.
- A label may only use matches both people can already see.
- Don't claim the app hides everything. See "Guessing a No" in [docs/SECURITY.md](docs/SECURITY.md).
- Keep the one-phone game working with no server.

## Current stage: Round 1

Version 0.1, tested by Radhika and her boyfriend. Don't build ahead of the round we're in. [docs/ROADMAP.md](docs/ROADMAP.md) lists what each round needs.

**Planned, not built:** hosting, visit counts, privacy and terms pages, security testing, payments.

## Commands

| Task | Command |
|---|---|
| Run | `npm start`, then http://localhost:4321 |
| Test | `npm test` |
| Build only | `npm run build` |

## Where things are

| Change | File |
|---|---|
| Words, questions, labels | `src/content.js` |
| Matching and privacy rules | `src/logic.js` |
| Screens | `src/main.js` |
| 3D scene | `src/scene.js` |
| Label art | `src/labels.js` |
| Server | `server.mjs` |

`dist/` is generated, so never edit it by hand.

## Before saying something is done

1. Run `npm test`.
2. Look at the changed screen at 1440 × 900, 390 × 844 and 375 × 667.
3. Play one full game if the quiz, reveal or server changed.
4. Check it with reduced motion if anything moves.
5. If data handling changed, update [docs/PRIVACY.md](docs/PRIVACY.md) and the privacy section in `index.html`.

## Skills in this folder

- **safety-match:** writing questions, adding Friday boxes and labels, and changing screens
- **immersive-section:** the guide used to make the 3D scroll scene. Use it for new 3D sections

## Decisions already made

| Decision | Why |
|---|---|
| A quiz, not the full dare game | Lower legal risk, less work, and the reveal was the best part |
| Website first, no Play Store | Google Play bans fetish content |
| No accounts | People won't sign in to something this private |
| Free until Round 4 | Stripe bans adult products, and we need proof that people want it |
| Show at most four matches and hold one back | Keeps some mystery and makes missing topics harder to read |
