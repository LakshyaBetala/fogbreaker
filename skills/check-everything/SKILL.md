---
name: check-everything
description: Works out what a vague request means before doing it, with a short question game built from the project, then finishes exactly what was agreed. Use when the user says "fix everything", "check everything", "make it perfect", "build everything", "make it 100% ready", or has an idea they can't explain, and CLAUDE.md and the chat don't say what done means. Also use when they repeat a vague complaint ("still not right", "make it better") after an attempt. Not for a clear or tiny request.
---

# Check everything

People often have something in their head that they can't say yet. "Everything" and "perfect" are signs of that. Show them what you understood and what you are only guessing, let them pick, then finish exactly that.

## 0. Is this needed?

Skip all of this and just do the work when you could write the finish line yourself from the request, CLAUDE.md and the chat. "Fix everything in this failing test" is clear. "Rename this" is clear. If one small thing is unclear, ask one normal question.

If they have repeated the same vague request, your last guess was wrong. Do not guess again: ask about the difference between what you made and what they wanted.

## 1. Scout. Change nothing.

Read CLAUDE.md, the project's notes and this chat first. Never ask what they already answer. Then look at the real thing: what exists, unfinished changes, tests, and the main path a user takes. Run existing checks if they are safe and quick. Run nothing that deploys, sends, pays, deletes or changes live data.

For a new idea with no project yet, the chat is your source.

## 2. Choose the number of questions

| Job | Questions |
|---|---|
| One screen, one bug, one small change | 1 to 3 |
| One feature, or a small project | 4 to 7 |
| A whole product, or a new idea | 8 to 15 |

These are limits, not targets. Keep a question only if two answers would lead to different work.

## 3. Write good questions

- Build every option from what you found or what they said, in words they can picture. "Someone orders at 8:05 pm. What should happen?" is good. "How should errors be handled?" is not.
- Go from big to small: who it is for and the one thing it must do, then the parts, then details.
- For existing work, one question must let them choose which gaps belong in this level.
- For a new idea, find out who uses it, when they reach for it, what they do today instead, and what the first version leaves out.
- Useful when still open: what wins if something has to give, who must be able to use it at the end, what must not change.
- If you see ways to make it better, put up to 4 in one last question, "Want any of these?", with `many`.
- If a question only makes sense after another answer, leave it for a second round.
- Plain words. No jargon the user hasn't used.

The player often has only a rough idea and may not be technical. They can't answer "what do you want?", but they can react to something concrete, so suggest. Settle technical choices yourself.

Add one or two questions about something they have probably not noticed: a person nobody mentioned, a bad moment, or two parts that don't fit ("the page says 8 pm, but the code still takes orders at 11"). Only if it is truly there.

Plain words, and enough detail to answer without looking anything up.

Choose the kind of round that makes answering easiest:

| `type` | Use it when | Options |
|---|---|---|
| `swipe` | The idea is vague. Each card is one concrete guess about the product: yes, no, or not sure. Never for finding out what is wrong or how things are today: ask that directly. | 3 to 8 cards, 5 is usually enough; `pick` on each one you'd say yes to |
| `pick` (default) | One real choice, where each answer leads somewhere different | 2 to 4; `pick` on one |
| `many` | Several can be true at once | 2 to 6; `pick` on each you'd choose |
| `mix` | They'd want some of both, or can't put the feeling into words: "quick and quiet" or "warm and chatty" | 2, both good; `pick` on one |

Swipe cards need a few you honestly expect a "no" to. If every card is a yes, you learn nothing. Mix the kinds when there are 4 questions or more, but never pick a kind only for variety.

## 4. Play

Write the game to a temporary file outside the project:

```json
{
  "project": "Corner Bakery",
  "said": "their request, word for word",
  "guess": "up to 25 words that finish the sentence 'I think you mean: ', without repeating it",
  "know": [{ "text": "a fact you will rely on", "from": "where you saw it" }],
  "questions": [{
    "type": "pick", "topic": "two or three words", "ask": "the question", "why": "why it matters, in one line",
    "options": [
      { "label": "short answer", "detail": "what would happen", "pick": true },
      { "label": "another", "detail": "what would happen" }
    ]
  }]
}
```

`know`: up to 8, the ones that would hurt most if wrong. Mark every guess as yours: "I'll assume ...", from "my guess". Check it first with `node "<this folder>/game.js" "<that file>" --check`, and fix what it refuses.

Then run `node "<this folder>/game.js" "<that file>"`, in the background if you can. It opens a page on their computer, waits up to an hour, and prints the answers. Tell them the game is open and give them the printed link. If you have a browser pane they can see, add `--no-open` and open the link there.

If they are on a phone, talking by voice, or on another computer, the page can't reach them. Ask in the chat instead: AskUserQuestion if you have it, otherwise numbered questions with lettered options, at most 4 at a time.

Change nothing in the project until they answer. If they say "you decide", use your own picks and say which.

## 5. Read the answers

- `guess_correction` and `wrong_facts` beat everything you believed. If they change the plan, look again before you start.
- `decided` is settled. Do not reopen it.
- `ai_guesses` are your picks, not their wish. Keep them easy to change.
- `also` may hold the thing they really wanted.

Play one more round of at most 5 only if the answers opened a real choice. Then stop asking.

## 6. Lock the finish line

Say it back in one line: "Perfect here means ...". Then write 3 to 7 numbered checks from their answers. Each is something you can watch pass or fail: "A bill with two items saves in the test company", never "billing works". Put them in the task list so they survive a long chat. Anything new goes to "next level" unless the user adds it.

## 7. Finish it

After each part, run its check and show the score:

`███░░ 3/5  Bill with two items saves: passed (saved as bill 14)`

- A check counts only when you ran it and saw it pass. Reading the code is not passing.
- Never weaken a check to win. If it can't be done, mark it blocked and say why.
- The game never approves deploying, publishing, sending, paying or deleting. Ask for those separately.

When every check has passed or is blocked, stop. Report the score, what is blocked, which of your guesses you used, and what waits for the next level.

If something still needs a real person, phone, voice or customer, use the boss-fight skill, if it is installed, to make one boss.
