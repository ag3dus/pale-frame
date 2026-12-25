# Pale Frame

A top-down pixel art action RPG that runs in the browser. You pilot a biomechanical mech through three generated industrial zones, take enemy machines apart, and graft their limbs onto your own frame.

## Play

Open `index.html` in a browser. There is nothing to install and nothing to build.

Progress is saved in the browser, on the device you play on.

## Controls

| Action | Mouse and keyboard |
| --- | --- |
| Move | WASD or arrow keys |
| Melee, with every melee weapon you carry at once | Left click, or J |
| Power attack, with a single melee weapon | Hold left and right click together |
| Shoot | Right click, or L |
| Dodge | Space |
| Sprint | Hold Shift, or keep holding Space after a dodge |
| Parry | Middle click, C, or V |
| Guard | Keep holding the parry button |
| Rip a part off, use | E |
| Slow-motion slicing on a nearly dead machine | F |
| Repair kit | Q |
| Reload | R |
| Put every weapon away, or take them out again | X |
| Skills | 1 to 5 |
| Gear, levels, map, menu | I, K, M, Esc |
| Debug mode | ` |

Touch controls appear on phones and tablets.

## Bare hands

Take your weapons off in the gear screen, or press X to put them away. The timing of each click picks the next blow.

| Timing | Blow |
| --- | --- |
| Click as each hit lands | Jab, cross, hook, haymaker, each one harder than the last |
| Pause before the second click | Gut punch. Pause again for a ground slam |
| Pause before the third click | Uppercut to the head |
| Pause before the fourth click | Spinning kick that hits everything around you |
| Click out of a dodge or a sprint | Lunge |
| Click right after a parry | Counter |
| Both mouse buttons together | Two-fisted ground slam |

## Paint

The gear screen can paint every part of the mech one color, from a preset or a color you pick. Weapons keep their own.

## Code

Plain JavaScript on a 2D canvas, with no engine. All files share one global scope and load in the order listed at the end of `index.html`.

| File | What is in it |
| --- | --- |
| `data.js` | Every number and table you would want to tune |
| `world.js` | Map generation and tiles |
| `sim.js` | Rules: hero, machines, bosses, loot, progress |
| `parts.js` | Limbs, grafting, and every arm the mech carries |
| `fists.js` | Bare-handed blows and the click timing that links them |
| `fight.js`, `clash.js` | Parrying, attack warnings, weak spots, impact frames |
| `mechs.js`, `pose.js`, `view.js` | Bodies, key poses for every swing, animation, and drawing |
| `light.js`, `shade.js` | Lamps, fog of war, per-pixel lighting, shadows |
| `cut.js` | Slow-motion slicing |
| `sound.js`, `modem.js`, `music.js` | Synthesized sound effects, the machines' modem screams, and the chiptune soundtrack |
| `ui.js`, `main.js`, `debug.js` | Menus, input, the main loop, debug tools |
