# Changelog

## 0.2.0 (1 January 2027)

- The game now builds your idea: a paragraph with gaps that your answers fill, ready to copy at the end.
- Before asking, the skill works out who the project is for, what stops them and what changes for them, from the code itself.
- Multiple choice only, with every option on the screen. Some questions take several answers, most important first.
- New look and sound. Sound can be turned off, and reduced motion is respected.
- A game can be written for someone else (`intro`, `to`) and stay open longer (`--hours 24`). `--log` records a playtest on your own computer.
- `game.js <file> --check` tests a game without opening it.
- On small phones, the Next button no longer covers "Something else".
- Changed: a game file now needs `idea`, and every option needs `say`.

## 0.1.0 (31 December 2026)

First version.

- **Check Everything:** a question game for vague requests, with 1 to 15 questions to match the size of the job.
- **Boss Fight:** one short real-world test per project, ended only by words the user really sent.
