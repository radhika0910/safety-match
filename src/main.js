import { PACKS, LABELS } from './content.js';
import { reveal, seenBy, fridayPack } from './logic.js';
import { labelSVG, labelCanvas } from './labels.js';

const $ = (s, el = document) => el.querySelector(s);
const home = $('#home'), game = $('#game');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const WORD = { no: 'No', curious: 'Curious', love: 'Love it' };
const COLOURS = ['vermilion', 'peacock', 'marigold', 'pink'];
const PATTERNS = ['rays', 'stripes', 'dots', 'waves', 'checks'];

/** Small element helper. Text is always set as text, never as HTML. */
function el(tag, props = {}, ...kids) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else if (k === 'class') node.className = v;
    else if (k === 'art') node.innerHTML = v; // only our own label drawings
    else node.setAttribute(k, v === true ? '' : v);
  }
  node.append(...kids.flat().filter((x) => x != null && x !== false));
  return node;
}
const say = (text) => { $('#say').textContent = ''; setTimeout(() => { $('#say').textContent = text; }, 50); };

// ---------- storage: labels only, never topics ----------
const shelf = {
  all() { try { return JSON.parse(localStorage.getItem('sm-shelf') ?? '[]').filter((id) => Object.hasOwn(LABELS, id)); } catch { return []; } },
  add(id) { try { localStorage.setItem('sm-shelf', JSON.stringify([...new Set([...this.all(), id])])); } catch { /* private mode */ } },
};
const session = {
  get(k) { try { return sessionStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { sessionStorage.setItem(k, v); } catch { /* private mode */ } },
  drop(k) { try { sessionStorage.removeItem(k); } catch { /* private mode */ } },
};

// ---------- server ----------
async function api(method, url, body, token) {
  let res;
  try {
    res = await fetch(`/api${url}`, { method, headers: token ? { Authorization: `Bearer ${token}` } : {}, body: body ? JSON.stringify(body) : undefined });
  } catch { throw new Error("Can't reach the server. Check your connection and try again."); }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error ?? 'Something broke on our side.'), { status: res.status });
  return data;
}
let online = null;
const hasServer = () => (online ??= location.protocol.startsWith('http') ? api('GET', '/health').then((d) => d.ok === true, () => { online = null; return false; }) : Promise.resolve(false));

// ---------- view shell ----------
let cleanup = null;
function show(colour, ...content) {
  cleanup?.(); cleanup = null;
  home.hidden = true; game.hidden = false;
  game.className = `view on-${colour}`;
  game.replaceChildren(
    el('header', { class: 'view-bar' }, el('a', { class: 'brand', href: '#/' }, 'Safety Match'), el('a', { class: 'quiet', href: '#/' }, 'Leave')),
    el('div', { class: 'view-body' }, ...content),
  );
  scrollTo(0, 0);
  const h = $('h1', game); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  document.title = 'Safety Match';
}
const button = (text, onclick, kind = 'ink') => el('button', { type: 'button', class: `btn btn-${kind}`, onclick }, text);
const art = (id, cls = '') => el('div', { class: `label ${cls}`, art: labelSVG(id) });

// Big matches for the quiet screens. Heads are lit, burnt or fresh.
const bigMatches = (heads, cls = '') => el('div', { class: `big ${cls}`, 'aria-hidden': 'true' }, heads.map((h) => el('i', { class: h })));

function problem(message, retry) {
  show('marigold', el('div', { class: 'stack' }, el('h1', {}, 'That one fizzled'), el('p', { class: 'lead' }, message),
    el('div', { class: 'row' }, retry && button('Try again', retry), el('a', { class: 'btn btn-line', href: '#/play' }, 'Start a new box'))));
}

