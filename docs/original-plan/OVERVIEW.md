# Farplay: game overview

*Farplay is a working name. Check the domain, trademarks and app stores before using it.*

**A live dice, truth and dare game for long-distance couples aged 21 and over.** Each partner privately picks what they like and what is off limits. The game only deals from what both said yes to, so every roll is a surprise but never a nasty one.

Related files: [ARCHITECTURE.md](ARCHITECTURE.md) for how it is built, [UI.md](UI.md) for how it looks.

## 1. Read this first: four things that shape the product

| Finding | What we do |
|---|---|
| **Google Play bans the dark version.** Its policy bans content "intended to be sexually gratifying" and lists sex guides and fetishes as violations. | The full game lives on the website, which can be installed to the home screen. A separate, softer app goes on Play (section 11). |
| **Many payment companies refuse adult products.** Stripe and Lemon Squeezy both prohibit them. CCBill markets itself to adult businesses. | Launch free. Get written approval from a payment company before building payments. |
| **Indian law is strict.** Sections 67 and 67A of the IT Act cover publishing obscene and sexually explicit material online, and can carry prison time. | **Talk to a lawyer before any public launch.** Keep cards suggestive, not graphic. Host no photos or videos. |
| **Kink answers are very private data.** A leak could seriously hurt someone. | Collect little, encrypt it, never show it in analytics, and make deletion one tap. |

## 2. Who it is for

- Couples aged 21 to 25 living in different cities, usually on a call while they play
- Adventurous couples who want new ideas
- Couples who are curious but shy about saying so first
- Virgins and first-timers who want fun without pressure

**The real hook:** it is hard to say "I'm into this" out loud. Here, a kink is only revealed when **both** people picked it.

## 3. How a game works

1. One partner creates a room and shares a 6-character code.
2. Both confirm they are 21 or over and agree to the rules.
3. Each privately picks a mode, kinks, limits, intensity and place.
4. The game shows up to three matches. The rest stay a surprise.
5. They take turns to roll two dice.
6. A card appears. The player does it, swaps it or takes a punishment.
7. The partner reacts, and the turn passes.
8. The game ends with a short recap and cards saved for when they next meet.

### The two dice

| Roll | Die 1: what you get | Die 2: the twist |
|---|---|---|
| 1 | Truth | No twist |
| 2 | Dare | Against a 60-second timer |
| 3 | Truth or dare, you choose | Whisper it |
| 4 | Mini-game | Keep a straight face |
| 5 | Dare together | Partner adds one rule |
| 6 | Wildcard | Double points |

### Points

- Complete a card: 1 to 5 points, matching its intensity
- Complete a punishment: 1 point
- Highest score picks a reward from the matched list

## 4. Choosing what you are into

Every topic gets one private answer: **Love it**, **Curious** or **No**. Anything unanswered counts as No.

| You | Partner | What happens |
|---|---|---|
| Love it | Love it | Dealt often, may be shown as a match |
| Love it or Curious | Curious | Dealt sometimes, starting with truths |
| Any | No | Never dealt. Nobody is told who said no |

**Never show the full match list.** If you loved something and it was missing from the list, you would know your partner refused it.

### Starting topics

Long distance changes what is possible, so each topic has its own version.

| Topic | Long-distance version | Built-in rule |
|---|---|---|
| Dirty talk and teasing | Voice and text prompts | None extra |
| Praise | Compliments on demand | None extra |
| Roleplay | Characters and scenes on a call | None extra |
| Control and BDSM | Permission, orders, countdowns | Roles agreed before starting. No pain by default |
| Solo play together | Partner-guided, stop and go | Private places only |
| Toys | Partner decides when and how long | Only if the player says they own one |
| Blindfold | Eyes covered, following a voice | Sitting or lying down, off after the timer |
| Tying up | "Hands stay where I say", or a loose ribbon | Never truly tied while alone. Never the neck |
| Candle wax | A few drops while narrating | Body-safe candle, arms or legs only, water nearby |
| Threesome | Fantasy questions and stories | Talk only. No real names |
| Cuckold | Fantasy questions and stories | Talk only. No real third person |
| Golden shower | Curiosity questions and roleplay | Starts as truths. Dares need Love it from both |
| Doing it while doing something else | Reading a recipe or folding clothes while being distracted | Never while driving, cooking or working |
| Public tease | Secret texts and hidden signals | See section 7 |

### Limits

Asked separately from kinks, with the same No rule:

- Pain
- Insults or degrading words
- Being loud
- Mentions of exes or other people
- Camera on
- Mess
- Anything in public
- Body parts not to mention

