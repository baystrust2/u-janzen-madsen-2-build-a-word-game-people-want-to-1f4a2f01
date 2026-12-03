# Blendsmith — the portmanteau forge

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/baystrust2/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/baystrust2/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Blendsmith** is an original word game with a fresh twist on wordplay: every
answer is a **portmanteau** — two words welded into one. The forge shows you two
source words and a clue, and you type the welded word: **SMOKE + FOG → SMOG**,
**BREAKFAST + LUNCH → BRUNCH**, **MOTOR + HOTEL → MOTEL**.

## How it plays

- **8 blends per game, 150 seconds on the clock** — 3 apprentice, 3 journeyman,
  2 master blends from a dictionary of 48 real portmanteaus.
- **Live letter feedback**: each typed letter turns green in the right slot and
  red in the wrong one, as you type, with a counter of how many letters already
  sit right.
- **Scoring with depth**: 100 + 10 per letter per forge, a speed bonus up to
  +60, a streak multiplier (+10% per forge in a row, up to ×2), and tier
  multipliers (master ×1.5, journeyman ×1.25). Hints cost 15, a wrong forge 5.
- **Hints and skips**: reveal a letter (H) or skip a blend (S) — skipping
  breaks your streak.
- **Full game arc**: title screen, how-to-play screen, forge rounds with a
  points breakdown after every blend, and a results screen with your rank
  (Forge Novice → Grand Blendsmith), stats, and the full list of blends forged
  and missed.

## Controls

| Input | Action |
| --- | --- |
| Type letters / click on-screen keys | Fill the blend's slots |
| Enter | Forge the word |
| Backspace | Undo a letter |
| H | Reveal a letter (−15 pts) |
| S | Skip this blend |
| ? | How to play |
| R | Play again (results screen) |

## Play it

No install, no network: serve `game/` with any static server and open
`index.html` in desktop Chrome.

```sh
node serve.ts   # then open http://localhost:8080
```

## Files

- `game/index.html` + `game/style.css` — page shell and the forge's look
- `game/src/words.js` — the 48-blend dictionary, self-validated
- `game/src/state.js` — the forge's state machine (title → play → results)
- `game/src/scoring.js` — forge arithmetic (points, streaks, tiers)
- `game/src/render.js` — every screen, built from state
- `game/src/input.js` — keyboard and mouse
- `game/src/shots.js` — deterministic screenshot scenes (`?shot=…&seed=…`)
- `game/src/config.js`, `game/src/random.js` — tuning constants, seeded RNG
- `main.ts` — hands the game in: copies `game/` + `screenshots/` to `/output`
  and writes `/output/dossier.json` with the vendored `makefun-game.ts` library
- `screenshots/` — four real renders of the game (cover, how-to, play, results)

## Entry

Built for the make.fun competition **"Build a Word Game People Want to Play"**
(`u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01`). MIT licensed.