// ---------- start ----------
async function start(packId) {
  const pack = PACKS[packId];
  const main = packId === 'main';
  const two = el('button', { type: 'button', class: 'choice', disabled: true, onclick: () => quiz(packId, (answers) => makeLink(packId, answers)) },
    el('strong', {}, 'Two phones'), el('span', {}, 'You answer, then send them a link.'));
  const one = el('button', { type: 'button', class: 'choice', disabled: true, onclick: () => quiz(packId, (a) => handOver(packId, a)) },
    el('strong', {}, 'One phone'), el('span', {}, 'You answer, then pass it over.'));
  const note = el('p', { class: 'small', role: 'status' });
  let server = false;
  const age = el('input', { type: 'checkbox', id: 'age', onchange: () => { session.set('sm-21', age.checked ? '1' : ''); sync(); } });
  const sync = () => { if (age.checked && server) note.textContent = ''; const ok = age.checked; one.disabled = !ok; two.disabled = !ok || !server; };
  age.checked = session.get('sm-21') === '1';
  show(main ? 'pink' : 'marigold', el('div', { class: 'start' }, art(main ? 'brand' : packId, 'tilt'),
    el('div', { class: 'stack' }, el('h1', {}, main ? 'Ready when you both are' : pack.name), el('p', { class: 'lead' }, pack.intro),
      el('label', { class: 'age', for: 'age' }, age, el('span', {}, "We're both 21 or over, and we both want to play.")),
      el('div', { class: 'choices' }, two, one), note)));
  sync();
  if (!age.checked) note.textContent = 'Tick the box to begin.';
  server = await hasServer();
  if (!note.isConnected) return;
  if (!server) note.textContent = 'Two phones needs the game server running. One phone works right now.';
  sync();
}

// ---------- quiz ----------
function quiz(packId, done, { second = false } = {}) {
  const { topics } = PACKS[packId];
  const answers = {};
  let i = 0, busy = false;

  const key = (e) => { const a = { 1: 'no', 2: 'curious', 3: 'love' }[e.key]; if (a && !e.metaKey && !e.ctrlKey && !e.altKey) choose(a); };
  function choose(answer) {
    if (busy) return; busy = true;
    answers[topics[i].id] = answer;
    const card = $('.topic', game);
    // Every answer leaves the same way, so someone watching learns nothing.
    card.classList.add('is-filed');
    setTimeout(() => {
      busy = false;
      if (++i < topics.length) return render();
      removeEventListener('keydown', key);
      done(answers);
    }, reduced.matches ? 0 : 300);
  }
  function render() {
    const t = topics[i], colour = COLOURS[i % COLOURS.length];
    show(colour, el('div', { class: 'quiz' },
      el('div', { class: 'sticks', role: 'img', 'aria-label': `Question ${i + 1} of ${topics.length}` }, topics.map((_, n) => el('i', { class: n < i ? 'used' : n === i ? 'now' : '' }))),
      el('article', { class: `topic p-${PATTERNS[i % PATTERNS.length]}` },
        el('div', { class: 'topic-in' }, el('span', { class: 'topic-n' }, `${i + 1} of ${topics.length}`), el('h1', {}, t.name), el('p', {}, t.line))),
      el('div', { class: 'answers', role: 'group', 'aria-label': 'Your answer' },
        ['no', 'curious', 'love'].map((a) => el('button', { type: 'button', class: 'answer', onclick: () => choose(a) }, WORD[a]))),
      i > 0 ? el('button', { type: 'button', class: 'quiet back', onclick: () => { if (!busy) { i--; render(); } } }, 'Go back one')
        : el('p', { class: 'small back' }, second ? "The first person's answers are hidden." : 'Your No is never shown to anyone.')));
    addEventListener('keydown', key);
    cleanup = () => removeEventListener('keydown', key);
  }
  render();
}

// ---------- one phone ----------
function handOver(packId, a) {
  show('ink', el('div', { class: 'duo' }, el('div', { class: 'stack mid' }, el('h1', {}, 'Pass the phone. Look at the ceiling.'),
    el('p', { class: 'lead' }, 'Your answers are put away. Now it is their turn, alone.'),
    button("I'm the other one", () => quiz(packId, (b) => {
      const r = reveal(packId, a, b);
      const result = { ...seenBy(r, 'a'), names: ['First', 'Second'] };
      show('vermilion', el('div', { class: 'duo' }, el('div', { class: 'stack mid' }, el('h1', {}, 'Now both of you, look here'),
        el('p', { class: 'lead' }, 'Sit close. The good part needs two people.'), button("We're ready", () => strike(result), 'paper')), bigMatches(['', ''], 'lean')));
    }, { second: true }), 'marigold')), bigMatches(['down', ''])));
}

// ---------- two phones ----------
async function makeLink(packId, answers) {
  show('peacock', el('div', { class: 'stack mid' }, el('h1', {}, 'Closing the box'), el('p', { class: 'lead' }, 'One second.')));
  try {
    const room = await api('POST', '/rooms', { pack: packId, answers });
    session.set(`sm-${room.code}`, room.token);
    location.hash = `#/wait/${room.code}`;
  } catch (e) { problem(e.message, () => makeLink(packId, answers)); }
}

