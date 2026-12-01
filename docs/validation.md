# Validation — Tidewatch revision, 2026-12-01

This document records the third submission candidate. Platform acceptance and blind
round ranking are checked separately after upload; no rank is promised.

## Actual Chrome playthrough

Desktop Google Chrome on macOS was driven with Playwright keyboard and mouse input.
The final fresh watch completed gathering, cooking, four structures, all three
beacon repairs, the Brineback encounter and rescue at 215.003 seconds, with 100 health
and 17 creatures defeated. A continuation of that watch's genuine dusk save reached
rescue at 215.007 seconds, also with 100 health and 17 defeated creatures. Both runs
reported zero JavaScript errors. Earlier exploratory runs informed the camera and
fuel preparation adjustments; they are not substituted for this revision's tests.

The driver read world positions to navigate. It never injected resources, health,
enemies, structures, clock values or victory. Continuation uses localStorage written
by the game's normal autosave and its normal Continue button. Captures are single,
uncomposited browser frames. The cover was selected from the continued run at
163.414 seconds, during a real Brineback attack warning.

A separate offline Chrome context opened game/index.html through file://, with
networking disabled. Movement, pause, guide freeze, workbench toggle, sound toggle,
dodge stamina and inventory preservation on unaffordable crafting passed. There
were zero HTTP requests and zero JavaScript errors.

## Rule checks

`node tests/survival-scenarios.mjs` passes fourteen scenarios covering hound charge
telegraph and commitment, moth fuel drain and beacon jamming, rescue, fire wards,
one-use snares, old-save compatibility, nearby refuelling, hunger/starvation/eating,
flooded versus sheltered hearths, destroyed-wall shelter loss, salt lamps in water,
high-ground safety, slower wading, Brineback warning and impact, open-shell damage,
once-per-night spawning and one-time kill rewards.

These isolated rules construct states for assertions. Screenshot runs use real
input only. All fourteen game JavaScript files pass Node syntax checks, and
`git diff --check` is clean. The Brineback warning uses the same 150-unit radius as
its damage check. Flooding and dry shelter use the same geometry as their display.

## Genuine screenshot evidence

| File | Observed state | Bytes |
| --- | --- | ---: |
| `01-keep-the-last-light.jpg` | Night cover: keeper, clock, health/hunger, satchel and gathered materials, burning hearth, breakwater, salt lamp, rising water and a Brineback crushing-circle warning. | 146,635 |
| `02-the-first-refuge.jpg` | Daytime gathering at Whisper Grove, pickup feedback, gathered materials, a cooked meal and the first camp. | 148,063 |
| `03-the-fog-arrives.jpg` | Dusk preparation: completed beacon, burning hearth, wall and salt lamp, with materials left for the night. | 141,727 |
| `04-defend-the-light.jpg` | A wick moth drains the salt lamp while the keeper defends the camp with a spear. | 137,169 |

All four JPEGs are 1280 × 800 and below 256 KiB. No staged screenshot mode, image
compositing or outside artwork was used. The cover meets every visible survival
requirement in one actual gameplay frame.

## Build verification

Node 22.22.0 ran main.ts into two fresh directories in 90 ms and 76 ms. Relative paths, sizes and SHA-256 hashes match
byte for byte. The official buildDossier independently reproduces dossier.json.

The output has 21 files / 24 entries and 1,481,283 bytes. Game files total
70,119 bytes across 17 entries; the dossier is 837,570 bytes. All game/output
size, count and path limits, screenshot constraints and absence of symlinks pass.

The freshly downloaded kit's starter/vendor/makefun-game.ts is byte-identical to
our vendor file, SHA-256
`dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`.

## Provenance and retained revisions

The previous accepted revision is af747b866053c4b545875ca62f4dcc03d60f4f79.
Its screenshots, receipt, status and transcript bundle are preserved privately under
output/round2-baseline/. The first accepted revision also remains recoverable.

This entry refreshes all four complete official Codex app-server public histories,
including the earlier skill-review sessions. ATIF conversion retains unchanged API
responses, original response groups and exact recorded provider usage. Protected
instructions and encrypted payloads unavailable in the public export remain declared
gaps, as in the accepted entries. No messages, timestamps, usage or development code
are fabricated. Private credentials and receipt claim codes are redacted by the
kit, never printed or committed. Local evidence and unselected captures remain in
output/; private platform records and bundles remain in competition/.
