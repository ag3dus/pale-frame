# Class depth: the Conductor as the reference

This page lists everything the Conductor (class id `mage`) has, so the same depth can be given to the other five classes. The last section is a checklist to copy for each class.

## 1. What the class is

- **Name and role:** Conductor, tech mage. Colour `#7fb2d6`.
- **One-line play:** Charge them up, then set them off.
- **Stat shape (`CLASSES.mage.m` in data.js):** 60% more energy (`pr 1.6`), energy back 60% faster (`regen 1.6`), skills 25% harder (`skill 1.25`), weapons 20% weaker (`melee .8`, `gun .8`).
- **Starting kit:** conductor arms, head, body and legs (no held weapon; hands are the weapon).

## 2. The class rule (the thing only this class does)

**Charge** (`RULES.charge`, `charge()` and `setOff()` in class.js). Every bolt leaves a charge on what it hits. Three charges on one machine and it blows, hitting everything in 78 paces and jumping to the two nearest. A melee hit sets a charge off early and gives energy back.

Why it works as a rule: it changes what you aim at (spread charges, then pop), it ties every skill together (most skills charge or set off), and it pays you for mixing hands and lightning.

## 3. The base attack and its two ways

**Arc** (`SKILLS.arc`, free, on the shot button). Two light bolts and a heavy one that jumps (`RULES.bolt`). Holding both buttons is **Flashover**, a strike from the sky (`RULES.flash`).

From rank 2 it goes one of two ways (`WAYS.arc` in ways.js). You can swap between them at any time in the skills page.

| Way | What it does | Rules |
|---|---|---|
| Rapid Arcs | Hold to spin up to 9 bolts a second that jump further the faster they run | `RULES.rapid`, `rapidStep()` |
| Power Arcs | Hold to gather a ball between the hands, let go to throw it through a line. Past full it **overcharges**: costs energy, longer, harder, and breaks walls along its path | `RULES.power` (`over`, `drain`, `far`, `boost`), `powerStep()`, `powerBolt()` |

Overcharge is shown in the class gauge as "Overcharge" (class.js gauge).

## 4. Skills (four, each with two ways)

| Skill | Base | Way A | Way B |
|---|---|---|---|
| Thunderhead (`storm`) | A storm follows your aim, strikes charge | Storm Front: hunts by itself, longer, lighter | One Strike: everything at once on one spot |
| Discharge (`vent`) | Carry a field that throws back, lashes, burns rounds | Cage: no rounds get in, blows do 45% less | Blowout: all at once, sets off every charge |
| Magnet (`well`) | A core drags machines into a heap, then snaps | Press: holds twice as long and crushes | Flipped Poles: pulls in, then flings at walls |
| Rewire (`wire`) | Turn machines to fight for you | Whole Crew: more machines, shorter | Keeper: one machine, for good |

## 5. Perks (passive ranks, `UPGRADES` with `cls:'mage'`)

| Perk | Opens | What it does | Where |
|---|---|---|---|
| Deep Cells | lvl 1 | Energy back faster | sim stats |
| Long Arc | lvl 2 | Arcs and charges jump further | `chain()`, `setOff()` |
| Overload | lvl 4 | Charges blow harder | `setOff()` |
| Grounding (new) | lvl 1 | Stand still half a second and bolts jump to the nearest machine, charging it | conductor.js |
| Static Skin (new) | lvl 2 | What hits you up close is bitten back and charged | conductor.js |
| Afterimage (new) | lvl 3 | A dodge leaves a charged echo that bursts | conductor.js |
| Feedback (new) | lvl 4 | Charges that go off give energy back | conductor.js |

Each new perk changes how you play (stand and hold ground, trade hits up close, dodge through crowds, chain charges for energy), not only a number.

## 6. Feel and presentation

- Bolt sound is layered: crunch, crack and thump (sound.js `bolt`).
- Hands drive the art: the charge ball sits between the hands (`palmAt` in view.js, `gathArt` in ways.js); seen from behind it is drawn behind the body.
- Sparks between the hands while gathering; screen shake grows with overcharge.

## 7. Checklist to copy for each other class

For each class, fill these in. The Conductor's answer is in brackets.

1. **Class rule** that changes what you aim at and ties the kit together [Charge].
2. **Base attack with two real ways**, each a different playstyle, both swappable any time [Rapid vs Power].
3. **A push-past-full mechanic** on one way, paid with a resource, with a visible gauge [Overcharge].
4. **Four skills, each with two ways** that change the skill's job, not just its numbers [section 4].
5. **Six or seven perks**: three number perks plus three or four play-changing perks (standing still, getting hit, dodging, spending the class resource) [section 5].
6. **Environmental interaction**: something in the kit breaks walls or uses the room [overcharged bolt breaks concrete; Flipped Poles throws into walls].
7. **Sound with layers** for the main attack, and art that follows the hands or weapon [section 6].
8. **A gauge** in the HUD that shows the class resource and its states [Charge count, Gathering, Overcharge].

Current state of the other classes, as a starting point:

| Class | Rule | Base ways | Skills with ways | Perks |
|---|---|---|---|---|
| Gunner | Hot Reload | none | lance, dump, turret, mortar (all have two ways) | 3 |
| Duelist | Fury | none | dashcut, hurlblade, whirl, over (all have two ways) | 3 |
| Juggernaut | Payback | none | drop, rush, haul, digin (all have two ways) | 3 |
| Ghost | Blindside | none | camo, decoy, behind, chaff (all have two ways) | 3 |
| Runner | Momentum | none | skip, pinball, trail, slip (all have two ways) | 3 |

The biggest gaps against the Conductor: no class but the Conductor has a base attack with two ways or a push-past-full mechanic, and all have only three perks.
