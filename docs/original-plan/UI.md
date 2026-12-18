# Farplay: UI

How the game looks, sounds and moves. Rules live in [OVERVIEW.md](OVERVIEW.md), and the build lives in [ARCHITECTURE.md](ARCHITECTURE.md).

## 1. The idea: two lights, one room

Two people are in two dark rooms, each lit by their own lamp. One light is warm and the other is cool. When they match on something, the lights meet and turn gold.

It should feel like a private late-night game. Avoid neon "adult site" styling, hearts everywhere, lingerie silhouettes and chilli emojis.

## 2. Colour

### Why these colours

- **Orange and cyan sit opposite each other on the colour wheel.** Each partner stays easy to tell apart, and the contrast creates tension.
- **Gold belongs only to the couple.** It appears for matches and shared wins, so it feels earned.
- **The background is a warm, plum-tinted near-black.** It is easy on the eyes at night and makes the two lights glow.
- **Intensity moves from pale peach to deep pink.** It gets richer as things get hotter.
- **Stop is never red.** Red would blend in with the spicy colours, so Stop is the only solid cream button on the game screen.

### Palette

| Name | Hex | Used for | Contrast on background |
|---|---|---|---|
| Night | `#170D14` | Background | - |
| Velvet | `#261722` | Cards and panels | - |
| Plum | `#35212F` | Raised items, inputs | - |
| Cream | `#FBEFE9` | Main text, Stop | 16.9 |
| Dust | `#C9AEB9` | Secondary text | 9.3 |
| Mauve | `#8A6B7B` | Borders only, not text | 4.0 |
| **Ember** | `#FF7A59` | Partner 1 | 7.4 |
| **Tide** | `#45C8D8` | Partner 2 | 9.5 |
| **Gold** | `#FFD166` | Matches and shared wins | 13.2 |

### Intensity

| Level | Name | Hex | Contrast with Night text on it |
|---|---|---|---|
| 1 | Sweet | `#FFDCC2` | 14.7 |
| 2 | Flirty | `#FFB48F` | 11.0 |
| 3 | Spicy | `#FF8A70` | 8.3 |
| 4 | Filthy | `#F2607A` | 6.1 |
| 5 | Unhinged | `#D94A8C` | 4.8 |

Normal text needs at least 4.5, so every text pairing above passes.

### Rules

- Text on any bright colour is always Night, never white.
- Ember and Tide always mean a person. Don't use them for general buttons.
- Spicy looks close to Ember, so intensity always shows its **name and filled dots**, never colour alone.
- Use flat colour. The only gradient is Ember meeting Tide at a match.

```css
:root {
  --night: #170d14;
  --velvet: #261722;
  --plum: #35212f;
  --cream: #fbefe9;
  --dust: #c9aeb9;
  --mauve: #8a6b7b;
  --ember: #ff7a59;
  --tide: #45c8d8;
  --gold: #ffd166;
  --level-1: #ffdcc2;
  --level-2: #ffb48f;
  --level-3: #ff8a70;
  --level-4: #f2607a;
  --level-5: #d94a8c;
}
```

## 3. Type and shape

| Use | Font | Size |
|---|---|---|
| Card text | Bricolage Grotesque, 600 | 28px |
| Screen titles | Bricolage Grotesque, 700 | 24px |
| Everything else | Figtree, 400 and 600 | 16px |
| Small labels | Figtree, 600 | 14px |

- Both fonts are on Google Fonts. Host them yourself, so Google isn't told who visits.
- Sentence case everywhere
- Cards have 24px corners, and buttons are 56px tall
- Design for a 360px-wide phone first
- Keep main buttons in the bottom third, because the other hand may be holding a call

## 4. Screens

1. Landing page
2. Age check and rules
3. Create or join a room
4. Private choices: mode, kinks, limits, intensity, place
5. Lobby with up to three matches
6. Dice
7. Card
8. Punishment chooser
9. Paused
10. Recap
11. Settings, help, unlink and delete

### Kink choices

One topic at a time, so it feels like a game and not a survey.

```
+--------------------------------+
|  <            4 of 14     Hide |
|                                |
|  Blindfold                     |
|                                |
|  Eyes covered, following       |
|  their voice.                  |
|                                |
|  Only shown if you both        |
|  say yes.                      |
|                                |
|  [ No ]  [ Curious ] [ Love it]|
|                                |
|  Finish now, skip the rest     |
+--------------------------------+
```

