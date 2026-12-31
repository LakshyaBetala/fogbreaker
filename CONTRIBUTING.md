# Contributing

Thank you for helping. Small changes are the easiest to accept.

## The most useful thing you can send

A question the game got wrong. Open a "Bad question" issue with what you asked for, what the game asked, and what it should have asked. Leave out anything private about your project.

## Changing the code

You need Node.js 20 or newer. There is nothing to install.

```
git clone https://github.com/LakshyaBetala/fogbreaker
cd fogbreaker
npm test
npm run demo
```

To try your copy in Claude Code, start it with `claude --plugin-dir .` from this folder.

1. For anything bigger than a small fix, open an issue first, so you don't build something that won't be merged.
2. Keep one change in one pull request.
3. If you change `game.js` or `boss.js`, add or change a test that fails without your change.
4. If you change `game.html`, play the whole demo with the mouse, with only the keyboard, and at phone width. Add a picture to the pull request. To note what felt wrong while you play, add `--log`: it writes a file next to the game and sends nothing.
5. If you change a `SKILL.md`, say what you asked the agent, and what it did before and after.

## What will be turned down

- New dependencies or a build step.
- Anything that sends data off the user's computer.
- Points, streaks or reminders that pull people back. The game should end.
- More questions. The aim is fewer, better ones.

## Style

Plain words that someone who doesn't code can follow. Short code that looks like the code around it.

By sending a change, you agree that it is released under the [MIT license](LICENSE).
