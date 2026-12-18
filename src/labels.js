// Matchbox labels, drawn as flat printed shapes. Used on the page, as the
// texture on the 3D box, and as the picture people download.
import { LABELS } from './content.js';
import shrikhand from '@fontsource/shrikhand/files/shrikhand-latin-400-normal.woff2';

export const INK = { ink: '#16203f', paper: '#fbeed2', vermilion: '#e0331f', marigold: '#f7ab1b', peacock: '#0b7a75', pink: '#f291b2' };

const rays = (cx, cy, r1, r2, n, fill) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, w = Math.PI / n / 1.9;
    const p = (ang, r) => `${(cx + Math.cos(ang) * r).toFixed(1)} ${(cy + Math.sin(ang) * r).toFixed(1)}`;
    d += `M${p(a - w * 0.45, r1)}L${p(a - w, r2)}L${p(a + w, r2)}L${p(a + w * 0.45, r1)}Z`;
  }
  return `<path d="${d}" fill="${fill}"/>`;
};
const flame = (x, y, s, outer, inner) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0C-46-8-56-58-30-96C-24-76-14-74-10-84C-4-112 0-138 22-164C20-124 60-96 52-46C48-16 26 0 0 0Z" fill="${outer}"/><path d="M4-6C-20-12-24-42-6-62C0-50 6-54 10-74C28-54 34-14 4-6Z" fill="${inner}"/></g>`;
const matchstick = (x1, y1, x2, y2, stick, head, w = 16) => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI, l = Math.hypot(x2 - x1, y2 - y1);
  return `<g transform="translate(${x1} ${y1}) rotate(${a})"><rect y="${-w / 2}" width="${l}" height="${w}" fill="${stick}"/><ellipse cx="${l}" rx="${w * 1.35}" ry="${w * 0.95}" fill="${head}"/></g>`;
};