All three answers have the same size and weight. No must not look like the wrong choice.

Include the note "Skipped topics count as No" on the finish step.

### Dice

```
+--------------------------------+
|  Rads 12      Flirty ●●○○○  9 Dev |
|                                |
|          [ 2 ]  [ 4 ]          |
|                                |
|      Dare, straight face       |
|                                |
|  [        Roll the dice      ] |
|  [           Stop            ] |
+--------------------------------+
```

Both phones show the same roll at the same time.

### Card

```
+--------------------------------+
|  Your turn          Spicy ●●●○○|
|                                |
|  Sit down, cover your eyes     |
|  and follow only my voice      |
|  for two minutes.              |
|                                |
|  Sit or lie down first         |
|            2:00                |
|                                |
|  [          Did it           ] |
|  [ Swap (2) ]  [ Punish me   ] |
|  [           Stop            ] |
+--------------------------------+
```

The card edge uses the colour of the person doing it. Stop stays in the same spot on every game screen.

### Punishment chooser

The partner sees:

```
+--------------------------------+
|  Dev chickened out.            |
|  Pick their punishment.        |
|                                |
|  ( ) Admit I'm right, with     |
|      three examples            |
|  ( ) No flirting back for      |
|      five minutes              |
|  ( ) I choose how you address  |
|      me for the rest of it     |
|  ( ) Sing me the last song     |
|      you played                |
|                                |
|  Write my own                  |
|  [       Send it over        ] |
+--------------------------------+
```

The punished player then sees **Accept** and **Not this one**.

### Place selector

Large tiles, each with a plain result: "Home with family: quiet cards only". Ask "Still at home alone?" at the start of each new game.

### Hide button

One tap shows a plain white notes page with a shopping list. Tapping the page title three times brings the game back.

## 5. Movement, sound and touch

| Moment | What happens |
|---|---|
| Dice roll | Dice tumble for about 1 second, phone buzzes on landing |
| Card reveal | Card flips once |
| Match | Ember and Tide glows meet and turn gold |
| Punishment sent | Card slides in from the partner's side |
| Last 10 seconds | Soft pulse each second |
| Stop | Everything stops instantly, with no animation |

- Sound is off by default
- If the phone asks for reduced motion, replace all movement with a short fade

## 6. Voice

Dry, cheeky and on both players' side.

| Moment | Copy |
|---|---|
| Waiting for partner | "They're picking their answers. Act natural." |
| Punishment chosen | "You could have just done the dare." |
| Nothing matched yet | "Sweet cards tonight. You can change answers any time." |
| Paused | "Game paused. Check in with each other." |
| Connection lost | "Connection dropped. Your card is saved." |
| End | "Good game. Go drink some water." |

**Turn the jokes off** for age checks, limits, Stop, reports, unlinking and deleting. Use plain words there.

Never joke about someone saying No or pressing Stop.

## 7. How modes feel

| Mode | Change |
|---|---|
| Virgin and First-timers | More space, short explainers, level 1 to 3 colours only |
| Regular | The default |
| After dark | Darker panels, slower reveals, level 4 and 5 colours appear |
| Quickie | Ten-step progress bar, faster animations |
| Reunion | Gold used more, with cards collecting in a box |

## 8. Android edition

Same fonts, dice and two-light idea, with levels 1 and 2 only. It has no kink, After dark or Virgin mode screens, and its store images show only sweet cards.

## 9. Admin

Plain and fast, built for a laptop.

- **Cards:** searchable table with type, level, topics, status and skip rate
- **Editor:** form on the left, live phone preview on the right
- **Import:** upload a CSV, see errors, then confirm
- **Review queue:** approve or return drafts
- **Packs:** pick cards and a release date
- **Reports:** list with actions and notes

## 10. Check before release

- Everything works with a screen reader and keyboard
- Buttons are at least 48px
- Text can grow to 200% without breaking
- Meaning never depends on colour alone
- Nothing private shows in the browser tab, notifications or app switcher where the phone allows it
- Stop is visible without scrolling on a 360 by 640 screen
