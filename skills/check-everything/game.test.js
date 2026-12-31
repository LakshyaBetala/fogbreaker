const { test } = require('node:test'), assert = require('assert'), fs = require('fs'), os = require('os'), path = require('path'), http = require('http');
const { spawn, spawnSync } = require('child_process');
const q = { topic: 'Money', ask: 'Round it?', why: 'Bills show it.', options: [{ label: 'Rupee', detail: 'Rs 71', say: 'whole rupees', pick: true }, { label: 'Paise', detail: 'Rs 70.76', say: 'paise' }] };
const game = { project: 'p', said: 'fix everything', guess: 'a bill tool', know: [{ text: 'One shop', from: 'CLAUDE.md' }], idea: ['Bills show {1}.'], questions: [q] };
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fog-')), f = path.join(dir, 'g.json'), js = path.join(__dirname, 'game.js');
test.after(() => fs.rmSync(dir, { recursive: true }));
test('refuses a bad game', () => {
  for (const bad of [{ questions: [] }, { questions: Array(16).fill(q) }, { questions: [{ ...q, options: q.options.map(o => ({ ...o, pick: false })) }] }, { said: '' },
    { guess: 'I think you mean: a bill tool' }, { questions: [{ ...q, ask: 'long '.repeat(40) }] },
    { questions: [{ ...q, type: 'constructor' }] }, { questions: [{ ...q, type: 'swipe' }] }, { questions: [{ ...q, none: 'nothing' }] }, { idea: ['No gap.'] }, { idea: ['{1} and {2}.'] }, { idea: ['{1} and {1}.'] },
    { questions: [{ ...q, options: q.options.map(({ say, ...o }) => o) }] }]) {
    fs.writeFileSync(f, JSON.stringify({ ...game, ...bad })); assert.equal(spawnSync(process.execPath, [js, f, '--no-open']).status, 1);
  }
});
test('accepts both kinds of question', () => {
  fs.writeFileSync(f, JSON.stringify({ ...game, idea: ['Bills show {1}.', 'They print {2}.'], questions: [q, { ...q, type: 'many', none: 'nothing' }] }));
  assert.match(spawnSync(process.execPath, [js, f, '--check'], { encoding: 'utf8' }).stdout, /Good to play/);
});
test('serves the game only to its own address and returns the answers', async () => {
  fs.writeFileSync(f, JSON.stringify(game));
  const p = spawn(process.execPath, [js, f, '--no-open']); let out = ''; p.stdout.on('data', d => out += d);
  while (!/Game: \S+\/\n/.test(out)) await new Promise(r => setTimeout(r, 30));
  const url = out.match(/Game: (\S+)/)[1], u = new URL(url);
  assert.equal((await (await fetch(url + 'game')).json()).project, 'p');
  assert.equal((await fetch(u.origin + '/wrong/game')).status, 403);
  assert.equal(await new Promise(r => http.get({ host: '127.0.0.1', port: u.port, path: u.pathname, headers: { host: 'evil.test' } }, x => { x.resume(); r(x.statusCode); })), 403);
  assert.equal((await fetch(url + 'answers', { method: 'POST', body: '{' })).status, 400);
  const end = new Promise(r => p.on('close', r));
  assert.equal((await fetch(url + 'answers', { method: 'POST', body: '{"also":"हाँ"}' })).status, 200);
  assert.equal(await end, 0); assert.match(out, /हाँ/); assert.match(fs.readFileSync(path.join(dir, 'g.answers.json'), 'utf8'), /हाँ/);
});
