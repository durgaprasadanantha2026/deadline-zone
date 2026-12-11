#!/usr/bin/env node
/* DEADLINE: ZERO — save sync server (no dependencies, Node 18+).
 *
 * Run:   node sync-server.mjs [port]
 * Then:  put  http://<this-machine-ip>:8787  into CLOUD_URL in the game file.
 *
 * The server only stores encrypted blobs:
 *   { salt, iv, ct, tag, updated }
 * It never receives the password or the AES key, so it cannot read a save.
 * `tag` is derived from the password by the game and is required to overwrite
 * an existing account, so nobody can replace your save without your password.
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const PORT = Number(process.argv[2] || process.env.PORT || 8787);
const HOST = process.env.HOST || '127.0.0.1';   // set HOST=0.0.0.0 to allow phones on your LAN
const FILE = path.join(process.cwd(), 'dz-saves.json');
const WINDOW = 60_000;
const RATE = 60;
const NAME = /^[a-z0-9._-]{3,20}$/;

let db = {};
try { db = JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch { db = {}; }

function persist() {
  const tmp = FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(db));
  fs.renameSync(tmp, FILE);
}

const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < WINDOW);
  list.push(now);
  hits.set(ip, list);
  return list.length > RATE;
}

function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,PUT,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Max-Age', '86400');
}
function send(res, code, obj) {
  cors(res);
  res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(obj));
}

const ROOT = process.cwd();
const GAME = 'DEADLINE-ZERO-Full-3D-City-Sniper-Game.html';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };

function serveGame(req, res) {
  let p = decodeURIComponent((req.url || '/').split('?')[0]);
  if (p === '/favicon.ico') { res.writeHead(204); return res.end(); }
  p = p === '/' || p === '' ? '/' + GAME : p;
  const full = path.join(ROOT, p);
  if (!full.startsWith(ROOT)) return send(res, 403, { error: 'outside root' });
  let stat;
  try { stat = fs.statSync(full); } catch { return send(res, 404, { error: 'not found' }); }
  if (!stat.isFile()) return send(res, 404, { error: 'not found' });
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(full).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(full).pipe(res);
  return true;
}

const server = http.createServer((req, res) => {
  const ip = req.socket.remoteAddress || '?';
  if (req.method === 'OPTIONS') { cors(res); res.writeHead(204); return res.end(); }
  if (!req.url || !req.url.startsWith('/api/')) {
    if (req.method === 'GET' || req.method === 'HEAD') return serveGame(req, res);
    return send(res, 404, { error: 'not found' });
  }
  if (limited(ip)) return send(res, 429, { error: 'too many requests' });

  if (req.method === 'GET' && req.url === '/api/health') {
    return send(res, 200, { ok: true, users: Object.keys(db).length });
  }

  const m = /^\/api\/save\/([^/?]+)$/.exec(req.url || '');
  if (!m) return send(res, 404, { error: 'not found' });

  const user = decodeURIComponent(m[1]).toLowerCase();
  if (!NAME.test(user)) return send(res, 400, { error: 'bad username' });

  if (req.method === 'GET') {
    const rec = db[user];
    if (!rec) return send(res, 404, { error: 'empty' });
    return send(res, 200, { salt: rec.salt, iv: rec.iv, ct: rec.ct, updated: rec.updated });
  }

  if (req.method === 'PUT') {
    let raw = '';
    req.on('data', c => {
      raw += c;
      if (raw.length > 400_000) req.destroy();
    });
    req.on('end', () => {
      let body;
      try { body = JSON.parse(raw); } catch { return send(res, 400, { error: 'bad json' }); }
      const { salt, iv, ct, tag } = body || {};
      if (!salt || !iv || !ct || !tag) return send(res, 400, { error: 'missing fields' });
      if (String(ct).length > 350_000) return send(res, 413, { error: 'too big' });

      const rec = db[user];
      if (rec && rec.tag !== tag) return send(res, 403, { error: 'wrong key' });

      db[user] = { salt, iv, ct, tag, updated: Date.now() };
      persist();
      return send(res, 200, { ok: true });
    });
    return;
  }

  return send(res, 405, { error: 'method not allowed' });
});

server.listen(PORT, HOST, () => {
  console.log(`DEADLINE: ZERO  ·  game: http://${HOST}:${PORT}/  ·  save file: ${FILE}`);
  if (HOST === '127.0.0.1') console.log('Phones on your network: restart with HOST=0.0.0.0, then open http://<your-pc-ip>:' + PORT);
});