Players can change any answer mid-game. It applies from the next card.

## 5. Modes and intensity

| Mode | What changes | Highest intensity |
|---|---|---|
| **Virgin** | Never assumes experience. Mostly truths, flirting and "would you ever" | 3 |
| **First-timers** | First time being intimate long distance. Explains each topic first | 3 |
| **Regular** | Balanced mix | 4 |
| **After dark** | Kink-heavy, more dares and wildcards | 5 |
| **Quickie** | Ten cards, no mini-games | Set by the couple |
| **Reunion** | Builds a list for the next time they meet | Set by the couple |

Intensity levels: **1 Sweet, 2 Flirty, 3 Spicy, 4 Filthy, 5 Unhinged.**

**The gentler choice always wins.** If one picks 5 and the other picks 2, the game runs at 2. The app only says "playing at Flirty", and never who chose it. If the partners pick different modes, the game uses the gentler one.

## 6. Refusing a card

You said they must do the dare or take a punishment. That stays the core of the game, with one exception.

| Button | What happens |
|---|---|
| **Did it** | Partner reacts, points added |
| **Swap** | New card. Two per person per game |
| **Punish me** | Partner chooses the punishment |
| **Stop** | Ends the round straight away. No punishment, no questions |

**Why Stop is free:** a yes only counts if no is possible. It also protects you: an app that punishes someone for stopping a sexual act is a legal and safety problem.

Stop also works quietly. The partner sees "Game paused", not who pressed it.

### How punishments work

1. The player taps **Punish me**.
2. The partner sees **four random punishments**, already filtered by the player's limits.
3. The partner picks one, or writes their own.
4. The player accepts it, or asks for another once.
5. If they decline both, they lose 2 points and play moves on.

**Punishments should be funny or teasing.** They never involve pain without a yes, money, photos, outsiders, or ignoring the partner.

### Surprises

Surprise comes from **what** lands and **when**, never from crossing a limit.

- **Wildcard:** a random matched topic at the highest level you both agreed to
- **Secret mission:** one partner gets a task to finish before midnight without being caught
- **Plot twist:** the dare switches to the partner who rolled it
- **Ambush:** a saved card returns later in the game

## 7. Place selector

Each partner sets their own place, because they are in different cities. A card is checked against the place of **the person doing it**.

| Place | Highest intensity | Example feel |
|---|---|---|
| Home alone | 5 | Anything matched |
| Hotel | 5 | Anything matched |
| Home with family | 2 | Silent, under the blanket, text only |
| Hostel or PG with roommates | 2 | Whispering, straight-face games |
| Café or restaurant | 2 | Secret texts |
| Travelling as a passenger | 1 | Headphones and messages |
| Office or college | 1 | Sweet messages on a break |

Driving is not an option. The app says to play later.

### Public dares

Both partners must turn these on. **Nobody nearby should ever notice.**

- Allowed: secret texts, code words, hidden signals, wearing something only the partner knows about
- Never: nudity, sexual acts, involving strangers, or filming anyone

Sexual acts in public can be a crime, and bystanders have not agreed to be part of the game.

## 8. Games

**In the first version**

- **Dice:** the main truth and dare game
- **Guess me:** both answer privately, then reveal together
- **Punishment wheel:** a quick version with no truths

**Later**

- **Match deck:** swipe ideas, see only the ones you both liked
- **Director:** give orders for 60 seconds, then swap
- **Poker face:** first to laugh or react loses
- **Secret mission:** day-long tasks for days without a call
- **Reunion box:** saved cards that open when you meet

## 9. Sample cards

| Type | Level | Topic | Card |
|---|---|---|---|
| Truth | 1 | None | What did I do on our first call that you still think about? |
| Truth | 2 | Teasing | What message from me would ruin your focus at work? |
| Truth | 3 | Threesome | Describe our imaginary third. No real names, nobody we know. |
| Truth | 3 | Cuckold | Which part of the fantasy gets you: watching, hearing about it, or the jealousy? |
| Truth | 3 | Golden shower | Curious, turned off, or never thought about it? Where is your line? |
| Dare | 2 | Dirty talk | Describe tonight as if I were in the room. Whisper all of it. |
| Dare | 3 | Blindfold | Sit down, cover your eyes and follow only my voice for two minutes. |
| Dare | 3 | Control | Ask my permission before every move for the next five minutes. |
| Dare | 4 | Candle wax | Three drops of a body-safe candle on your forearm. Describe each one to me. |
| Dare | 4 | Solo play | Only when I say go. Stop when I say stop. Two minutes. |
| Dare | 3 | While doing something else | Read me a recipe in a serious voice while I try to ruin it. |
| Public | 2 | Public tease | Text me what you'd do if this café were empty. Keep a straight face. |
| Punishment | 1 | None | Send a voice note admitting I'm right, with three examples. |
| Punishment | 2 | Teasing | No flirting back for five minutes, whatever I say. |
| Punishment | 3 | Control | I choose how you address me for the rest of the game. |

