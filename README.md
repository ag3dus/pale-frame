# Pale Frame

A top-down pixel art action RPG that runs in the browser. You pilot a biomechanical mech through three generated industrial zones, take enemy machines apart, and graft their limbs onto your own frame.

## Play

Open `index.html` in a browser. There is nothing to install and nothing to build.

Progress is saved in the browser, on the device you play on.

## Controls

| Action | Mouse and keyboard |
| --- | --- |
| Move | WASD or arrow keys |
| Melee | Left click, or J |
| Shoot | Right click, or L |
| Dodge | Space |
| Parry | Middle click, C, or V |
| Rip a part off, use | E |
| Slow-motion slicing on a nearly dead machine | F |
| Repair kit | Q |
| Reload | R |
| Skills | 1 to 5 |
| Gear, levels, map, menu | I, K, M, Esc |
| Debug mode | ` |

Touch controls appear on phones and tablets.

## Code

Plain JavaScript on a 2D canvas, with no engine. All files share one global scope and load in the order listed at the end of `index.html`.

| File | What is in it |
| --- | --- |
| `data.js` | Every number and table you would want to tune |
| `world.js` | Map generation and tiles |
| `sim.js` | Rules: hero, machines, bosses, loot, progress |
| `parts.js` | Limbs, grafting, and every arm the mech carries |
| `fight.js`, `clash.js` | Parrying, attack warnings, weak spots, impact frames |
| `mechs.js`, `view.js` | Bodies, animation, and drawing |
| `light.js`, `shade.js` | Lamps, fog of war, per-pixel lighting, shadows |
| `cut.js` | Slow-motion slicing |
| `sound.js`, `music.js` | Synthesized sound effects and the chiptune soundtrack |
| `ui.js`, `main.js`, `debug.js` | Menus, input, the main loop, debug tools |
