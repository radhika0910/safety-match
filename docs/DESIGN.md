# Design and voice

## The world

A printed Indian matchbox: flat inks, thick frames, sun rays and slightly cheeky drawings. "Safety match" is printed on real boxes, and here a match is something you share.

**The story in five beats:** the box is closed, it opens, you go into the dark, two matches touch and light, and the box closes on everything else.

## Colours

| Name | Hex | Used for |
|---|---|---|
| Ink | `#16203f` | Text, buttons, the dark |
| Paper | `#fbeed2` | Cards, text on dark colours |
| Vermilion | `#e0331f` | The brand box, strong moments |
| Marigold | `#f7ab1b` | Flames, highlights |
| Peacock | `#0b7a75` | Calm and waiting screens |
| Pink | `#f291b2` | Home and results |

Use full, flat colour. One background colour per screen. Text on pink and marigold is Ink, and text on ink, peacock and vermilion is Paper.

## Type

- **Shrikhand** for headings, names and labels
- **Anek Latin** for everything else

Both are served from our own files.

## Shapes and movement

- Square corners and thick borders
- Hard, offset shadows, like a misprint
- Movement copies the object: boxes slide, matches strike, light spreads, labels get stamped
- Every answer leaves the screen the same way, so someone watching learns nothing

## Keep it from looking like a generic AI site

Avoid gradients as decoration, glass cards, glowing blobs, rounded white boxes, icon grids, emoji as icons, and text that simply fades up. If a new screen could belong to any other app, add something from the matchbox world or remove what makes it generic.

## Voice

Dry, warm and a little rude about everybody equally.

| Moment | Line |
|---|---|
| Passing the phone | "Pass the phone. Look at the ceiling." |
| Invite | "Somebody likes you" |
| Candle wax | "Warm drops and held breath. Buy the proper candle." |
| No matches | "Nothing lit tonight. Damp matches dry." |

- Use short sentences and everyday words.
- Use small Indian details when they fit: biryani, dupatta, the office, the group chat.
- **Drop the jokes** for age checks, safety tips, privacy, errors that lose work, and deleting.
- Never joke about someone saying No.

## Adding a question

Every topic in `src/content.js` has:

| Field | What it is | Example |
|---|---|---|
| `name` | 1 to 4 words | Tied hands |
| `line` | One funny, honest sentence | A ribbon, a tie, a very old dupatta. |
| `ask` | A question that starts a real conversation | Would you rather do the knot or wear it? |
| `dare` | Flirty, clothed, works over a call | Hands behind your back for three minutes. |
| `tip` | Needed for anything physical or emotional | Never alone and never near the neck. |

Check that it works for any gender, works long distance, isn't graphic, and gives a nervous person an easy way to say No.

## Adding a Friday box

1. Add a box with five topics to `friday` in `src/content.js`.
2. Add a label with the same `id` to `LABELS`, including `friday: true`.
3. Draw its picture in `MOTIFS` in `src/labels.js`.
4. Run `npm test`, then look at the label on the shelf.

There are four boxes, so they repeat after four weeks. **Write at least four more before the Reddit round.**
