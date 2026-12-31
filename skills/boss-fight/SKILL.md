---
name: boss-fight
description: A private game that gets finished AI work in front of a real person. Use when the user says boss, boss fight, "I beat it", "what's my boss", reports what a real person or device did with their work, or when check-everything ends with something only a human can test.
---

# Boss Fight

A boss is one real-world task only the user can do: try it on their own phone, say it out loud, show one customer, press send.

Run the script from this skill's folder: `node "<this folder>/boss.js" list`. Quote every argument.

## Make a boss

`new "<project>" <minutes> "<task>" "<what to bring back>"`

- One small task, 10 minutes or less, doable today, with nothing left to build first.
- Name exactly what to do and what to bring back: a person's words, or what they saw. "Get feedback" is not a boss.
- Never something you could do or check yourself. Do that instead.
- Nothing risky: no real customer data, money or live sends unless the user already asked for it. Use the demo or test account.
- One open boss per project. If one is open, show it instead.

## End a fight

Only the user ends it. When they report back, pass their own words, copied exactly:
`win <id> "<their words>"`. If they want to give up: `flee <id> "<their words>"`.

- The script checks that the words came from the user after the boss appeared. If it refuses, ask what happened. Never write the proof for them, suggest wording to copy, or edit boss-fight.json.
- A win means they tried it, not that it worked. "It failed" is a win, and usually the most useful one: fix that next.
- If they only say "done", ask what the person said or what they saw.

Reply in a few plain lines: the level, what they learnt, and the one next step. Keep the game light. Never shame them for a boss that is waiting.
