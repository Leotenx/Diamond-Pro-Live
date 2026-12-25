'use strict';
/* DIAMOND PRO LIVE — servidor standalone, sem dependências externas.
   Segredos só por variáveis de ambiente do Render. Nunca no código/ZIP. */
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
/* Estrutura plana: só estes ficheiros da raiz são públicos.
   server.js, package.json, README.md, render.yaml, .env e tudo o
   resto NUNCA são servidos. */
const STATIC_FILES = {
  '/': 'index.html',
  '/index.html': 'index.html',
  '/styles.css': 'styles.css',
  '/app.js': 'app.js',
  '/logo.webp': 'logo.webp',
  '/feed.webp': 'feed.webp'
};
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.webp': 'image/webp', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.json': 'application/json' };

/* Registo por email + código.
   O código NUNCA é devolvido ao cliente. Só sai do servidor para o
   fornecedor de email configurado por variáveis de ambiente:
     EMAIL_WEBHOOK_URL   — endpoint HTTPS do fornecedor (POST {email, code})
     EMAIL_WEBHOOK_TOKEN — token desse fornecedor (opcional)
   Sem fornecedor configurado, responde delivery:"not_configured" e
   NÃO finge que enviou email. */
const codes = new Map();    // email -> {hash, expires, tries}
const sessions = new Map(); // token -> {email, created}
const attempts = new Map(); // ip -> [timestamps]

function hashCode(email, code) {
  return crypto.createHash('sha256').update(email + ':' + code).digest('hex');
}
function rateLimited(ip) {
  const now = Date.now();
  const list = (attempts.get(ip) || []).filter(t => now - t < 10 * 60 * 1000);
  list.push(now); attempts.set(ip, list);
  return list.length > 10;
}
function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(body);
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', c => { data += c; if (data.length > 16384) req.destroy(); });
    req.on('end', () => { try { resolve(data ? JSON.parse(data) : {}); } catch (e) { reject(e); } });
    req.on('error', reject);
  });
}

async function handleApi(req, res, url) {
  if (url.pathname === '/api/health') {
    return sendJson(res, 200, { ok: true, app: 'DIAMOND PRO LIVE',
      emailDelivery: process.env.EMAIL_WEBHOOK_URL ? 'configured' : 'not_configured' });
  }
  if (req.method === 'POST' && url.pathname === '/api/register/request-code') {
    if (rateLimited(req.socket.remoteAddress || 'unknown'))
      return sendJson(res, 429, { ok: false, error: 'too_many_requests' });
    let body; try { body = await readBody(req); } catch { return sendJson(res, 400, { ok: false, error: 'bad_json' }); }
    const email = String(body.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return sendJson(res, 400, { ok: false, error: 'invalid_email' });
    if (String(body.country || '').toUpperCase() === 'RU')
      return sendJson(res, 403, { ok: false, error: 'country_not_available' });
    const code = String(crypto.randomInt(100000, 1000000));
    codes.set(email, { hash: hashCode(email, code), expires: Date.now() + 10 * 60 * 1000, tries: 0 });
    if (!process.env.EMAIL_WEBHOOK_URL) {
      // Sem fornecedor de email ligado: honesto, não finge envio.
      return sendJson(res, 200, { ok: true, delivery: 'not_configured' });
    }
    try {
      const r = await fetch(process.env.EMAIL_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json',
          ...(process.env.EMAIL_WEBHOOK_TOKEN ? { Authorization: 'Bearer ' + process.env.EMAIL_WEBHOOK_TOKEN } : {}) },
        body: JSON.stringify({ email, code, app: 'DIAMOND PRO LIVE' })
      });
      if (!r.ok) return sendJson(res, 502, { ok: false, error: 'email_provider_failed' });
      return sendJson(res, 200, { ok: true, delivery: 'sent' });
    } catch {
      return sendJson(res, 502, { ok: false, error: 'email_provider_failed' });
    }
  }
  if (req.method === 'POST' && url.pathname === '/api/register/verify') {
    let body; try { body = await readBody(req); } catch { return sendJson(res, 400, { ok: false, error: 'bad_json' }); }
    const email = String(body.email || '').trim().toLowerCase();
    const code = String(body.code || '').trim();
    const rec = codes.get(email);
    if (!rec || rec.expires < Date.now()) return sendJson(res, 400, { ok: false, error: 'code_expired' });
    if (++rec.tries > 5) { codes.delete(email); return sendJson(res, 429, { ok: false, error: 'too_many_tries' }); }
    const ok = crypto.timingSafeEqual(Buffer.from(rec.hash), Buffer.from(hashCode(email, code)));
    if (!ok) return sendJson(res, 400, { ok: false, error: 'code_invalid' });
    codes.delete(email);
    const token = crypto.randomBytes(32).toString('hex');
    sessions.set(token, { email, created: Date.now() });
    return sendJson(res, 200, { ok: true, token, email });
  }
  return sendJson(res, 404, { ok: false, error: 'not_found' });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname.startsWith('/api/')) { handleApi(req, res, url); return; }
  let pathname;
  try { pathname = decodeURIComponent(url.pathname); } catch { pathname = url.pathname; }
  const file = STATIC_FILES[pathname];
  if (!file || (req.method !== 'GET' && req.method !== 'HEAD')) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'X-Content-Type-Options': 'nosniff' });
    res.end('Not found'); return;
  }
  const full = path.join(__dirname, file);
  fs.readFile(full, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(full)] || 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin' });
    res.end(req.method === 'HEAD' ? undefined : data);
  });
});

server.listen(PORT, () => console.log('DIAMOND PRO LIVE a correr na porta ' + PORT));