function wait(code) {
  const token = session.get(`sm-${code}`);
  if (!token) return problem('This waiting page only opens in the tab that made the link.');
  const link = `${location.origin}${location.pathname}#/join/${code}`;
  const local = ['localhost', '127.0.0.1'].includes(location.hostname);
  const field = el('input', { class: 'link', readonly: true, value: link, 'aria-label': 'Link for your partner', onfocus: (e) => e.target.select() });
  const copied = el('p', { class: 'small', role: 'status' });
  const copy = async () => {
    try { await navigator.clipboard.writeText(link); copied.textContent = 'Copied. Say something normal when you send it.'; }
    catch { field.focus(); copied.textContent = 'Press and hold the link to copy it.'; }
  };
  show('peacock', el('div', { class: 'duo' }, el('div', { class: 'stack mid' }, el('h1', {}, 'Now send it to them'),
    el('p', { class: 'lead' }, "They'll see the questions, not your answers. Keep this page open."),
    field, el('div', { class: 'row' }, button('Copy the link', copy, 'marigold'),
      navigator.share && button('Share', () => navigator.share({ title: 'Safety Match', text: 'I have fifteen questions for you.', url: link }).catch(() => {}), 'line')),
    copied,
    el('p', { class: 'waiting' }, 'Waiting for them to finish.'),
    local && el('p', { class: 'small' }, 'This copy runs on your laptop only. To try it, open the link in a second window here.')), bigMatches(['', ''], 'lean')));
  let timer, stopped = false;
  const check = async () => {
    try {
      const r = await api('GET', `/rooms/${code}/result`, null, token);
      if (stopped) return;
      if (r.ready) return bothIn({ ...r.result, names: ['You', 'Them'], code, token });
    } catch (e) { if (stopped) return; if (e.status) return problem(e.message); }
    timer = setTimeout(check, 2500);
  };
  check();
  cleanup = () => { stopped = true; clearTimeout(timer); };
}

async function join(code) {
  const again = session.get(`sm-${code}`);
  if (again) {
    try { const r = await api('GET', `/rooms/${code}/result`, null, again); if (r.ready) return bothIn({ ...r.result, names: ['You', 'Them'], code, token: again }); } catch { /* fall through */ }
  }
  let room;
  try { room = await api('GET', `/rooms/${encodeURIComponent(code)}`); } catch (e) { return problem(e.message, e.status ? null : () => join(code)); }
  if (room.taken) return problem('Someone has already answered this one. Each link works once.');
  const pack = PACKS[room.pack];
  const begin = button('Answer honestly', () => quiz(room.pack, send));
  const age = el('input', { type: 'checkbox', id: 'age', onchange: () => { begin.disabled = !age.checked; } });
  begin.disabled = true;
  async function send(answers) {
    show('peacock', el('div', { class: 'stack mid' }, el('h1', {}, 'Closing the box'), el('p', { class: 'lead' }, 'One second.')));
    try {
      const r = await api('POST', `/rooms/${code}/answers`, { answers });
      session.set(`sm-${code}`, r.token);
      bothIn({ ...r.result, names: ['You', 'Them'], code, token: r.token });
    } catch (e) { problem(e.message, e.status === 409 ? null : () => send(answers)); }
  }
  show('pink', el('div', { class: 'start' }, art(room.pack === 'main' ? 'brand' : room.pack, 'tilt'),
    el('div', { class: 'stack' }, el('h1', {}, 'Somebody likes you'),
      el('p', { class: 'lead' }, `They answered ${pack.topics.length} questions about the two of you. Now you do. You only see what you both said yes to.`),
      el('label', { class: 'age', for: 'age' }, age, el('span', {}, "I'm 21 or over, and I want to play.")),
      el('div', { class: 'row' }, begin))));
}

function bothIn(result) {
  if (!result.matches.length) return finish(result);
  const n = result.matches.length;
  show('vermilion', el('div', { class: 'duo' }, el('div', { class: 'stack mid' }, el('h1', {}, n === 1 ? 'One match is ready to light' : `${n} matches are ready to light`),
    el('p', { class: 'lead' }, 'Get them on a call first. You want to hear their reaction.'), button('Open the box', () => strike(result), 'paper')), bigMatches(Array(n).fill(''), 'shiver')));
}

// ---------- strike to reveal ----------
const matchSVG = `<svg viewBox="0 0 120 300" aria-hidden="true"><g class="fl"><path d="M60 92C22 86 14 50 34 20C39 36 47 37 50 28C55 6 52-14 70-34C68-4 102 20 96 60C92 82 78 92 60 92Z" fill="#f7ab1b"/><path d="M62 88C42 84 40 60 54 44C59 54 64 50 67 34C82 50 86 82 62 88Z" fill="#fbeed2"/></g><rect x="52" y="84" width="16" height="216" fill="#fbeed2"/><path d="M60 62C76 62 78 82 74 96C72 106 48 106 46 96C42 82 44 62 60 62Z" class="hd"/></svg>`;

