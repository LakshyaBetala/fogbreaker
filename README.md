<h1 align="center">Fogbreaker</h1>

<p align="center"><b>You say "make it perfect". Your AI has no idea what that means. Often, neither do you.</b></p>

<p align="center">
  <a href="https://github.com/LakshyaBetala/fogbreaker/actions/workflows/test.yml"><img src="https://github.com/LakshyaBetala/fogbreaker/actions/workflows/test.yml/badge.svg" alt="Tests"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-6f9a5b" alt="MIT license"></a>
  <img src="https://img.shields.io/badge/dependencies-0-6f9a5b" alt="No dependencies">
</p>

Fogbreaker is a Claude Code plugin with two small skills:

- **Check Everything** turns a vague idea into a clear one. It works out what it can from your project, asks about the rest in a short game, then finishes exactly what you agreed on.
- **Boss Fight** gives you one real-world test that only a person can do, and doesn't let the AI claim the win for you.

![Each answer fills a blurry gap in the idea until the whole paragraph is clear](demo/demo.gif)

## Install

In Claude Code:

```
/plugin marketplace add LakshyaBetala/fogbreaker
/plugin install fogbreaker@fogbreaker
```

You need [Node.js](https://nodejs.org) 20 or newer. There is nothing else to install.

## Check Everything

Talk the way you already do:

> fix everything and make it perfect

Or, when you can't explain it yet:

> i made this app but i can't explain the idea properly

The AI reads your notes and code first, and changes nothing. It looks for the person the project is really for, what stops them, and what changes for them. Then a page opens on your computer.

### 1. See what it understood

It makes one guess at what you mean and lists the facts it is relying on. Press **That's wrong** on any of them and say what is true.

![The first page, with the AI's guess and one fact marked as wrong](docs/images/1-understood.png)

### 2. Make it sharp

You only need a rough idea. Your idea starts as a paragraph with blurry gaps, and every answer fills one. Every question comes with a suggestion, so you can react instead of starting from nothing.

![A question with three options and a suggestion, next to the idea so far](docs/images/2-question.png)

Sometimes more than one answer is true. Choose several, the most important first.

![Two answers chosen and numbered in order](docs/images/2-many.png)

None of them right? Press **Something else** and say it your way. Not sure? Let the AI use its suggestion. It is marked as a guess, so you can change it later.

### 3. Read your idea

You get the whole idea in plain sentences, ready to copy. Coloured parts are yours, white parts are the AI's guesses.

![The finished idea, with every gap filled](docs/images/3-agreed.png)

### 4. Watch it finish

Your answers become three to seven checks that can pass or fail. The AI works through them, shows the score, and stops. New ideas wait for the next level.

```
███░░ 3/5  Late orders offer the day after: passed
```

It never deploys, sends, pays or deletes because of a game. It has to ask you separately.

### It stays out of the way

"Rename this button" doesn't start a game. The skill is told to step in only when nobody could say what "done" means, or when you keep repeating "still not right".

| Job | Questions |
|---|---|
| One screen or one bug | 1 to 3 |
| A feature or a small project | 4 to 7 |
| A whole product or a new idea | 8 to 15 |

To start it yourself, use `/fogbreaker:check-everything`.

## Boss Fight

Some things only a person can check: how it feels on a real phone, or what a customer says. Boss Fight turns the most important one into a single task of ten minutes or less.

![A win is refused because the words are not the user's, then accepted when they are](docs/images/4-boss-fight.png)

You don't type these commands. Ask "what's my boss?", do the task, then tell the AI what happened. The script looks for your words in the messages you sent, so the AI can't make up the result. Finding out that it failed counts as a win.

## Try the demo

```
git clone https://github.com/LakshyaBetala/fogbreaker
cd fogbreaker
npm run demo
```

## Privacy

- The game runs on your computer, at a private address that only your computer can open. The page loads nothing from the internet.
- Your answers go to a file next to the game file, and to your AI agent.
- Boss Fight reads the current Claude Code chat file to check your words. It keeps its list in `~/.claude/boss-fight.json`.
- Neither script sends anything anywhere.

## Limits

- Tested in Claude Code. The game is plain Node, so other agents may be able to run it, but that is untested. Boss Fight needs Claude Code's chat files.
- The game opens in a browser on the computer running the agent. On a phone, by voice or over SSH, the questions come in the chat instead.
- The AI writes the questions, so they are as good as what it finds. A project with a CLAUDE.md gets better ones.
- It makes your idea clear. It can't tell you whether people want it.
- Boss Fight stops an AI from claiming a win by accident. It is not security: anyone can edit the file.

## How it works

| File | What it does |
|---|---|
| [`skills/check-everything/SKILL.md`](skills/check-everything/SKILL.md) | Tells the agent when to step in, how to understand the idea, how to write good questions, and how to finish |
| [`skills/check-everything/game.js`](skills/check-everything/game.js) | Checks the questions, shows the game, returns the answers |
| [`skills/check-everything/game.html`](skills/check-everything/game.html) | The game itself |
| [`skills/boss-fight/SKILL.md`](skills/boss-fight/SKILL.md) | Tells the agent what makes a good boss |
| [`skills/boss-fight/boss.js`](skills/boss-fight/boss.js) | Keeps the list and checks who said what |

## Similar tools

- [grill-me](https://github.com/mattpocock/skills) interviews you in depth in the chat. Choose it if you like to talk a design through.
- [Spec Quest](https://github.com/danships/spec-quest) also turns open questions into game levels, to write a spec.

Fogbreaker is for the moment before that, when all you have is "fix everything".

## Taking part

- **A question was bad, boring or missing?** [Tell us](https://github.com/LakshyaBetala/fogbreaker/issues/new/choose). It is the most useful thing you can send.
- **Want to change something?** Read [CONTRIBUTING.md](CONTRIBUTING.md).
- **Found a security problem?** Read [SECURITY.md](SECURITY.md) first.
- **What changed?** See the [changelog](CHANGELOG.md).

Everyone here follows the [code of conduct](CODE_OF_CONDUCT.md).

## License

[MIT](LICENSE). Use it, change it, sell it. Keep the notice.

The game's font is [Anek](https://github.com/EkType/Anek), under the [SIL Open Font License](skills/check-everything/anek-OFL.txt).
