# Validation — polished revision, 2026-12-01

This document describes the polished revision prepared for the second submission.
The user authorized submitting it after local validation. These tests describe the
artifact itself; platform acceptance is checked separately after upload. The earlier
accepted entry was commit
`d9f0c0bfeeaa23e00023eae4c9d5a4e9d1b5acef`.

## Actual Chrome playthrough

Desktop Google Chrome on macOS was driven with Playwright keyboard and mouse input.
A fresh watch completed gathering, cooking, construction, all three beacon repairs,
night defense and rescue at 215.002 seconds of simulation, with 100 health,
14 defeated creatures and four structures built. A second run continued the game's
own saved dusk progress, reached rescue at 215.011 seconds, and provided additional
night-combat screenshots. Both reported no JavaScript errors.

The driver read world positions to navigate but did not inject resources, health,
enemies, structures, clock values or victory. Continued play loaded the game's own
localStorage save through its normal Continue button. Captures are individual,
uncomposited browser frames, not illustrations or reconstructed scenes.

A separate Chrome context disabled networking and opened `game/index.html` through
`file://`. Movement, pausing, guide freeze, sound toggle, dodge stamina and inventory
preservation on unaffordable crafting passed. There were zero HTTP requests and
zero JavaScript errors. The local HTTP preview also returned HTTP 200.

## Rule and compatibility checks

`node tests/survival-scenarios.mjs` passes nine isolated scenarios:

- A hound warns before charging and keeps its original direction after a sidestep.
- Staying in the charge path causes one hit.
- A moth drains fuel; an extinguished lantern loses its ward until refuelled.
- A nearby moth jams the beacon; removing it resumes signal progress and rescue.
- Fire repels hounds, and a spent snare cannot trigger twice.
- Old lantern saves migrate once; a spent new lantern stays spent after reload.
- A hound charging in an old save resumes with a finite direction.
- A completed beacon does not block refuelling a nearby lantern.
- Night travel consumes food; starvation hurts; eating restores hunger.

These isolated rule tests construct states for assertions. Screenshot playthroughs
use real input only. All 12 game JavaScript files pass Node syntax checks, and
`git diff --check` is clean. Visual inspection confirmed readable night silhouettes,
charge warnings, light-drain labels and the keeper remaining visible beside lamps.

## Screenshot evidence

| File | Observed state | Bytes |
| --- | --- | ---: |
| `01-keep-the-last-light.jpg` | Night cover: keeper, night clock, health/hunger numbers, six inventory slots, gathered materials, hearth, salt lantern, breakwater and snare. A hound is held back by light while a moth drains the hearth; the beacon reports JAMMED. | 163,010 |
| `02-the-first-refuge.jpg` | Daytime wood gathering, pickup feedback, cooked food, first camp and partly repaired beacon. | 151,843 |
| `03-the-fog-arrives.jpg` | Dusk, four built structures, fully repaired beacon and the remaining material budget before the night. | 157,855 |
| `04-defend-the-light.jpg` | Late-night hound charge, spear-hit feedback, damaged breakwater and a salt ward with 15 seconds of fuel left. | 158,837 |

All four are real JPEG renders at 1280 × 800. Each is below 256 KiB; the first
filename is the cover. The cover and late-night frame were selected from the
continued, input-driven watch. The day and dusk frames are from the fresh watch.

## Build verification

Node 22.22.0 ran `main.ts` into two fresh directories, using standard-library imports
and no package installation. The builds completed in 86 ms and 74 ms on this Mac.
Their relative paths, file sizes and SHA-256 hashes are identical. A separate call
to the unmodified official `buildDossier` reproduces `dossier.json` byte for byte.

The artifact has 19 files and 22 total entries, totaling 1,595,812 bytes. The game
has 15 entries and 59,910 bytes. The dossier is 904,357 bytes. Game/output counts,
sizes, path lengths, screenshot dimensions and the absence of symbolic links were
checked against the competition caps. These are local checks, not a new platform
acceptance result.

The unchanged vendor SHA-256 is
`dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`.

Local evidence is retained under `output/`: `polish-validation.json`,
`playwright/watch-report.json`, `playwright/offline-report.json`, and the genuine
capture candidates. The original submitted screenshots are backed up separately
under `output/baseline/screenshots/`.

## Earlier submitted revision

The earlier public commit passed the platform's checks and is still the submitted
entry. Its recorded acceptance result and authentic coding-agent provenance remain
under `competition/`; those records have not been replaced by local polish results.
The new submission includes a refreshed export of the complete public coding-agent
history, original response boundaries and exact recorded provider usage, with the
same explicit API export limitations as the earlier entry. No messages, times,
token counts or code are fabricated to fill a gap.
