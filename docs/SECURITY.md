# Security and VAPT plan

VAPT means vulnerability assessment and penetration testing. The first part looks for weak spots, and the second tries to break in through them.

**Status: no full security test has been done.** The automated tests cover the matching rules and basic access. That isn't the same thing.

> Keep this file private. It lists weaknesses.

## What we're protecting

1. **Answers and matches.** A leak could hurt someone's relationship, job or safety.
2. **The fact that someone played at all.**
3. The site staying online, and later, payments.

**Who might attack:** a curious or controlling partner, someone who finds the link, bored internet users, bots, and anyone who gets into the hosting account.

## Already in place

- Random 12-character game codes and separate secret keys for each player
- Only known topics and answers are accepted, up to 4 KB
- Raw answers deleted when both finish, and games removed after about 24 hours
- Browser security headers, including a content security policy
- No outside scripts, and page text is never inserted as code
- The game code sits after the `#` in the link, so browsers don't send it when loading the page
- `npm audit` found no known problems on 19 December 2026

## Known weaknesses

### Guessing a No

Someone can answer Love it to everything. They then see up to four of their partner's yeses. If they see **fewer than four**, they can work out that their partner said yes to very little. If they see none, their partner said No to everything.

Playing again also helps them, because the matches shown are picked at random each time.

**This can't be fully fixed**, because matching always gives something away. Ways to reduce it:

- Say it plainly before people play
- Limit how often a pair can replay the same box
- Say gently when somebody has picked yes for everything, without telling their partner

Decide on this after Round 1.

### The rest

| Weakness | Risk | Fix before |
|---|---|---|
| **The first person to open the link and answer becomes the partner.** A wrong recipient would see matches | High | Friends: warn people when sharing. Reddit: add a short code said aloud |
| Behind a host, all visitors may share one address, so the limit of 40 new games an hour could block everyone | Medium | Friends |
| Only making games is limited. Other requests aren't | Medium | Friends |
| No HTTPS setting, because it only runs on a laptop | High once online | Friends |
| Games live in memory, so a restart ends them | Low | Reddit |
| The hosting company may log addresses | Medium | Friends: check and disclose |
| An unlocked phone shows results that are still open | Medium | Reddit: add a quick-hide button |
| Whoever runs the server could read waiting answers | Medium | Reddit: limit access, explore encrypting on the phone |
| Page titles and link previews could reveal what the site is | Medium | Friends: check in WhatsApp |

## Test plan

### Stage 1: before friends, about the basics

- [ ] Fix every row marked "Friends" above
- [ ] Run `npm test` and `npm audit`
- [ ] Turn on two-step login for GitHub, the domain and the host
- [ ] Check that no passwords or keys were ever committed to git
- [ ] Try to open a game without its key, with the other player's key, and after deletion
- [ ] Check that server logs contain no codes, keys or answers

### Stage 2: before Reddit, the full VAPT

**Assessment**

- [ ] Go through the OWASP Top 10:2025, one category at a time
- [ ] Use OWASP ASVS 5.0 as the checklist
- [ ] Scan a test copy with OWASP ZAP
- [ ] Check the live headers and HTTPS setup

**Penetration test, using the OWASP Web Security Testing Guide**

| Try to | Expected result |
|---|---|
| Guess or reuse game codes | Fails, and repeated tries are slowed |
| Read the partner's one-sided answers | Never possible, in any response |
| Answer as the partner twice, or both at the same moment | Only one succeeds |
| Send broken, huge or unexpected data | Clean refusal, with no crash |
| Put code into every input and link | Nothing runs |
| Flood the server with games | It slows the sender, and others can still play |
| Delete someone else's game | Refused |
| Find answers in logs, browser storage, history or backups | Nothing found |
| Open the site inside another website | Blocked |

**Who does it**

1. Claude can do a first code review and write attack tests.
2. Then ask someone who didn't build it. A security student or developer friend is a good low-cost start.
3. **Pay a professional before taking money.** Ask for a written report and a retest.

Only test your own copy. Ask the hosting company before running heavy tests on its servers.

### Stage 3: before payments

- [ ] Repeat Stage 2 for the payment flow
- [ ] Never handle card details ourselves
- [ ] Check that payment records don't reveal topics or matches

## Deciding what blocks a launch

| Level | Example | Rule |
|---|---|---|
| Critical | Anyone can read answers | Take the site down and fix it |
| High | The wrong person can see matches | Fix before launching |
| Medium | Someone can slow the site | Fix before Round 3 |
| Low | A missing minor header | Put it on the list |

## If something leaks

1. Take the site offline.
2. Save the logs, without copying private answers.
3. Work out what was exposed and for how long.
4. Fix it, then get someone else to check the fix.
5. Get legal help on who must be told, and how quickly.
6. Say plainly on the site what happened. Without accounts, we can't message players directly.

## Findings log

| Date | Found by | Problem | Level | Fixed on | Rechecked by |
|---|---|---|---|---|---|
| 19 Dec 2026 | Claude | Site copy said a missing topic "proves nothing" | Medium | 19 Dec 2026 | |

## Sources

- [OWASP Top 10:2025](https://owasp.org/Top10/2025/0x00_2025-Introduction/)
- [OWASP ASVS](https://owasp.org/projects/asvs)
- [OWASP Web Security Testing Guide](https://owasp.org/projects/web-security-testing-guide)
