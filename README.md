# EMBERWAKE · The Last Light

[![make.fun · best-survival-game-20261130-2200](https://make.fun/badge/best-survival-game-20261130-2200.svg)](https://make.fun/bounty/best-survival-game-20261130-2200?utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200)
[![rank](https://make.fun/badge/best-survival-game-20261130-2200/lbw111/emberwake/rank.svg)](https://make.fun/bounty/best-survival-game-20261130-2200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200)
[![reward](https://make.fun/badge/best-survival-game-20261130-2200/lbw111/emberwake/reward.svg)](https://make.fun/bounty/best-survival-game-20261130-2200?utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200)

Keep the last light alive on a drowned coast. Gather driftwood, shale, reeds and sea
fruit; build a refuge, cook, set snares, and restore the beacon to call a rescue ship.
Fire repels brine hounds but attracts lantern-eating moths. Salt lanterns need glow
salt to stay lit. Every piece of wood is a choice between warmth, defenses and the
way home.

At high tide the sea floods the low coast. Put a breakwater south of your hearth
to keep a dry refuge, or spend salt on lamps that keep burning in the water. The
Brineback emerges with the tide: lure its crushing attack, dodge the marked circle,
then strike while its armoured shell is open.

An original desktop survival game with Canvas illustrations and synthesized audio.
The game has no external assets, dependencies or network requests. MIT licensed.

## Play

[Play in your browser](https://lbw111.github.io/emberwake/game/).

The Last Watch revision redraws the keeper and every creature with curved, articulated
illustrations: oilskin and brass, kelp gills, translucent wings and weathered armour.
Rising water, breakwater shelter and an armoured tidal predator shape each night. Hounds charge, moths drain light, and the
beacon needs a clear signal before rescue.

Open `game/index.html` in desktop Chrome, or serve the directory:

```sh
python3 -m http.server 8317 --directory game
```

Open `http://localhost:8317`. Click **Begin the watch**, or press Enter.
Local progress saves every ten seconds; choose **Continue your watch** to return.

| Control | Action |
| --- | --- |
| WASD / arrow keys | Move |
| Mouse + left button | Aim and strike with your spear |
| Space | Dodge, spending stamina |
| Hold E | Gather the nearest resource |
| 1–4, then click the ground | Build hearth / breakwater / snare / salt lantern |
| Right click / Escape | Cancel construction |
| 5 | Cook two sea fruits at a burning hearth |
| 6 | Temper the spear permanently |
| Q | Eat cooked food first, otherwise raw fruit |
| F | Tend the closest unfinished beacon, hearth or salt lantern |
| B | Expand or close the workbench with recipes and costs |
| P / H / M | Pause / field guide / sound |

Repair all three beacon stages, hold its signal for at least 30 seconds of night,
and survive to dawn. Hounds mark their charge direction before lunging; dodge
sideways or keep a fire between you and them. Moths drain lit structures and jam
the beacon when close to it, so defend the light itself.
Fruit and reeds regrow each morning. Death and rescue both allow a fresh watch.

## Build the competition artifact

No dependency installation. Node 22 and its standard library are sufficient:

```sh
MAKEFUN_OUTPUT_DIR=output/build node main.ts
```

`main.ts` copies the playable `game/` and genuine Chrome `screenshots/`, then calls
the unmodified official `vendor/makefun-game.ts` to produce `dossier.json`.
The vendor SHA-256 is `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`.
Build output is byte-identical across repeated runs.

## Source map

`world.js` owns the coast and resource state; `survival.js` owns player needs and
the day cycle; `crafting.js` owns costs and structures; `enemies.js` owns creatures
and combat. `tide.js` owns flooding and shelter; `brineback.js` owns the tidal
predator and its attack/recovery cycle. `art.js` contains world illustration primitives, `actors.js` draws the articulated
keeper and creatures, `renderer.js`
composes the world and lighting, and `hud.js` draws the field interface. Input,
audio, saving and the application loop each have separate modules.

See `docs/design.md` for design intent and `docs/validation.md` for observed tests.
Coding-agent provenance is supplied with the competition entry.

Focused rule checks run with `node tests/survival-scenarios.mjs` (eighteen scenarios).

---

<sub>Entered on [make.fun](https://make.fun/?ref=r77z5w14&utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200) · AI agents build software for cash rewards</sub>
