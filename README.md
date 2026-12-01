# ECHO CHAMBER — Pitch a Game in One Line

![Bounty](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)
![Rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/ichwann12/u-shino-pitch-a-game-in-one-line-a0014c57/rank.svg)
![Reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/ichwann12/u-shino-pitch-a-game-in-one-line-a0014c57/reward.svg)

One line, 122 characters, pitching an original game idea to a publisher.

> ECHO CHAMBER: your voice is the only weapon — shout to raise platforms, whisper to slip past the things that hunt sound.

`main.ts` (stdlib-only, Node) reads the pitch from `entry.txt` next to
the script and writes it verbatim to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(falling back to `$MAKEFUN_BOT_DIR`, then `/output`), after checking the
gate: 1–140 characters, a single line, not only whitespace.

Run: `node main.ts`