function strike(result, i = 0) {
  if (!result.matches.length) return finish(result);
  const m = result.matches[i], total = result.matches.length;
  const t = PACKS[result.pack].topics.find((x) => x.id === m.id);
  const colour = ['marigold', 'pink', 'vermilion', 'peacock'][i % 4];
  const poster = el('div', { class: `poster on-${colour}`, 'aria-hidden': 'true' });
  const stick = el('div', { class: 'stick', art: matchSVG });
  const strip = el('div', { class: 'strip' }, el('span', {}, 'Drag the match across'));
  const tap = button('Or tap to strike', () => light(strip.getBoundingClientRect().width * 0.72), 'line');
  show('ink', el('div', { class: 'strike' },
    el('h1', { class: 'strike-h' }, total === 1 ? 'You have one match' : `Match ${i + 1} of ${total}`),
    el('p', { class: 'strike-p' }, 'You both said yes to something. Light it to find out what.'),
    el('div', { class: 'strike-zone' }, strip, stick), tap), poster);

  let from = null, lit = false;
  const place = (x) => { stick.style.setProperty('--x', `${x}px`); };
  const bounds = () => strip.getBoundingClientRect();
  const zone = $('.strike-zone', game);
  place(bounds().width * 0.1);
  zone.addEventListener('pointerdown', (e) => { if (lit) return; from = e.clientX; zone.setPointerCapture(e.pointerId); zone.classList.add('is-held'); });
  zone.addEventListener('pointermove', (e) => {
    if (from == null || lit) return;
    const b = bounds(), x = Math.min(b.width * 0.92, Math.max(b.width * 0.08, e.clientX - b.left));
    place(x);
    if (Math.abs(e.clientX - from) > b.width * 0.42) light(x);
  });
  const drop = () => { from = null; zone.classList.remove('is-held'); if (!lit) place(bounds().width * 0.1); };
  zone.addEventListener('pointerup', drop); zone.addEventListener('pointercancel', drop);

  function light(x) {
    if (lit) return; lit = true;
    place(x); zone.classList.add('is-lit'); tap.disabled = true;
    navigator.vibrate?.(18);
    const b = bounds();
    poster.style.setProperty('--cx', `${b.left + x}px`); poster.style.setProperty('--cy', `${b.top + scrollY - 130}px`);
    const last = i + 1 === total;
    const both = m.you === 'love' && m.them === 'love';
    const heading = el('h2', { tabindex: '-1' }, t.name);
    poster.replaceChildren(el('div', { class: 'poster-in' },
      el('p', { class: 'poster-top' }, both ? 'You both love this' : m.you === m.them ? "You're both curious" : 'You both said yes'),
      heading,
      !both && m.you !== m.them && el('p', { class: 'poster-who' }, `${result.names[0]}: ${WORD[m.you]}. ${result.names[1]}: ${WORD[m.them]}.`),
      el('div', { class: 'poster-grid' },
        el('section', { class: 'ask' }, el('h3', {}, 'Ask them'), el('p', {}, t.ask)),
        el('section', {}, el('h3', {}, 'Dare'), el('p', {}, t.dare)),
        t.tip && el('section', {}, el('h3', {}, 'Keep it safe'), el('p', {}, t.tip))),
      button(last ? 'See your label' : 'Strike the next one', () => (last ? finish(result) : strike(result, i + 1)), ['marigold', 'pink'].includes(colour) ? 'ink' : 'paper')));
    setTimeout(() => {
      poster.classList.add('is-open'); poster.removeAttribute('aria-hidden');
      $('.strike', game).inert = true; scrollTo(0, 0);
      heading.focus({ preventScroll: true });
      setTimeout(() => poster.classList.add('is-done'), reduced.matches ? 0 : 1000);
    }, reduced.matches ? 0 : 620);
  }
}

// ---------- label ----------
async function saveLabel(id, status) {
  try {
    const canvas = await labelCanvas(id, 1080);
    const blob = await new Promise((r) => canvas.toBlob(r, 'image/png'));
    const file = new File([blob], 'our-safety-match-label.png', { type: 'image/png' });
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
      try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    const a = el('a', { href: URL.createObjectURL(blob), download: file.name }); a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    status.textContent = 'Saved. It only shows your label, not your matches.';
  } catch { status.textContent = "Couldn't make the picture here. A screenshot works too."; }
}

