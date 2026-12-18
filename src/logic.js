import { PACKS, FRIDAY_IDS } from './content.js';

export const ANSWERS = ['no', 'curious', 'love'];
export const MAX_SHOWN = 4;

const saidYes = (answer) => answer === 'curious' || answer === 'love';

/** Accepts only known topics with known answers. Returns null if anything is off. */
export function cleanAnswers(packId, raw) {
  const pack = Object.hasOwn(PACKS, packId) ? PACKS[packId] : null;
  if (!pack || !raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const ids = new Set(pack.topics.map((t) => t.id));
  const clean = {};
  for (const [id, answer] of Object.entries(raw)) {
    if (!ids.has(id) || !ANSWERS.includes(answer)) return null;
    clean[id] = answer;
  }
  return clean;
}

/** Topics both people said yes to. A missing answer counts as No. */
export function allMatches(packId, a, b) {
  return PACKS[packId].topics
    .filter((t) => saidYes(a[t.id]) && saidYes(b[t.id]))
    .map((t) => ({ id: t.id, a: a[t.id], b: b[t.id] }));
}

/**
 * What the couple actually sees. When there are two or more matches, at least
 * one stays in the box, and players aren't told that it was held back. This
 * makes a missing topic harder to read, but it can't hide everything: someone
 * who says yes to all topics and sees few or none can guess the rest.
 * See "Guessing a No" in docs/SECURITY.md.
 */
export function pickShown(matches, random = Math.random) {
  const count = matches.length < 2 ? matches.length : Math.min(MAX_SHOWN, matches.length - 1);
  const pool = [...matches];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

/** Uses only what both people can already see, so a label never leaks a No. */
export function pickLabel(packId, shown) {
  if (shown.length === 0) return 'monsoon';
  if (packId !== 'main') return packId;
  if (shown.length === MAX_SHOWN && shown.every((m) => m.a === 'love' && m.b === 'love')) return 'hazard';
  if (shown.length > 1 && shown.every((m) => m.a === 'curious' && m.b === 'curious')) return 'cats';

  const count = {};
  for (const m of shown) {
    const { group } = PACKS.main.topics.find((t) => t.id === m.id);
    count[group] = (count[group] ?? 0) + 1;
  }
  const ranked = Object.entries(count).sort((x, y) => y[1] - x[1]);
  if (ranked.length > 1 && ranked[0][1] === ranked[1][1]) return 'weird';
  return { words: 'talk', control: 'menaces', senses: 'burners', distance: 'zones', fantasy: 'groupchat' }[ranked[0][0]];
}

export function reveal(packId, a, b, random) {
  const shown = pickShown(allMatches(packId, a, b), random);
  return { pack: packId, shown, label: pickLabel(packId, shown) };
}

/** The result as one player should see it. */
export const seenBy = (result, seat) => ({
  pack: result.pack,
  label: result.label,
  matches: result.shown.map((m) => ({ id: m.id, you: m[seat], them: m[seat === 'a' ? 'b' : 'a'] })),
});

/** A new box every Friday, by the player's own clock. */
export function fridayPack(date = new Date()) {
  const day = Math.floor((date.getTime() - date.getTimezoneOffset() * 60000) / 86400000);
  // 1 January 1970 was a Thursday, so day 1 was a Friday.
  return FRIDAY_IDS[(((Math.floor((day - 1) / 7)) % FRIDAY_IDS.length) + FRIDAY_IDS.length) % FRIDAY_IDS.length];
}
