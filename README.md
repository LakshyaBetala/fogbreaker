# Fogbreaker

**You say "make it perfect". Your AI has no idea what that means. Often, neither do you.**

Fogbreaker looks through your project, shows you what it understood, and turns the unclear parts into a short game. Answer a question, clear a tile. When the fog is gone, it finishes exactly what you agreed on, then stops.

![Answering questions clears the fog from a map of the project](demo/demo.gif)

## Install

In Claude Code:

```
/plugin marketplace add LakshyaBetala/fogbreaker
/plugin install fogbreaker@fogbreaker
```

You need [Node.js](https://nodejs.org) 20 or newer. There is nothing else to install.

## Use it

Talk the way you already do:

> fix everything and make it perfect

1. **It looks first.** It reads your notes, CLAUDE.md and code, and changes nothing.
2. **It shows what it thinks.** One guess at what you mean, and the facts it is relying on. Press "That's wrong" on any of them.
3. **You play.** Each question comes from your project: "Someone orders at 8:05 pm. What should happen?" Pick an answer, type your own, or let the AI pick.
4. **It locks the finish line.** Three to seven checks that can pass or fail.
5. **It finishes them,** with a score: `███░░ 3/5`. New ideas wait for the next level.

| Tile | Meaning |
|---|---|
| Green | Clear: you decided it, or the AI already knew |
| Yellow | The AI's guess, because you weren't sure |
| Red | The AI had it wrong and you corrected it |
| White | Still fog |

### It stays out of the way

"Rename this button" doesn't start a game. Fogbreaker is told to step in only when nobody could say what "done" means, or when you keep repeating "still not right".

| Job | Questions |
|---|---|
| One screen or one bug | 1 to 3 |
| A feature or a small project | 4 to 7 |
| A whole product or a new idea | 8 to 15 |

To start it yourself, use `/fogbreaker:check-everything`.

## Boss Fight

Some things only a person can check: how it feels on a real phone, or what a customer says. The second skill, `boss-fight`, turns the most important one into a single task of ten minutes or less.

```
Level 1 | 0 beaten | 1 waiting
#1 [Corner Bakery] Ask one regular to order bread on their own phone (about 10 min) | Bring back: where they got stuck
```

Come back and say what happened. The script looks for your words in the messages you sent, so the AI can't claim the win for you. Finding out that it failed counts as a win.

Ask "what's my boss?" to see what is waiting.

## Try the demo

```
git clone https://github.com/LakshyaBetala/fogbreaker
cd fogbreaker
npm run demo
```

## Privacy

- The game runs on your computer, on a private address that only your computer can open. It loads nothing from the internet.
- Your answers go to a file next to the game file, and to your AI agent.
- Boss Fight reads the current Claude Code chat file to check your words. It keeps its list in `~/.claude/boss-fight.json`.
- Neither script sends anything anywhere.

## Limits

- Tested in Claude Code. The game is plain Node, so other agents may be able to run it, but that is untested. Boss Fight needs Claude Code's chat files.
- The game opens in a browser on the computer running the agent. On a phone, by voice or over SSH, the questions come in the chat instead.
- The AI writes the questions, so they are as good as what it finds. A project with a CLAUDE.md gets better ones.
- Boss Fight stops an AI from claiming a win by accident. It is not security: anyone can edit the file.

## Similar tools

- [grill-me](https://github.com/mattpocock/skills) interviews you in depth in the chat. Choose it if you like to talk a design through.
- [Spec Quest](https://github.com/danships/spec-quest) also turns open questions into game levels, to write a spec.

Fogbreaker is for the moment before that, when all you have is "fix everything". It shows what the AI got wrong, and carries on until the work is checked.

## Contributing

The most useful thing you can send is a question that was bad, boring or missing, with what you had asked for. Please open an issue.

For code, run `npm test`. There are no dependencies, and it should stay that way.

[MIT](LICENSE)
