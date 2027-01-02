# Test harness

`tools/harness/play` runs Chair Nine in a headless browser so a script or an agent can play it: start it, press the game's own actions, take screenshots, read the game state and run bot fights. It follows the harness contract from the game kit.

The game itself is not changed. Nothing in `index.html` or the game's scripts knows about the harness, so normal play is exactly as before.

## Setup

```
npm install
npx playwright install chromium
```

On a machine that can't download Playwright's browser, `npm install --no-save @sparticuz/chromium` gives a Chromium from npm that the harness finds on its own. `CHROMIUM_PATH=/path/to/chrome` points it at any other Chromium.

## Commands

| Command | What it does |
| :- | :- |
| `play start [--seed N]` | Starts the game in the background on the title screen, paused. Prints `ready`. |
| `play do STEP...` | Runs the steps in order, then pauses. Prints each screenshot's path. |
| `play state` | The game as JSON: scene, player, enemies, resources, recent messages, errors. |
| `play goto NAME [--class ID]` | Jumps to a checkpoint: `title`, `new` (fresh game on the class page), `town`, or a stage (`yards`, `halls`, `shaft`, `dock`, `city`, `intake`, `garden`, `gallery`, `stair`, `table`). Stages use the debug jump, scaled to that stage. Class defaults to `blade` (Duelist). |
| `play sim --bot NAME --runs N [--seed N]` | Bot fights, nothing drawn. Prints win rate, death rate and averages as JSON. |
| `play stop` | Ends the session. |

Steps:

- `ACTION:FRAMES` holds an action, as in `right:30`. Join actions with `+`, as in `right+hit:10`.
- `aim@X,Y` moves the mouse to a screen position from `0,0` (top left) to `1,1`. Clicks with `hit:1` press menu buttons there.
- `wait:FRAMES` lets the game run with no input.
- `shot` saves `playtest/shots/NNNN.png`. (`shot:N` with a number holds the Shoot action instead.)

Actions are the game's own names from `binds.js`: `up down left right dash run hit shot par foc kit use cut load fist sk1`–`sk5 gear moves pts map`. Each is pressed on the key or mouse button it is bound to, through the same handlers a player's keyboard and mouse reach. Controller-only actions (`lock`, `prev`, `next`, `mod`) aren't available.

A new game from the title: `play do dash:1 dash:1` (any key wakes it, then Space presses New game), then click a class and its Play button with `aim@X,Y hit:1`.

### sim options

- `--bot idle | brawler | gunner`. Idle stands still, brawler walks in and holds melee, gunner keeps its distance and holds shoot. They are deliberately simple.
- `--stage ID` (default `yards`), `--class ID` (default `blade`), `--wave N` machines per fight (default 4, picked from the machines that stage really has), `--frames N` time limit per fight (default 3600 = one minute).
- `--watch FRAMES` draws the fight and saves a screenshot every FRAMES, to see what a bot is doing.

Each run uses the next seed, so `--seed 5 --runs 4` plays seeds 5, 6, 7 and 8.

## How it works

- `session.mjs` is the background process. It holds the browser and answers the `play` commands over a local port. The game's files are served straight from the working copy, and nothing leaves the machine.
- `page-init.js` goes into the page before the game's scripts. It replaces `Math.random` with one seeded source and takes over the page's clock, frames and timers. No frame runs until a command asks for one, which is what keeps the game paused between commands and makes a run repeatable. Each frame is exactly one fixed game tick.
- Sound stays asleep, since the audio clock runs on real time.
- The canvas is drawn on the CPU (`--disable-gpu`). The game reads pixels back often, and a software GPU stalls on that. Drawn play runs at about 20 ms a frame on a cloud machine; `sim` skips drawing and runs a minute of fighting in well under a second.
- Any error the game throws, and anything it writes with `console.error`, makes the command fail and prints it. A game that stops answering times out and the session is stopped.

## Checked

- The same seed and steps twice gave identical `state` and pixel-identical screenshots. A different seed gave a different stage.
- The screenshots show the real game: title, class page, stages, fights.
- An error put into the game on purpose made `play do` fail and print it.

## Files

`playtest/` (screenshots, the session file) and `node_modules/` are in `.gitignore`.
