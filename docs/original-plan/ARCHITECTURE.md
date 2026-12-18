# Farplay: architecture

How the game is built. Game rules live in [OVERVIEW.md](OVERVIEW.md), and screens live in [UI.md](UI.md).

## 1. Main decisions

| Part | Choice | Why |
|---|---|---|
| Website | React, TypeScript, Vite, installable as a PWA | You already know React, and it works on every phone |
| Backend | Supabase: Postgres, login, realtime, Edge Functions | One service covers it all |
| Hosting | Cloudflare Pages | Static hosting. Its self-serve terms don't single out adult content |
| Admin | Separate React app on its own address | Admin code never reaches players |
| Android | Capacitor, built from a separate sweet edition | Reuses the same code |
| Video calls | Not included | Couples use their own app, so no intimate media touches our servers |

**Check the hosting rules again before launch.** Supabase's policy does not mention legal adult content. Vercel bans "obscene" content without defining it, so I avoided it. Cloudflare has new terms from 15 January 2027. Email both companies and keep their replies.

## 2. The big picture

```
 Partner A's phone                        Partner B's phone
        |                                         |
        |  actions: roll, done, swap, stop        |
        +-------------------+---------------------+
                            v
                    Edge Functions
        (check the rules, pick the card, save the result)
                            |
                            v
                        Postgres
                            |
                            v
              Realtime: "the game changed" to both

 Admin app  --->  Admin Edge Functions  --->  Cards in Postgres
```

**The server is the referee.** Phones ask, and the server decides. A phone never receives the partner's answers or the list of possible cards.

## 3. Folder layout

```
farplay/
  apps/
    web/            full game
    admin/          card management
    android/        sweet edition, Capacitor
  packages/
    game-rules/     pure functions: matching, card picking, points
    ui/             shared buttons, dice, cards, colours
  supabase/
    migrations/     database changes
    functions/      Edge Functions
    seed/           starting cards as CSV
```

`game-rules` has no database or screen code, so every consent rule can be tested on its own.

## 4. Database

### People

| Table | Main fields | Notes |
|---|---|---|
| `profiles` | id, nickname, age_confirmed_at, rules_version | Store that the age check passed, not the birth date |
| `couples` | id, invite_code_hash, code_expires_at, status | Code works once and expires in 15 minutes |
| `couple_members` | couple_id, user_id | Maximum two per couple |
| `preferences` | user_id, answers_encrypted, updated_at | Love it, Curious and No answers, plus limits |

### Cards

| Table | Main fields |
|---|---|
| `topics` | id, name, kind (`kink` or `limit`), explainer, safety_note |
| `cards` | id, type, text, level 1 to 5, timer_seconds, safety_note, status, is_public, edition |
| `card_topics` | card_id, topic_id |
| `card_modes` | card_id, mode |
| `places` | id, name, max_level, allows_public |
| `card_places` | card_id, place_id |
| `packs` | id, name, goes_live_at |

- `type`: truth, dare, together, punishment, guess, mission
- `status`: draft, review, live, retired
- `edition`: full, sweet

### Games

| Table | Main fields | Kept for |
|---|---|---|
| `games` | id, couple_id, state, mode, max_level, turn_user_id, version | Deleted after 90 days |
| `game_players` | game_id, user_id, place_id, public_ok, swaps_left, points | Deleted after 90 days |
| `rounds` | id, game_id, player_id, card_id, state, ends_at | Deleted after 90 days |
| `punishment_offers` | round_id, four card_ids, chosen_id, custom_text_encrypted | Custom text deleted when the game ends |
| `saved_cards` | couple_id, card_id | Until removed |

### Running it

| Table | Main fields |
|---|---|
| `card_stats` | card_id, shown, done, swapped, refused |
| `reports` | id, reporter_id, reason, status |
| `admin_log` | admin_id, action, item, time |

`rounds` shows which cards a couple played, which hints at their kinks. Treat it as private, just like `preferences`.

## 5. How a card is picked

This is the most important code in the product.

1. Load both players' answers, places, mode and intensity.
2. Set the highest level to the **lowest** of: both intensities, the mode's limit, and the place limit of the person doing it.
3. Keep only live cards of the rolled type at or below that level.
4. Remove a card if **either** player said No to, or did not answer, **any** topic on it.
5. Remove cards that don't fit the place or mode.
6. Remove public cards unless both players turned them on.
7. Remove cards this couple saw in the last 90 days.
8. Pick at random: 60% topics both love, 30% topics with a Curious, 10% no-topic cards.
9. Save the card to the round, then tell both phones.

**If nothing is left:** allow older cards first, then lower the level. If it is still empty, offer a mini-game. Never loosen a No.

```ts
export function isAllowed(card: Card, a: Player, b: Player, doer: Player) {
  const maxLevel = Math.min(
    a.intensity, b.intensity,
    MODE_MAX[a.mode], MODE_MAX[b.mode],
    doer.place.maxLevel,
  );

  return (
    card.status === "live" &&
    card.level <= maxLevel &&
    card.topics.every((t) => saidYes(a, t) && saidYes(b, t)) &&
    card.places.includes(doer.place.id) &&
    card.modes.includes(gentlerMode(a.mode, b.mode)) &&
    (!card.isPublic || (a.publicOk && b.publicOk))
  );
}

// Missing answers count as No.
const saidYes = (p: Player, topic: string) =>
  p.answers[topic] === "love" || p.answers[topic] === "curious";
```

