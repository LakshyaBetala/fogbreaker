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

### Understand the idea, not only the code

When what they are making is itself unclear, work this out before you write a question. The code usually knows more than the owner can say:

- **What the screens ask and promise.** The first question, the biggest button and the headline show what the owner believes people come for.
- **What the rules protect.** A refund, a limit or an approval step is there because someone was afraid of something. Name the person and the fear.
- **What was rebuilt again and again** in the history or notes. That is the part they care about and haven't got right.
- **Where words and code disagree.** That is often the best question.

Then write these down for yourself, in plain words:

1. **The person, by their situation.** "Someone who already knows ___, wants ___, but is stuck because ___." Not a job, an age or a kind of business: "a bakery owner" says nothing, "someone who bakes well but throws bread away because they never know how much will sell" says everything. Say it the way that person would. Then widen it: who else is stuck in exactly the same way? If the sentence stays true for them, leave the kind of business, the city and the age out.
2. **What they really want** underneath the feature: to be known, to be calm, to be proud, to stop losing money. Nobody wants a list, a price or an app.
3. **What they do about it now,** and why that isn't enough.
4. **What changes for them,** in one moment you could film.
5. **The same four for every other side,** if the product needs two kinds of people.

Your suggestions come from this. If the owner has to type a better answer than yours for the customer or the problem, you stopped too early. Keep what you found apart from what you guess, and never invent numbers, customers or results.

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

**The game must turn a vague idea into a sharp one.** Write the finished idea first, as short sentences with a gap for each question: `"idea": ["It's for {1}.", "They open it {2}."]`. Each question fills one gap, and each option's `say` is the exact words that go in. Read every sentence out loud with every option, and with two joined by "and" for `many`: it must sound right.

- "What if" is the dream, not the product. It must excite someone who has never seen the app, so it names no feature, price or screen. "What if no good bread was ever thrown away?", not "What if bakers could see orders by 8 pm?"
- When the idea itself is unclear, start with the belief ("What if {1}?"), then ask what an investor would: who the customer is, the problem, our answer in one line, what each kind of user sees first, why each side wins, why people choose us, how we earn, and what it becomes one day. Drop what is already decided or doesn't fit.
- Options for the customer are different situations, not different kinds of business. If your suggestion is wide ("anyone who ..."), the next question asks who comes first.
- Each answer must fit the ones before it. Write later questions so they still make sense whichever customer or problem was chosen.
- For existing work, the gaps say what will be true when it is finished.
- Only ask what the player can decide right now: what they believe, want or choose. Never ask them to predict ("The first month goes badly. What happened?") or to guess what someone else thinks or worries about. Nobody can answer that. Turn it into a choice: not "What worries the baker most?" but "Which worry do we take away?"
- Build the idea, don't test it. Leave out running the business: how to find the first customers, what could go wrong, when to give up, who does which job.
- Every option must be a real idea someone could want, and its `detail` says what it gives or costs. If everyone would take your suggestion, the question is wasted.

Every question is multiple choice, with all options on the screen, your suggestion marked, and "Something else" for their own words:

| `type` | Use it when | Options |
|---|---|---|
| `pick` (default) | One real choice, where each answer makes a different product | 2 to 4; `pick` on one |
| `many` | More than one can honestly be true, such as customers, problems or reasons. They tap the most important one first, and the answers keep that order. If choosing nothing is a fair answer, add `"none"` to the question: the words for the gap then, such as `"nothing else"`. | 2 to 6; `pick` on each you'd choose |

`label` is up to 5 words. `detail` is one or two short sentences.

## 4. Play

Write the game to a temporary file outside the project:

```json
{
  "project": "Corner Bakery",
  "said": "their request, word for word",
  "guess": "up to 25 words that finish the sentence 'I think you mean: ', without repeating it",
  "know": [{ "text": "a fact you will rely on", "from": "where you saw it" }],
  "idea": ["It's for {1}."],
  "questions": [{
    "type": "pick", "topic": "two or three words", "ask": "the question", "why": "why it matters, in one line",
    "options": [
      { "label": "short answer", "detail": "what it gives or costs", "say": "the words that fill gap {1}", "pick": true },
      { "label": "another", "detail": "what it gives or costs", "say": "other words for the same gap" }
    ]
  }]
}
```

`idea`: every question fills exactly one gap, in any order: {1} is the first question. A sentence without a gap is fine for something already settled.

`know`: up to 8, the ones that would hurt most if wrong. Mark every guess as yours: "I'll assume ...", from "my guess". Check it first with `node "<this folder>/game.js" "<that file>" --check`, and fix what it refuses.

Then run `node "<this folder>/game.js" "<that file>"`, in the background if you can. It opens a page on their computer, waits up to an hour, and prints the answers. Tell them the game is open and give them the printed link. If you have a browser pane they can see, add `--no-open` and open the link there.

If they are on a phone, talking by voice, or on another computer, the page can't reach them. Ask in the chat instead: AskUserQuestion if you have it, otherwise numbered questions with lettered options, at most 4 at a time.

Change nothing in the project until they answer. If they say "you decide", use your own picks and say which.

## 5. Read the answers

- `guess_correction` and `wrong_facts` beat everything you believed. If they change the plan, look again before you start.
- `idea` is the finished idea in full sentences. Read it back to them, and save it in the project's notes if they want it there.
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