function finish(result) {
  const label = LABELS[result.label];
  shelf.add(result.label);
  const status = el('p', { class: 'small', role: 'status' });
  const names = result.matches.map((m) => PACKS[result.pack].topics.find((t) => t.id === m.id).name);
  const none = names.length === 0;
  const friday = fridayPack();
  const wipe = result.code && el('button', { type: 'button', class: 'quiet', onclick: async (e) => {
    e.target.disabled = true;
    try { await api('DELETE', `/rooms/${result.code}`, null, result.token); } catch (err) { if (err.status !== 404) { e.target.disabled = false; status.textContent = err.message; return; } }
    session.drop(`sm-${result.code}`); e.target.remove(); status.textContent = 'Deleted from our side, for both of you.';
  } }, 'Delete our matches now');
  show(none ? 'peacock' : 'pink', el('div', { class: 'finish' },
    art(result.label, 'drop'),
    el('div', { class: 'stack' },
      el('p', { class: 'kicker' }, none ? 'Tonight you are' : 'You two are'),
      el('h1', {}, label.lines.join(' ')), el('p', { class: 'lead' }, label.blurb),
      !none && el('ul', { class: 'found' }, names.map((n) => el('li', {}, n))),
      el('div', { class: 'row' }, button('Save the label', () => saveLabel(result.label, status)), el('a', { class: 'btn btn-line', href: '#/shelf' }, 'See your shelf')),
      status,
      !none && el('p', { class: 'small' }, "Something may still be in the box. If a topic didn't come up, don't hold it against them."),
      result.pack !== friday && el('a', { class: 'next', href: '#/play/friday' }, el('strong', {}, `Next: ${PACKS[friday].name}`), el('span', {}, 'Five quick ones. New every Friday.')),
      wipe)));
  say(`Your label is ${label.lines.join(' ')}`);
}

// ---------- shelf ----------
function shelfView() {
  const have = new Set(shelf.all()), ids = Object.keys(LABELS);
  show('peacock', el('div', { class: 'shelf' },
    el('div', { class: 'stack' }, el('h1', {}, have.size ? `${have.size} of ${ids.length} collected` : 'Nothing on the shelf yet'),
      el('p', { class: 'lead' }, have.size ? 'Friday boxes have labels of their own.' : 'Finish a box together and its label lands here.'),
      el('div', { class: 'row' }, el('a', { class: 'btn btn-marigold', href: have.size ? '#/play/friday' : '#/play' }, have.size ? "Open this week's box" : 'Open the first box'))),
    el('ul', { class: 'shelf-grid' }, ids.map((id) => el('li', {}, have.has(id) ? art(id) : el('div', { class: 'gap', role: 'img', 'aria-label': 'Not collected yet' }, el('span', {}, LABELS[id].friday ? 'Friday' : '?'))))),
    el('p', { class: 'small' }, 'Kept on this device only. It remembers your labels, never your answers.')));
}

// ---------- routes ----------
function route() {
  const [, page = '', arg = ''] = location.hash.split('/');
  if (page === 'play') return start(arg === 'friday' ? fridayPack() : 'main');
  if (page === 'wait') return wait(arg);
  if (page === 'join') return join(arg);
  if (page === 'shelf') return shelfView();
  cleanup?.(); cleanup = null;
  game.hidden = true; game.replaceChildren(); home.hidden = false;
  scrollTo(0, 0);
}
addEventListener('hashchange', route);

// ---------- home ----------
$('#labels-row').append(...Object.keys(LABELS).filter((id) => !LABELS[id].friday && id !== 'monsoon').map((id) => el('li', {}, art(id))));
const week = fridayPack();
$('#friday-art').innerHTML = labelSVG(week);
$('#friday-intro').textContent = `This week it's ${PACKS[week].name}. ${PACKS[week].intro}`;
$('#friday-list').append(...PACKS[week].topics.map((t) => el('li', {}, t.name)));
$('.im-plain-art').innerHTML = labelSVG('brand');

// The scene is a bonus. The plain version is already on the page.
const wrapper = $('.im-wrapper');
const scene = document.createElement('script');
scene.src = 'scene.js';
scene.onload = async () => {
  try {
    await document.fonts.load('92px Shrikhand').catch(() => {});
    wrapper.classList.remove('is-plain');
    await window.SafetyMatchScene.start({ wrapper, canvas: $('.im-canvas'), words: PACKS.main.topics.map((t) => t.name) });
    wrapper.classList.add('is-ready');
  } catch { wrapper.classList.add('is-plain'); }
};
document.body.append(scene);
route();