// Each motif sits around 300,352 inside a circle of about 170.
const MOTIFS = {
  // Two very proper teacups with horns
  menaces: (c) => {
    const cup = (x, flip) => `<g transform="translate(${x} 356) scale(${flip ? -1 : 1} 1)">
      <path d="M-66-46C-92-68-94-98-74-118C-74-94-62-78-40-58Z M66-46C92-68 94-98 74-118C74-94 62-78 40-58Z" fill="${c.bg}"/>
      <path d="M-70-48H70C70 20 44 56 0 56S-70 20-70-48Z" fill="${c.art}"/>
      <path d="M-66-30C-106-36-110 22-54 22" fill="none" stroke="${c.art}" stroke-width="15"/>
      <ellipse cy="-48" rx="70" ry="13" fill="${c.ink}"/><rect x="-80" y="62" width="160" height="14" rx="7" fill="${c.art}"/>
      <path d="M-34-8q12-12 24 0M10-8q12-12 24 0M-18 18q18 16 36 0" fill="none" stroke="${c.ink}" stroke-width="7" stroke-linecap="round"/></g>`;
    return cup(212, false) + cup(388, true) + flame(300, 284, 0.62, c.art, c.bg);
  },
  // Two telephone receivers, one tangled cord
  talk: (c) => {
    const phone = (t) => `<g transform="${t}"><path d="M-34-104C20-96 20 96-34 104L-62 96C-74 84-72 52-58 46L-34 50C-18 22-18-22-34-50L-58-46C-72-52-74-84-62-96Z" fill="${c.art}"/><path d="M-56-88L-64-58M-56 88L-64 58" stroke="${c.ink}" stroke-width="8" stroke-linecap="round"/></g>`;
    return `<path d="M232 452C232 520 300 520 300 470S260 430 300 410S368 520 368 452" fill="none" stroke="${c.ink}" stroke-width="11" stroke-linecap="round"/>`
      + phone('translate(420 350) rotate(6)') + phone('translate(180 350) scale(-1 1) rotate(6)')
      + `<path d="M300 322C262 292 252 262 274 248C288 240 298 250 300 262C302 250 312 240 326 248C348 262 338 292 300 322Z" fill="${c.ink}"/>`;
  },
  // Two candles leaning in
  burners: (c) => {
    const candle = (x, h, r) => `<g transform="translate(${x} 490) rotate(${r})"><path d="M-40 0V${-h}C-34 ${-h - 12} 34 ${-h - 12} 40 ${-h}V0Z" fill="${c.art}"/><path d="M-40 ${-h}C-40 ${-h - 12} 40 ${-h - 12} 40 ${-h}V${-h + 54}C40 ${-h + 74} 22 ${-h + 74} 22 ${-h + 54}V${-h + 34}C22 ${-h + 20} 4 ${-h + 20} 4 ${-h + 34}V${-h + 92}C4 ${-h + 112} -16 ${-h + 112} -16 ${-h + 92}V${-h + 40}C-16 ${-h + 28} -40 ${-h + 30} -40 ${-h + 44}Z" fill="${c.paper}"/><path d="M0 ${-h - 8}V${-h - 26}" stroke="${c.ink}" stroke-width="7"/>${flame(0, -h - 22, 0.62, c.art, c.paper)}</g>`;
    return candle(236, 190, 7) + candle(364, 150, -7) + `<rect x="168" y="486" width="264" height="22" rx="11" fill="${c.paper}"/>`;
  },
  // Two towers passing a wire
  zones: (c) => {
    const house = (x, h, f) => `<g transform="translate(${x} 500) scale(${f} 1)"><path d="M-62 0V${-h}L0 ${-h - 48}L62 ${-h}V0Z" fill="${c.ink}"/><path d="M-30 ${-h + 24}h26v36h-26zM8 ${-h + 24}h26v36H8z" fill="${c.sun}"/><rect x="-16" y="-58" width="34" height="58" fill="${c.bg}"/></g>`;
    return house(196, 148, 1) + house(404, 206, -1)
      + `<path d="M196 300C240 372 344 340 404 246" fill="none" stroke="${c.ink}" stroke-width="7"/>`
      + `<path d="M302 366C268 338 260 312 279 300C291 293 300 302 302 312C304 302 313 293 325 300C344 312 336 338 302 366Z" fill="${c.accent}"/>`
      + `<rect x="120" y="500" width="360" height="12" fill="${c.ink}"/>`;
  },
  // Lips behind a raised finger
  groupchat: (c) => `<path d="M140 352C186 282 240 262 300 296C360 262 414 282 460 352C414 440 360 466 300 466S186 440 140 352Z" fill="${c.art}"/>
    <path d="M172 354C230 340 260 350 300 358C340 350 370 340 428 354C370 384 340 388 300 388S230 384 172 354Z" fill="${c.ink}"/>
    <path d="M270 520V262C270 222 330 222 330 262V520Z" fill="${c.ink}"/><path d="M282 262C282 240 318 240 318 262V286H282Z" fill="${c.art}"/><path d="M276 396h48M276 412h48" stroke="${c.art}" stroke-width="5"/>`,
  // Two cats, tails knotted
  cats: (c) => {
    const cat = (f) => `<g transform="translate(300 0) scale(${f} 1)"><path d="M-28 506C-24 430-40 398-62 388C-38 370-30 340-38 306L-28 252L-66 278C-84 270-104 270-122 278L-160 252L-150 310C-160 348-146 376-122 390C-162 420-170 466-168 506Z" fill="${c.art}"/><ellipse cx="-112" cy="324" rx="13" ry="17" fill="${c.sun}"/><ellipse cx="-72" cy="324" rx="13" ry="17" fill="${c.sun}"/><ellipse cx="-108" cy="324" rx="4.5" ry="14" fill="${c.art}"/><ellipse cx="-68" cy="324" rx="4.5" ry="14" fill="${c.art}"/><path d="M-98 350h12l-6 8z" fill="${c.sun}"/></g>`;
    return cat(1) + cat(-1) + `<path d="M272 500C330 480 340 420 300 400S260 340 300 300" fill="none" stroke="${c.paper}" stroke-width="13" stroke-linecap="round"/><path d="M328 500C270 480 260 420 300 400S340 340 300 300" fill="none" stroke="${c.paper}" stroke-width="13" stroke-linecap="round"/>`;
  },
  // A pair of odd socks, pegged on one line
  weird: (c) => {
    const sock = (t, extra) => `<g transform="${t}"><path d="M-44-120H44V20C44 34 58 42 84 52C120 66 118 112 78 112H14C-24 112-44 88-44 52Z" fill="${c.art}"/><rect x="-44" y="-120" width="88" height="34" fill="${c.ink}"/>${extra}</g>`;
    const dots = [[-18, -50], [20, -30], [-18, -6], [20, 14], [-12, 44], [30, 66], [72, 82], [6, 88]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="${c.ink}"/>`).join('');
    const bars = [-58, -26, 6].map((y) => `<rect x="-44" y="${y}" width="88" height="15" fill="${c.ink}"/>`).join('') + `<path d="M-38 78C-20 60 30 56 60 110H14C-14 110-32 98-38 78Z" fill="${c.ink}"/>`;
    return `<path d="M96 232C200 256 400 256 504 232" fill="none" stroke="${c.ink}" stroke-width="8"/>` + sock('translate(210 362) scale(-1 1) rotate(-4)', dots) + sock('translate(390 362) rotate(-4)', bars)
      + `<rect x="200" y="222" width="18" height="46" rx="5" fill="${c.ink}"/><rect x="382" y="222" width="18" height="46" rx="5" fill="${c.ink}"/>`;
  },
  // Two matches, one enormous flame
  hazard: (c) => flame(292, 438, 1.72, c.art, c.paper) + matchstick(150, 522, 280, 424, c.paper, c.bg, 20) + matchstick(450, 522, 320, 424, c.paper, c.bg, 20),
  // One umbrella for two
  monsoon: (c) => `<path d="M128 362C136 240 222 192 300 192S464 240 472 362C446 336 412 336 386 362C362 336 326 336 300 362C274 336 238 336 214 362C188 336 154 336 128 362Z" fill="${c.ink}"/><path d="M300 192C262 236 250 300 260 344C274 334 288 342 300 362C312 342 326 334 340 344C350 300 338 236 300 192Z" fill="${c.accent}"/><path d="M300 176V470C300 512 246 512 246 474" fill="none" stroke="${c.ink}" stroke-width="13" stroke-linecap="round"/>`
    + [[166, 400], [212, 440], [160, 478], [360, 404], [404, 450], [446, 404], [356, 484]].map(([x, y]) => `<path d="M${x} ${y}c-16 26-10 38 0 38s16-12 0-38z" fill="${c.ink}"/>`).join(''),
  // A train arriving
  reunion: (c) => `<path d="M176 452V268C176 214 222 196 300 196S424 214 424 268V452C424 474 408 486 386 486H214C192 486 176 474 176 452Z" fill="${c.art}"/><path d="M206 276C206 256 220 250 240 250H288V346H206ZM312 250H360C380 250 394 256 394 276V346H312Z" fill="${c.ink}"/><circle cx="228" cy="420" r="22" fill="${c.marigold}"/><circle cx="372" cy="420" r="22" fill="${c.marigold}"/><rect x="266" y="212" width="68" height="20" rx="4" fill="${c.marigold}"/><path d="M276 420h48M276 436h48" stroke="${c.ink}" stroke-width="7"/><path d="M226 486L176 534M374 486L424 534M206 510H394" stroke="${c.ink}" stroke-width="11"/><path d="M236 322C236 300 262 300 262 322V346H236ZM338 322C338 300 364 300 364 322V346H338Z" fill="${c.bg}"/>`,
  // A coin, mid-flip
  bad: (c) => `<g transform="rotate(-14 300 330)"><circle cx="300" cy="330" r="122" fill="${c.art}"/><circle cx="300" cy="330" r="100" fill="none" stroke="${c.ink}" stroke-width="6" stroke-dasharray="3 12" stroke-linecap="round"/><path d="M246 300q18-18 36 0M318 300q18-18 36 0" fill="none" stroke="${c.ink}" stroke-width="10" stroke-linecap="round"/><path d="M240 346C262 404 338 404 360 346C338 362 262 362 240 346Z" fill="${c.ink}"/></g><path d="M190 452C170 478 186 504 222 506M410 452C430 478 414 504 378 506" fill="none" stroke="${c.ink}" stroke-width="10" stroke-linecap="round"/>`,
  // A well-used pillow with a moon
  soft: (c) => `<path d="M140 312C200 336 400 336 460 312C440 366 440 420 460 478C400 454 200 454 140 478C160 420 160 366 140 312Z" fill="${c.art}"/><path d="M214 396q22 20 44 0M342 396q22 20 44 0" fill="none" stroke="${c.ink}" stroke-width="9" stroke-linecap="round"/><path d="M286 416q14 12 28 0" fill="none" stroke="${c.ink}" stroke-width="8" stroke-linecap="round"/><path d="M300 180A56 56 0 1 0 350 264A48 48 0 0 1 300 180Z" fill="${c.ink}"/><path d="M128 300l24 22M472 300l-24 22M128 490l24-22M472 490l-24-22" stroke="${c.ink}" stroke-width="9" stroke-linecap="round"/>`,
  // A megaphone, at last
  bold: (c) => `<g transform="rotate(-12 300 352)"><path d="M176 310L398 232V472L176 394Z" fill="${c.art}"/><rect x="128" y="310" width="56" height="84" rx="14" fill="${c.art}"/><ellipse cx="398" cy="352" rx="28" ry="120" fill="${c.marigold}"/><path d="M204 402L232 498H276L254 418Z" fill="${c.art}"/><path d="M448 296L492 270M456 352H508M448 408L492 434" stroke="${c.art}" stroke-width="13" stroke-linecap="round"/></g>`,
  // The brand: two matches, one flame
  brand: (c) => flame(294, 404, 1.36, c.marigold, c.paper) + matchstick(128, 500, 278, 396, c.paper, c.ink, 22) + matchstick(472, 500, 322, 396, c.paper, c.ink, 22),
};

const textWidth = (line) => [...line].reduce((w, ch) => w + (/[MW]/.test(ch) ? 0.95 : /[il'., ]/.test(ch) ? 0.34 : /[A-Z]/.test(ch) ? 0.74 : 0.59), 0);

let drawn = 0; // clip paths need a unique id each time, or hidden copies break visible ones

/** Returns a complete SVG string, 600 by 840. `embed` includes the font, for pictures used outside the page. */
export function labelSVG(id, { embed = false } = {}) {
  const spec = id === 'brand' ? { lines: ['Safety', 'Match'], bg: 'vermilion', sun: 'peacock', art: 'paper' } : LABELS[id];
  const clip = `label-${++drawn}`;
  const pickInk = (k) => INK[k];
  const bg = pickInk(spec.bg), light = ['marigold', 'pink'].includes(spec.bg);
  const c = { ...INK, bg, sun: pickInk(spec.sun), art: pickInk(spec.art), accent: INK.vermilion };
  // Ink-on-ink details would vanish on the dark label
  if (spec.bg === 'ink') c.ink = INK.ink;
  const frame = light ? INK.ink : INK.paper, type = light ? INK.ink : INK.paper;
  const size = Math.min(90, 438 / Math.max(...spec.lines.map(textWidth)));
  const top = spec.friday ? 'FRIDAY SPECIAL' : id === 'brand' ? 'KEEP AWAY FROM CHILDREN' : 'MADE FOR TWO';
  const small = `font-family="'Anek Latin Variable','Arial Narrow',Arial,sans-serif" font-weight="700" font-size="22" letter-spacing="3.5" text-anchor="middle" fill="${type}"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 840" width="600" height="840" role="img" aria-label="${spec.lines.join(' ').replace(/&/g, 'and')} matchbox label">
${embed ? `<style>@font-face{font-family:Shrikhand;src:url(${shrikhand})}</style>` : ''}
<rect width="600" height="840" fill="${bg}"/>
<rect x="22" y="22" width="556" height="796" fill="none" stroke="${frame}" stroke-width="7"/><rect x="36" y="36" width="528" height="768" fill="none" stroke="${frame}" stroke-width="2.5"/>
<clipPath id="${clip}"><rect x="37" y="104" width="526" height="476"/></clipPath>
<g clip-path="url(#${clip})"><circle cx="300" cy="352" r="196" fill="${c.sun}"/>${rays(300, 352, 212, 420, 28, c.sun)}</g>
${MOTIFS[id](c)}
<text x="300" y="84" ${small}>${top}</text><path d="M37 104H563M37 580H563" stroke="${frame}" stroke-width="2.5"/>
${spec.lines.map((l, i) => `<text x="300" y="${674 - size * 0.12 + (i - 0.5) * size * 0.95 + size * 0.36}" font-family="Shrikhand,Georgia,serif" font-size="${size.toFixed(1)}" text-anchor="middle" fill="${type}">${l}</text>`).join('')}
<text x="300" y="786" ${small}>${id === 'brand' ? '21 AND OVER' : 'SAFETY MATCH · 21+'}</text></svg>`;
}

/** Draws a label to a canvas at any size. */
export async function labelCanvas(id, width = 1200) {
  const img = new Image();
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(labelSVG(id, { embed: true }))}`;
  await img.decode();
  await new Promise((r) => setTimeout(r, 60)); // Safari needs a beat before the embedded font is ready
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = Math.round(width * 1.4);
  canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas;
}