### Writing rules

- One clear action, under 25 words
- Suggestive, never graphic
- Works for any gender, with no assumptions about bodies
- Possible from far away, with things most people own
- No photos, screenshots or recordings, ever
- No schoolgirl, teen, family or drunk themes
- Any physical risk needs a safety line

## 10. Admin page

Only you can open it, with a login and a second code.

- Add, edit, preview and retire cards
- Tag each card: type, level, topics, limits, modes, places, edition
- Upload many cards at once from a CSV file
- Move cards through draft, review and live
- Schedule weekly packs
- See which cards are skipped most
- Read reports and block accounts
- **Never** shows any couple's kink answers

### Starting content

| Content | Cards |
|---|---|
| Truths | 120 |
| Dares | 140 |
| Punishments | 60 |
| Public dares | 30 |
| Guess me questions | 50 |
| **Total** | **400** |

### Keeping it fresh

- A couple does not see the same card again for 90 days
- Add about 20 cards a week
- Review any card skipped more than 40% of the time
- Couples can suggest cards, which you approve by hand
- AI can help draft, but a person approves every card before it goes live

## 11. Website and Android

| | Website: full game | Android: Play edition |
|---|---|---|
| Content | All topics, levels 1 to 5 | Sweet and flirty only, levels 1 and 2 |
| Kink selection | Yes | No |
| Play Store | No, install from the browser | Yes |
| Order | First | Second |

**Do not link the Android app to the dark version, or hide the dark version inside it.** That could get your developer account suspended.

I'm assuming your "Google developers pack" is a Play Console account. If it is a **personal account created after 13 November 2023**, Google requires a closed test with at least 12 testers for 14 days in a row before you can publish.

## 12. Safety and privacy rules

- 21 and over only, with a date of birth check. This is a declaration, not proof, so ask the lawyer whether it is enough.
- The app has no photo, video or call feature. Couples use their own call app.
- Nicknames are enough. No real names needed.
- Notifications only say "Your turn".
- A hide button switches to a plain notes screen.
- Custom punishments are deleted when the game ends.
- Either partner can unlink at any time, without the other's approval.
- A help page covers pressure and unsafe relationships.

## 13. Making money

Start free to learn whether couples come back. Then test:

- **Free:** dice game, levels 1 to 3, a set of cards each week
- **Paid:** all modes, all levels, extra packs. One person pays and both play

Similar iPhone games list packs at about $4 to $6, and one lists lifetime access at $17.99. Test your own prices in India.

## 14. Build order

| Phase | What gets built | Move on when |
|---|---|---|
| **0. Check** | Lawyer call, name check, 60 cards, 5 couples playing by hand on a call | 3 of 5 couples ask to play again |
| **1. First site** | Rooms, choices, dice, punishments, Stop, place selector, admin | 20 couples finish a game |
| **2. Full site** | All 400 cards, more games, reunion list, installable | 30% of couples return within a week |
| **3. Payments** | Approved payment company, paid packs | Couples pay without being pushed |
| **4. Android** | Sweet and flirty Play edition, closed test | Approved by Google |

The targets are starting guesses. Adjust them after the first 20 couples.

## 15. Still to decide

- Final name
- Whether to open in India first, after legal advice
- Whether you want your name and @code.rads publicly linked to this
- Whether couples in the same room should be supported later

## Sources

- [Google Play: inappropriate content](https://support.google.com/googleplay/android-developer/answer/9878810)
- [Google Play: testing rules for new personal accounts](https://support.google.com/googleplay/android-developer/answer/14151465)
- [Stripe: restricted businesses](https://stripe.com/legal/restricted-businesses)
- [Lemon Squeezy: prohibited products](https://docs.lemonsqueezy.com/help/getting-started/prohibited-products)
- [CCBill](https://ccbill.com)
- [India blocks platforms over obscene content](https://www.outlookbusiness.com/deeptech/tech/india-blocks-25-ott-platforms-for-streaming-obscene-content-under-it-act)
- App Store prices: [packs](https://apps.apple.com/us/app/-/id6451455084), [lifetime](https://apps.apple.com/us/app/-/id6754884524)

Checked 19 December 2026. This is not legal advice.
