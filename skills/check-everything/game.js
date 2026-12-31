#!/usr/bin/env node
// node game.js <game.json> [--no-open | --check]: serves the question game on this computer, prints the answers as JSON, then exits.
const fs = require('fs'), http = require('http'), path = require('path'), crypto = require('crypto'), { spawn } = require('child_process');
const file = process.argv[2];
const fail = m => { console.error(m); process.exit(1); };
if (!file) fail('Usage: node game.js <game.json> [--no-open | --check]');
const g = JSON.parse(fs.readFileSync(file, 'utf8'));
const str = (v, n, max = Infinity) => { if (typeof v !== 'string' || !v.trim()) fail(`${n} must be text`); if (v.length > max) fail(`${n} is too long to read quickly: ${v.length} characters, at most ${max}`); };
for (const k of ['project', 'said', 'guess']) str(g[k], k, k === 'guess' ? 260 : undefined);
if (/^i think you mean/i.test(g.guess)) fail('guess: leave out "I think you mean", the page already says it');
if (!Array.isArray(g.know) || g.know.length > 8) fail('know: a list of 0 to 8 facts');
g.know.forEach((k, i) => { str(k.text, `know ${i + 1} text`, 220); str(k.from, `know ${i + 1} from`); });
if (!Array.isArray(g.questions) || g.questions.length < 1 || g.questions.length > 15) fail('questions: a list of 1 to 15');
const SIZE = { pick: [2, 4], many: [2, 6], mix: [2, 2], swipe: [3, 8] };
g.questions.forEach((q, i) => {
  const n = `question ${i + 1}`;
  for (const [k, max] of [['topic', 30], ['ask', 190], ['why', 220]]) str(q[k], `${n} ${k}`, max);
  const kind = q.type ?? 'pick', size = Object.hasOwn(SIZE, kind) && SIZE[kind];
  if (!size) fail(`${n} type: pick, many, mix or swipe`);
  if (!Array.isArray(q.options) || q.options.length < size[0] || q.options.length > size[1]) fail(`${n}: ${size[0]} to ${size[1]} options for ${kind}`);
  q.options.forEach(o => { str(o.label, `${n} option label`, 45); if (kind !== 'swipe' || o.detail) str(o.detail, `${n} option detail`, 150); });
  const picks = q.options.filter(o => o.pick).length;
  if (kind === 'pick' || kind === 'mix' ? picks !== 1 : !picks) fail(`${n}: mark ${kind === 'pick' || kind === 'mix' ? 'exactly one option' : 'the options you would keep'} with "pick": true`);
});
if (process.argv.includes('--check')) { console.log('Good to play.'); process.exit(); }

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
