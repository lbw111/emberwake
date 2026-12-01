# Validation — 2026-12-01

The playable game and submission screenshots were tested in desktop Google Chrome
on macOS. Playwright drove keyboard and mouse input. No game resources, clock,
health, enemies or buildings were injected to create the submitted screenshots.
Screenshots are single, uncomposited browser renders at 1280 × 800.

## Observed gameplay

A fresh watch completed the full gather → build → repair → defend → rescue loop.
The player gathered resources, built a hearth, breakwater, snare and salt lantern,
cooked food, repaired all three beacon stages, fought night creatures and reached
dawn with the rescue condition satisfied. The observed final state was `won` at
215.002 seconds of simulation, with 100 health, 12 kills and four structures built.
The browser reported no JavaScript errors.

The automation initially treated either terminal state as a stop exception; its
saved report explicitly records `ended: "won"`. This is a driver reporting detail,
not a game failure. The game displays its rescue ending normally.

A separate Chrome context with networking disabled opened `game/index.html`
directly through `file://`. It verified movement, pausing, the field guide freezing
simulation, mute, stamina consumption on dodge, and no inventory deduction for
unaffordable crafting. No HTTP requests or console exceptions were observed.
The GitHub Pages deployment also returned HTTP 200 and passed a separate Chrome
start-and-movement check without JavaScript errors.

During testing, quick-click construction input and pause during construction were
fixed, and the camera and fog were adjusted to keep threats and the beacon readable.

## Screenshot evidence

| File | State and evidence |
| --- | --- |
| `01-keep-the-last-light.jpg` | Night cover: player in the world, night clock, health and hunger readings, six inventory slots, gathered resources, four constructed objects, repaired beacon and visible brine hound. |
| `02-the-first-refuge.jpg` | Daytime gathering and first refuge, with the beacon partly repaired. |
| `03-the-fog-arrives.jpg` | Dusk preparations, constructed camp and restored beacon before the night defense. |

All three are genuine rendered game frames, JPEG format, at 1280 × 800, each below
256 KiB. The first filename is the cover.

## Build and provenance

The build uses Node 22.22.0 and only standard-library imports. It copies `game/` and
`screenshots/` and invokes the unmodified kit's `buildDossier`. Two fresh build
directories were compared by file path and SHA-256, including the dossier. A fresh
call to the official builder reproduces the dossier byte for byte. File counts,
sizes, path lengths and the absence of symlinks were checked against the kit caps.
The final output contains 18 files and 21 total entries, totaling 1,121,271 bytes;
the dossier is 633,966 bytes. Screenshot sizes are 136,765, 151,429 and 145,258 bytes.

The official vendor SHA-256 is
`dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`.

The competition receives a separate bundle of the four persisted Codex sessions:
the implementation session and three earlier skill-research sessions. The bundle
explicitly declares its export limitations. All public history supplied by Codex's
official app-server export is retained and attached unchanged for audit. Its
expanded command and edit callbacks are grouped by the actual model-response
boundaries; original event times and exact provider usage accompany them. Protected
platform instructions and encrypted payloads are not exposed by that API. The
official local transcript checks are
run before submission; no messages, code events, timestamps or token counts are
invented to satisfy them.
