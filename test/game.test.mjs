import test from 'node:test';
import assert from 'node:assert/strict';
import { PACKS, LABELS, FRIDAY_IDS } from '../src/content.js';
import { ANSWERS, allMatches, pickShown, pickLabel, reveal, seenBy, cleanAnswers, fridayPack } from '../src/logic.js';
import { createApp } from '../server.mjs';

const pick = (xs) => xs[Math.floor(Math.random() * xs.length)];
const randomAnswers = (pack) => Object.fromEntries(PACKS[pack].topics.filter(() => Math.random() > 0.1).map((t) => [t.id, pick(ANSWERS)]));

test('a No or a missing answer is never revealed, in 20,000 random games', () => {
  for (let i = 0; i < 20000; i++) {
    const pack = pick(Object.keys(PACKS)), a = randomAnswers(pack), b = randomAnswers(pack);
    const r = reveal(pack, a, b), total = allMatches(pack, a, b).length;
    for (const m of r.shown) for (const p of [a, b]) assert.ok(['curious', 'love'].includes(p[m.id]));
    assert.ok(r.shown.length <= 4);
    if (total >= 2) assert.ok(r.shown.length < total, 'one match always stays in the box');
    if (total === 1) assert.equal(r.shown.length, 1);
    assert.ok(LABELS[r.label]);
  }
});

test('every main label can be earned', () => {
  const seen = new Set();
  for (let i = 0; i < 60000; i++) {
    const bias = pick([['love'], ['curious'], ANSWERS, ['no', 'no', 'no', 'love']]);
    const mk = () => Object.fromEntries(PACKS.main.topics.map((t) => [t.id, pick(bias)]));
    seen.add(reveal('main', mk(), mk()).label);
  }
  assert.deepEqual([...seen].sort(), Object.keys(LABELS).filter((k) => !LABELS[k].friday).sort());
});

test('label depends only on what both can see', () => {
  const shown = [{ id: 'wax', a: 'love', b: 'curious' }];
  assert.equal(pickLabel('main', shown), 'burners');
  assert.equal(pickLabel('main', []), 'monsoon');
  assert.deepEqual(pickShown([]), []);
});

test('bad answers are refused', () => {
  for (const bad of [null, [], 'x', { blindfold: 'maybe' }, { nope: 'love' }]) assert.equal(cleanAnswers('main', bad), null);
  assert.equal(cleanAnswers('toString', {}), null);
  assert.deepEqual(cleanAnswers('main', { wax: 'no' }), { wax: 'no' });
});

test('seats are swapped correctly', () => {
  const r = { pack: 'main', label: 'burners', shown: [{ id: 'wax', a: 'love', b: 'curious' }] };
  assert.deepEqual(seenBy(r, 'b').matches[0], { id: 'wax', you: 'curious', them: 'love' });
});

test('the box changes on Friday and rotates', () => {
  const thu = fridayPack(new Date(2026, 11, 24, 23, 59)), fri = fridayPack(new Date(2026, 11, 25, 0, 1));
  assert.notEqual(thu, fri);
  assert.equal(fri, fridayPack(new Date(2026, 11, 31, 12)));
  assert.equal(new Set([0, 7, 14, 21].map((d) => fridayPack(new Date(2026, 11, 25 + d, 12)))).size, FRIDAY_IDS.length);
});

test('two-phone game over the real server', async (t) => {
  let clock = Date.now();
  const { server, rooms } = createApp({ now: () => clock, createLimit: 5 });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  t.after(() => server.close());
  const base = `http://127.0.0.1:${server.address().port}/api`;
  const call = async (method, url, body, token) => {
    const res = await fetch(base + url, { method, headers: token ? { Authorization: `Bearer ${token}` } : {}, body: body && JSON.stringify(body) });
    return [res.status, await res.json()];
  };
  const a = { wax: 'love', toys: 'no', praise: 'curious' }, b = { wax: 'curious', toys: 'love', praise: 'no' };

  const [, made] = await call('POST', '/rooms', { pack: 'main', answers: a });
  const [, info] = await call('GET', `/rooms/${made.code}`);
  assert.deepEqual(info, { pack: 'main', taken: false }, 'the link shows nothing about the answers');
  assert.deepEqual((await call('GET', `/rooms/${made.code}/result`, null, made.token))[1], { ready: false });
  assert.equal((await call('GET', `/rooms/${made.code}/result`, null, 'guess'))[0], 403);

  const [, joined] = await call('POST', `/rooms/${made.code}/answers`, { answers: b });
  assert.deepEqual(joined.result.matches, [{ id: 'wax', you: 'curious', them: 'love' }]);
  assert.ok(!JSON.stringify(joined).includes('toys') && !JSON.stringify(joined).includes('praise'), 'one-sided answers never leave the server');
  assert.equal(rooms.get(made.code).a, null, 'raw answers are deleted');
  assert.ok(!JSON.stringify(rooms.get(made.code)).includes('toys'));
  assert.equal((await call('POST', `/rooms/${made.code}/answers`, { answers: b }))[0], 409);
  assert.deepEqual((await call('GET', `/rooms/${made.code}/result`, null, made.token))[1].result.matches, [{ id: 'wax', you: 'love', them: 'curious' }]);
  assert.equal((await call('DELETE', `/rooms/${made.code}`, null, 'guess'))[0], 403);
  assert.equal((await call('DELETE', `/rooms/${made.code}`, null, joined.token))[0], 200);
  assert.equal((await call('GET', `/rooms/${made.code}`))[0], 404);

  const [, old] = await call('POST', '/rooms', { pack: 'main', answers: a });
  clock += 25 * 3600000;
  assert.equal((await call('GET', `/rooms/${old.code}`))[0], 404, 'links expire after a day');
  assert.equal((await call('POST', '/rooms', { pack: 'main', answers: { x: 'love' } }))[0], 400);
  assert.equal((await call('POST', '/rooms', { pack: 'main', answers: 'x'.repeat(5000) }))[0], 413);
  for (let i = 0; i < 3; i++) await call('POST', '/rooms', { pack: 'main', answers: a });
  assert.equal((await call('POST', '/rooms', { pack: 'main', answers: a }))[0], 429);
});
