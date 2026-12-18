// Small server: serves the site and runs the two-phone game.
// Answers live in memory only. The moment both people finish, the raw answers
// are deleted and only the shown matches are kept, for 24 hours at most.
import http from 'node:http';
import { randomBytes, timingSafeEqual } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cleanAnswers, reveal, seenBy } from './src/logic.js';

const DIST = path.join(path.dirname(fileURLToPath(import.meta.url)), 'dist');
const TTL = 24 * 60 * 60 * 1000;
const MAX_ROOMS = 20000;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const HEADERS = {
  'Content-Security-Policy': "default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; font-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex',
};

const ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789';
const newCode = () => Array.from(randomBytes(12), (b) => ALPHABET[b % ALPHABET.length]).join('');
const newToken = () => randomBytes(24).toString('base64url');
const same = (a, b) => {
  const x = Buffer.from(String(a ?? '')), y = Buffer.from(String(b ?? ''));
  return x.length === y.length && timingSafeEqual(x, y);
};

class HttpError extends Error { constructor(status, message) { super(message); this.status = status; } }

async function readJson(req) {
  let size = 0; const chunks = [];
  for await (const c of req) {
    size += c.length;
    if (size > 4096) throw new HttpError(413, 'Too large');
    chunks.push(c);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { throw new HttpError(400, 'Not valid JSON'); }
}

export function createApp({ now = Date.now, createLimit = 40 } = {}) {
  const rooms = new Map();
  const hits = new Map();

  const sweep = () => {
    for (const [code, r] of rooms) if (now() - r.at > TTL) rooms.delete(code);
    for (const [ip, h] of hits) if (now() - h.at > 3600000) hits.delete(ip);
  };
  const timer = setInterval(sweep, 60000); timer.unref();

  const limit = (ip) => {
    const h = hits.get(ip);
    if (!h || now() - h.at > 3600000) { hits.set(ip, { at: now(), n: 1 }); return; }
    if (++h.n > createLimit) throw new HttpError(429, 'Too many games. Try again in an hour.');
  };
  const getRoom = (code) => {
    const r = rooms.get(code);
    if (!r || now() - r.at > TTL) { rooms.delete(code); throw new HttpError(404, 'This link has expired.'); }
    return r;
  };
  const seatOf = (room, req) => {
    const token = (req.headers.authorization ?? '').replace(/^Bearer /, '');
    if (same(token, room.tokenA)) return 'a';
    if (room.tokenB && same(token, room.tokenB)) return 'b';
    throw new HttpError(403, "This isn't your game.");
  };

  async function api(req, parts) {
    if (parts[0] === 'health' && req.method === 'GET') return { ok: true };
    if (parts[0] !== 'rooms') throw new HttpError(404, 'Not found');

    if (parts.length === 1 && req.method === 'POST') {
      limit(req.socket.remoteAddress);
      const body = await readJson(req);
      const answers = cleanAnswers(body?.pack, body?.answers);
      if (!answers) throw new HttpError(400, 'Those answers did not make sense.');
      if (rooms.size >= MAX_ROOMS) sweep();
      if (rooms.size >= MAX_ROOMS) throw new HttpError(503, 'Too busy right now.');
      const code = newCode(), tokenA = newToken();
      rooms.set(code, { at: now(), pack: body.pack, a: answers, tokenA, tokenB: null, result: null });
      return { code, token: tokenA };
    }

    const room = getRoom(parts[1]);
    if (parts.length === 2 && req.method === 'GET') return { pack: room.pack, taken: Boolean(room.result) };
    if (parts.length === 2 && req.method === 'DELETE') { seatOf(room, req); rooms.delete(parts[1]); return { deleted: true }; }
    if (parts[2] === 'answers' && req.method === 'POST') {
      const body = await readJson(req);
      if (room.result) throw new HttpError(409, 'Someone has already answered this one.');
      const answers = cleanAnswers(room.pack, body?.answers);
      if (!answers) throw new HttpError(400, 'Those answers did not make sense.');
      room.result = reveal(room.pack, room.a, answers);
      room.a = null;
      room.tokenB = newToken();
      return { token: room.tokenB, result: seenBy(room.result, 'b') };
    }
    if (parts[2] === 'result' && req.method === 'GET') {
      const seat = seatOf(room, req);
      return room.result ? { ready: true, result: seenBy(room.result, seat) } : { ready: false };
    }
    throw new HttpError(404, 'Not found');
  }

  const server = http.createServer(async (req, res) => {
    for (const [k, v] of Object.entries(HEADERS)) res.setHeader(k, v);
    try {
      const { pathname } = new URL(req.url, 'http://local');
      if (pathname.startsWith('/api/')) {
        const data = await api(req, pathname.slice(5).split('/').filter(Boolean));
        res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
        res.end(JSON.stringify(data));
        return;
      }
      const file = path.normalize(path.join(DIST, decodeURIComponent(pathname === '/' ? '/index.html' : pathname)));
      if (!file.startsWith(DIST + path.sep)) throw new HttpError(404, 'Not found');
      const body = await readFile(file).catch(() => { throw new HttpError(404, 'Not found'); });
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-cache' });
      res.end(body);
    } catch (e) {
      const status = e.status ?? (e instanceof URIError ? 400 : 500);
      if (status === 500) console.error(e.message); // never log bodies or answers
      if (!res.headersSent) res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: e.status ? e.message : 'Something broke on our side.' }));
    }
  });
  server.on('close', () => clearInterval(timer));
  return { server, rooms };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT ?? 4321), host = process.env.HOST ?? '127.0.0.1';
  createApp().server.listen(port, host, () => console.log(`Safety Match is on http://localhost:${port}`));
}
