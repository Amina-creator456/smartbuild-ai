/*
 * Локальный сервер для проверки на своём компьютере (не нужен для Vercel).
 * Запуск: node dev-server.js  →  http://localhost:3000
 * Ключ можно передать так:  GEMINI_API_KEY=ваш_ключ node dev-server.js
 */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
const API = { recommend: require('./api/recommend'), materials: require('./api/materials'), feedback: require('./api/feedback'), health: require('./api/health') };

function wrapRes(res) {
  res.status = code => { res.statusCode = code; return res; };
  res.json = obj => { res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.end(JSON.stringify(obj)); return res; };
  return res;
}

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const m = url.pathname.match(/^\/api\/([a-z]+)$/);
  if (m && API[m[1]]) {
    let body = '';
    req.on('data', c => { body += c; if (body.length > 1e5) req.destroy(); });
    req.on('end', () => {
      try { req.body = body ? JSON.parse(body) : {}; } catch (e) { req.body = body; }
      Promise.resolve(API[m[1]](req, wrapRes(res))).catch(err => { console.error(err); wrapRes(res).status(500).json({ error: 'server error' }); });
    });
    return;
  }
  let p = decodeURIComponent(url.pathname);
  if (p === '/') p = '/index.html';
  const file = path.join(ROOT, path.normalize(p));
  if (!file.startsWith(ROOT)) { res.statusCode = 403; return res.end(); }
  fs.readFile(file, (err, data) => {
    if (err) { res.statusCode = 404; return res.end('Not found'); }
    res.setHeader('Content-Type', TYPES[path.extname(file)] || 'application/octet-stream');
    res.end(data);
  });
}).listen(process.env.PORT || 3000, () => console.log('SmartBuild AI: http://localhost:' + (process.env.PORT || 3000)));
