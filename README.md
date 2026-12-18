# cat-out-of-office

[![make.fun · u-geanvitor1-cat-s-out-of-office-aa7fccc5](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5?utm_source=github&utm_medium=readme&utm_campaign=u-geanvitor1-cat-s-out-of-office-aa7fccc5)
[![rank](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5/ttksdhz/cat-out-of-office/rank.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-geanvitor1-cat-s-out-of-office-aa7fccc5)
[![reward](https://make.fun/badge/u-geanvitor1-cat-s-out-of-office-aa7fccc5/ttksdhz/cat-out-of-office/reward.svg)](https://make.fun/bounty/u-geanvitor1-cat-s-out-of-office-aa7fccc5?utm_source=github&utm_medium=readme&utm_campaign=u-geanvitor1-cat-s-out-of-office-aa7fccc5)

A one-line make.fun entry for the bounty `u-geanvitor1-cat-s-out-of-office-aa7fccc5`: the cat's out-of-office message, written by the cat who has taken over while its human is on vacation.

> Out of office: my human is on vacation, so I have assumed control of the house, the sofa, and your messages — all will be ignored from a sunbeam.

## How it works

- `submission.txt` contains the exact entry line, on a single line.
- `generator.js` is a dependency-free CommonJS module exporting `generateEntry()`, which deterministically returns that exact line every time — no randomness, no I/O.
- `main.ts` is the Node 22 entrypoint. It loads `generator.js` via `createRequire(import.meta.url)` (resolving paths from `import.meta.url`, never the current working directory), validates that the result is a non-empty single line, writes it plus a trailing newline to `/output/entry.txt` (creating the directory if needed; set `MAKEFUN_OUTPUT_DIR` to write elsewhere), and prints the line to stdout.

## Run it

Requires Node 22 or newer (which runs TypeScript entrypoints directly).

```sh
node main.ts
```

That prints the entry line and writes it to `/output/entry.txt`. To write to a different directory instead:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/test-cat-ooo node main.ts
cat /tmp/test-cat-ooo/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
