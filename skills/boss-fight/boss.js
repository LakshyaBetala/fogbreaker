#!/usr/bin/env node
// node boss.js list | new <project> <minutes> <task> <proof wanted> | win <id> <the human's words> | flee <id> <the human's words>
const fs = require('fs'), os = require('os'), path = require('path'), readline = require('readline');
const root = process.env.BOSS_HOME || path.join(os.homedir(), '.claude');
const store = path.join(root, 'boss-fight.json');
const load = () => fs.existsSync(store) ? JSON.parse(fs.readFileSync(store, 'utf8')) : [];
const save = b => { fs.writeFileSync(store + '.tmp', JSON.stringify(b, null, 2)); fs.renameSync(store + '.tmp', store); };
const fail = m => { console.error(m); process.exit(1); };
const norm = s => s.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();

// True only if the app itself marked a message as human, after the boss appeared, and it holds these words.
async function humanSaid(words, since) {
  const id = process.env.CLAUDE_CODE_SESSION_ID || '';
  if (!/^[\w-]+$/.test(id)) fail('No Claude session found, so I cannot check who said it.');
  const projects = path.join(root, 'projects');
  const file = fs.readdirSync(projects).map(d => path.join(projects, d, id + '.jsonl')).find(f => fs.existsSync(f));
  if (!file) fail('This chat is not saved, so I cannot check who said it.');
  for await (const line of readline.createInterface({ input: fs.createReadStream(file) })) {
    if (!line.includes('"human"')) continue;
    let row; try { row = JSON.parse(line); } catch { continue; }
    if (row.type !== 'user' || row.isMeta || row.isSidechain || row.origin?.kind !== 'human' || row.timestamp <= since) continue;
    const c = row.message.content;
    const text = (Array.isArray(c) ? c.filter(x => x.type === 'text').map(x => x.text).join(' ') : c)
      .replace(/<system-reminder>[\s\S]*?<\/system-reminder>/g, ' ');
    if (norm(text).includes(norm(words))) return true;
  }
  return false;
}

function list(b) {
  const open = b.filter(x => x.status === 'open'), won = b.filter(x => x.status === 'won').length;
  console.log(`Level ${won + 1} | ${won} beaten | ${open.length} waiting`);
  for (const x of open) console.log(`#${x.id} [${x.project}] ${x.task} (about ${x.minutes} min) | Bring back: ${x.wants}`);
}

(async () => {
  const [cmd = 'list', ...a] = process.argv.slice(2), b = load();
  if (cmd === 'list') return list(b);
  if (cmd === 'new') {
    const [project, minutes, task, wants] = a;
    if (!project || !(Number(minutes) > 0) || !task || !wants) fail('Usage: new <project> <minutes> <task> <proof wanted>');
    const old = b.find(x => x.status === 'open' && x.project.toLowerCase() === project.toLowerCase());
    if (old) fail(`${project} already has boss #${old.id}: ${old.task}. Beat it first.`);
    b.push({ id: b.length + 1, project, minutes: Number(minutes), task, wants, status: 'open', made: new Date().toISOString() });
    save(b); return list(b);
  }
  if (cmd === 'win' || cmd === 'flee') {
    const x = b.find(x => x.id === Number(a[0]) && x.status === 'open'), words = (a[1] || '').trim();
    if (!x) fail('No open boss with that number.');
    if (norm(words).split(' ').length < 3) fail("Give at least three of the human's own words.");
    if (!await humanSaid(words, x.made)) fail('Those words are not in a message the human sent after this boss appeared. Not counted.');
    Object.assign(x, { status: cmd === 'win' ? 'won' : 'fled', words, ended: new Date().toISOString() });
    save(b); return list(b);
  }
  fail('Commands: list, new, win, flee');
})();
