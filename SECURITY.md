# Security

## Reporting a problem

Please don't open a public issue. Use the **Security** tab of this repository, then **Report a vulnerability**. Say what you did, what happened, and which version you used.

This is a one-person project. Expect a first answer within a week. You will be credited when it is fixed, unless you'd rather not be.

## Supported versions

Only the newest version gets fixes.

## What the scripts touch

| Script | Reads | Writes | Network |
|---|---|---|---|
| `game.js` | The game file it is given | An `.answers.json` file next to it | Listens on `127.0.0.1` only, at a random port and secret address, until you finish or an hour passes |
| `boss.js` | The current Claude Code chat file | `~/.claude/boss-fight.json` | None |

Worth reporting: another website or computer reaching the game, text in a question or answer running as code, or a script reading or writing anything not listed here.

Already known: anyone who can edit files on your computer can edit `boss-fight.json`. Boss Fight prevents mistakes, not cheating.