For cards done together, check **both** places, not only one. Golden shower dares need Love it from both, so that topic carries a stricter `dare_requires_love` setting.

Punishments use the same function, with the punished player as the doer.

## 6. Game states

```
waiting -> setup -> ready -> rolling -> card_shown
                                           |
              +----------+---------+-------+
              v          v         v       v
            done       swap    punishment  stopped
              |          |         |       |
              |     card_shown     |    paused -> ready or ended
              v                    v
          next turn  <-------------+
```

Punishment has its own steps: `offered -> chosen -> accepted -> done`, or `declined -> offered` once.

- Each action sends the game `version`. An old version is refused, so double taps can't break a game.
- Timers use `ends_at` from the server, so both phones count down together.
- On reconnect, the phone asks for the current game instead of replaying messages.
- **Stop skips every queue.** It works in any state, and hides the card on the phone at once, even offline.

## 7. Server actions

| Function | Who can call it | What it does |
|---|---|---|
| `create-couple`, `join-couple` | Logged-in player | Makes or uses an invite code |
| `save-preferences` | The owner only | Encrypts and stores answers |
| `start-game` | Either partner | Sets mode and level |
| `roll` | Player whose turn it is | Rolls dice and picks a card |
| `finish-round` | Either partner | Done, reaction, points |
| `swap` | Player doing the card | Deals another card |
| `offer-punishments` | Server, after Punish me | Sends four to the partner |
| `choose-punishment` | The partner only | Picks one or writes one |
| `answer-punishment` | Punished player only | Accepts or declines |
| `stop` | Either partner | Pauses at once, records no name |
| `unlink`, `delete-account` | The owner | Removes access and data |

## 8. Custom punishments

Free text can break every rule above, so it gets extra checks:

1. Maximum 140 characters, with no links, phone numbers or emails.
2. A blocklist catches minors, violence, money and requests for photos.
3. The punished player reads it and must accept it.
4. The text is encrypted, and deleted when the game ends.

A blocklist will miss things. **The player's right to decline is the real protection.**

## 9. Security and privacy

- Turn on Row Level Security for every table. Players can read only their own couple's games.
- No phone can read `preferences` for anyone but its owner, or read `cards` directly.
- Encrypt answers and custom text inside Edge Functions. Keep the key in function secrets, outside the database.
- Use private realtime channels that check couple membership.
- Send "game changed" messages with no card text in them.
- Limit how often codes can be tried: five wrong tries, then a 15-minute wait.
- Keep kinks, card text and custom text out of logs, analytics and error reports.
- Notifications always say "Your turn".
- No advertising trackers.

**An honest limit:** the admin page never shows private answers, but whoever holds the database and key could technically decrypt them. The privacy policy must not claim otherwise.

## 10. Admin

- Separate address, with login and an authenticator app code
- Admin rights are checked on the server for every action, not by hiding buttons
- No sign-up page. Add admins by hand in the database
- Every change is recorded in `admin_log`
- A card can't go live without a type, level, topic check, place and mode

### CSV format for starting cards

```csv
type,text,level,topics,places,modes,is_public,edition,safety_note
truth,"What did I do on our first call that you still think about?",1,,all,all,false,sweet,
dare,"Sit down, cover your eyes and follow only my voice for two minutes.",3,blindfold,home_alone|hotel,regular|after_dark,false,full,"Sit or lie down first"
```

Show every error before importing, and import nothing if any row is broken. New cards arrive as drafts.

## 11. Android edition

- Its own Supabase project, holding only cards marked `sweet`
- No kink screens, kink names or links to the full site in the app
- Build check that fails if any `full` card or kink text is included
- Play Console content rating filled in honestly

**Why a separate database:** if the dark cards aren't there, a bug can't show them to Google's reviewers or Play users.

## 12. What to test

These must pass before every release:

- A No from either player blocks the card, for every topic
- A missing answer behaves like No
- Level never goes above the lowest limit
- Office and family places never deal a card above their limit
- Punishments and wildcards follow the same rules as dares
- Stop works in every state and never gives a punishment
- One player can't read the other's answers through the API
- Someone outside the couple can't read or join the game
- Two people tapping at once creates only one round
- A dropped connection returns to the right card

For the first five, generate thousands of random players and cards and check that no blocked card is ever dealt.

## 13. Build order

1. `game-rules` with its tests
2. Database, Row Level Security and 60 starting cards
3. Pairing and the private choices screens
4. Dice, cards, Stop and realtime
5. Punishments
6. Admin
7. Landing page, help, privacy policy and terms
8. Private test with real couples

Payments and Android come later. See the phases in [OVERVIEW.md](OVERVIEW.md).

## 14. Open questions

- Is a date of birth check enough for 21 and over in India?
- What does India's data protection law require for this kind of information?
- Will Supabase and Cloudflare confirm in writing that they accept this?
- Which payment company will approve an Indian seller for this product?

## Sources

- [Supabase acceptable use policy](https://supabase.com/aup)
- [Vercel acceptable use policy](https://vercel.com/legal/acceptable-use-policy)
- [Cloudflare self-serve agreement](https://www.cloudflare.com/terms/)
