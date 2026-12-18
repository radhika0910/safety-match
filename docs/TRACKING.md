# Counting returning couples

**Status: planned for Round 3. Nothing is tracked today.**

## The idea

**The phone remembers, and the server only counts.**

Most apps give every visitor an ID and follow it. We can't do that on a site about private tastes. Instead, the browser keeps two small facts about itself: the date of the last finished game, and how many games it has finished.

When a game ends, the phone works out which group it belongs to and sends only that word:

| Group | Meaning |
|---|---|
| `first` | First finished game on this phone |
| `within_7` | Last finished game was up to 7 days ago |
| `within_30` | 8 to 30 days ago |
| `later` | More than 30 days ago |

The server adds one to today's total for that group. It never learns who it was.

## What we count

| Count | What it tells us |
|---|---|
| Landing page opened | Are people arriving? |
| Quiz started | Is the landing page working? |
| First person finished | Is the quiz too long? |
| Partner opened the link | Do people actually send it? |
| Game finished, with its return group | Do couples finish and come back? |
| Second finished game, if within 7 days of the first | The return rate |
| Label saved | Is it worth sharing? |
| Friday box finished | Does the weekly box work? |
| Came from a tagged link, such as `?from=reddit` | Which community worked? |

Daily totals only, split by one-phone or two-phone.

## What we never count

Topics, answers, matches, **label names**, IP addresses, device details, exact times, or anything that links two visits together.

## The numbers to watch

| Number | How to work it out | First target |
|---|---|---|
| **Return rate** | Couples with a second game within 7 days ÷ couples with a first game | 20% |
| Finish rate | Games finished ÷ quizzes started | 60% |
| Partner rate | Partners who opened ÷ links made | 70% |
| Label save rate | Labels saved ÷ games finished | 30% |

The targets are guesses. The first 100 couples will show what is normal.

**Return rate matters most.** For a fair number, compare people who first played in one week with second games over the following week.

## Where this is wrong

- A cleared browser, private window or new phone looks like a new couple.
- One person playing with two partners looks like one returning couple.
- Both phones finish the same game, so **only the first person's phone counts it**.
- Totals can't explain why somebody left. That's what [TESTING.md](TESTING.md) is for.
- Anyone can send fake counts, so limit requests and distrust sudden jumps.

## How to build it

1. Save `{ games, lastDay }` in the browser when a game ends.
2. Add one server route that accepts only names from a fixed list. Refuse everything else.
3. Store daily totals in a small database, because the server's memory is wiped on restart.
4. Make a password-protected page that shows the numbers above.
5. Hide any daily total below five, so a quiet day can't point to one couple.
6. Respect browsers that ask not to be tracked, and add an off switch on the privacy page.
7. Test that no topic, match or label name can ever be sent.

**Change the wording on the site on the same day.** It currently says nothing follows you around. Suggested replacement: "We count games, not people. Your phone remembers when you last played, and we only add one to a total."

## Until then

In Rounds 1 and 2, ask people. With eight couples, a message tells you more than a chart.
