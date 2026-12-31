#!/usr/bin/env node
// node game.js <game.json> [--no-open]: serves the question game on this computer, prints the answers as JSON, then exits.
const fs = require('fs'), http = require('http'), path = require('path'), crypto = require('crypto'), { spawn } = require('child_process');
const file = process.argv[2];
const fail = m => { console.error(m); process.exit(1); };
if (!file) fail('Usage: node game.js <game.json> [--no-open]');
const g = JSON.parse(fs.readFileSync(file, 'utf8'));
const str = (v, n) => { if (typeof v !== 'string' || !v.trim()) fail(`${n} must be text`); };
for (const k of ['project', 'said', 'guess']) str(g[k], k);
if (!Array.isArray(g.know) || g.know.length > 8) fail('know: a list of 0 to 8 facts');
g.know.forEach((k, i) => { str(k.text, `know ${i + 1} text`); str(k.from, `know ${i + 1} from`); });
if (!Array.isArray(g.questions) || g.questions.length < 1 || g.questions.length > 15) fail('questions: a list of 1 to 15');
g.questions.forEach((q, i) => {
  const n = `question ${i + 1}`;
  for (const k of ['topic', 'ask', 'why']) str(q[k], `${n} ${k}`);
  if (!Array.isArray(q.options) || q.options.length < 2 || q.options.length > 4) fail(`${n}: 2 to 4 options`);
  q.options.forEach(o => { str(o.label, `${n} option label`); str(o.detail, `${n} option detail`); });
  if (!q.many && q.options.filter(o => o.pick).length !== 1) fail(`${n}: mark exactly one option with "pick": true`);
});

const key = crypto.randomBytes(12).toString('hex'), page = fs.readFileSync(path.join(__dirname, 'game.html'));
const server = http.createServer((req, res) => {
  const host = `127.0.0.1:${server.address().port}`;
  const send = (code, type, body) => res.writeHead(code, { 'content-type': type, 'cache-control': 'no-store', 'referrer-policy': 'no-referrer', 'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'self'" }).end(body);
  if (req.headers.host !== host || !req.url.startsWith(`/${key}/`)) return send(403, 'text/plain', 'No');
  const at = req.url.slice(key.length + 2);
  if (req.method === 'GET' && at === '') return send(200, 'text/html; charset=utf-8', page);
  if (req.method === 'GET' && at === 'game') return send(200, 'application/json', JSON.stringify(g));
  if (req.method !== 'POST' || at !== 'answers') return send(404, 'text/plain', 'Not found');
  let body = '';
  req.setEncoding('utf8').on('data', d => { body += d; if (body.length > 200000) req.destroy(); }).on('end', () => {
    let a; try { a = JSON.parse(body); } catch { return send(400, 'text/plain', 'Bad answers'); }
    const out = JSON.stringify(a, null, 2);
    fs.writeFileSync(file.replace(/\.json$/, '') + '.answers.json', out);
    res.on('finish', () => { console.log(out); process.exit(0); });
    send(200, 'text/plain', 'ok');
  });
});
server.listen(0, '127.0.0.1', () => {
  const url = `http://127.0.0.1:${server.address().port}/${key}/`;
  console.log(`Game: ${url}`);
  if (process.argv.includes('--no-open')) return;
  const [cmd, args] = process.platform === 'win32' ? ['explorer', [url]] : [process.platform === 'darwin' ? 'open' : 'xdg-open', [url]];
  spawn(cmd, args, { stdio: 'ignore', detached: true }).on('error', () => {}).unref();
});
setTimeout(() => fail('Nobody finished the game in an hour.'), 3600000);
