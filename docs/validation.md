# Validation — Last Watch revision, 2026-12-01

This document records the fourth submission candidate. Platform acceptance and blind
round ranking are checked separately after upload; no rank is promised.

## Actual Chrome playthrough

Desktop Google Chrome on macOS was driven with Playwright keyboard and mouse input.
The final fresh watch completed gathering, cooking, four structures, all three
beacon repairs, the Brineback encounter and rescue at 215.004 seconds, with 100 health
and 17 creatures defeated. An earlier run of the new actor art completed at
215.007 seconds with 100 health and 15 defeated creatures; its genuine dusk save
also continued to rescue. All runs reported zero JavaScript errors. The final fresh
run includes the last camera, label and locomotion refinements.

The driver read world positions to navigate. It never injected resources, health,
enemies, structures, clock values or victory. Continuation uses localStorage written
by the game's normal autosave and its normal Continue button. Captures are single,
uncomposited browser frames. The cover is an unchanged frame from the final fresh
run at 162.314 seconds, during a real Brineback crushing attack warning.

An input-only failure run walked into danger and reached zero health at 57.056
seconds. Clicking Keep Another Watch reset health to 100 and began a fresh game;
no script state was injected and no JavaScript errors occurred.

A separate offline Chrome context opened game/index.html through file:// with
networking disabled. Movement, pause, guide freeze, workbench toggle, sound toggle,
dodge stamina and inventory preservation on unaffordable crafting passed. There
were zero HTTP requests and zero JavaScript errors.

Four viewports (1280 × 800, 1920 × 1080, 1024 × 768 and 960 × 600) passed scaled mouse
coordinates, movement, workbench clicks and pause/resume. Blur-save and reload through
Continue preserved position. Measured frame intervals on this Mac were 16.7 ms median
and 16.7 ms at the 95th percentile over 170 sampled frames, not a cross-device guarantee.

## Rule checks

`node tests/survival-scenarios.mjs` passes eighteen scenarios covering hound charge
telegraph and commitment, moth fuel drain and beacon jamming, rescue, fire wards,
one-use snares, old-save compatibility, nearby refuelling, hunger/starvation/eating,
flooded versus sheltered hearths, destroyed-wall shelter loss, salt lamps in water,
high-ground safety, slower wading, Brineback warning and impact, open-shell damage,
once-per-night spawning and one-time kill rewards. Added scenarios cover nearest
camp-target priority beside an unfinished beacon, full-lamp resource preservation,
invalid placement explanations without material loss, and malformed-save rejection.

These isolated rules construct states for assertions. Screenshot runs use real
input only. All fifteen game JavaScript modules pass Node syntax checks, and
`git diff --check` is clean. Attack and flood geometry remain shared between their
simulation and visible indicators. Actor artwork keeps feet-origin coordinates
independent from the existing collision and attack radii.

## Genuine screenshot evidence

| File | Observed state | Bytes |
| --- | --- | ---: |
| `01-keep-the-last-light.jpg` | Night cover: keeper, clock, health/hunger, gathered inventory, hearth, breakwater, salt lamp, tide and a full Brineback crushing-circle warning. A hound approaches from the northeast. | 144,882 |
| `02-the-first-refuge.jpg` | Daytime gathering, pickup feedback, gathered materials, a cooked meal and the first camp. | 147,498 |
| `03-the-fog-arrives.jpg` | Dusk preparation: completed beacon, burning hearth, wall and salt lamp, with materials left for the night. | 140,853 |
| `04-defend-the-light.jpg` | A wick moth drains the salt lamp while the keeper defends the camp, with the tide receding. | 138,599 |

All four JPEGs are 1280 × 800 and below 256 KiB. No staged screenshot mode, image
compositing or outside artwork was used. A separate art study canvas was used to
inspect the illustrations and is explicitly labelled as a study; it is not in the
submission screenshots or game. No image-generation service was used. The actor
art is original, code-authored curves and gradients rendered by Canvas at runtime.

## Build verification

Node 22.22.0 ran main.ts into two fresh directories in 97 ms and 82 ms. Relative paths,
sizes and SHA-256 hashes match byte for byte. The official buildDossier independently
reproduces dossier.json.

The output has 22 files / 25 entries and 1,512,591 bytes. Game files total
87,675 bytes across 18 entries; the dossier is 853,084 bytes. All game/output size,
count and path limits, screenshot constraints and absence of symlinks pass.

The freshly downloaded kit's starter/vendor/makefun-game.ts is byte-identical to
our vendor file, SHA-256
`dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`.

## Provenance and retained revisions

The previous accepted revision is ace115ed841b5d7eec79150c6b3c898190553bc9.
Its screenshots, receipt, status and transcript bundle are preserved privately under
competition/entry-3-accepted/. Both earlier accepted entries remain recoverable.

This entry refreshes all four complete official Codex app-server public histories,
including the earlier skill-review sessions. ATIF conversion retains unchanged API
responses, original response groups and exact recorded provider usage. Protected
instructions and encrypted payloads unavailable in the public export remain declared
gaps, as in the accepted entries. No messages, timestamps, usage or development code
are fabricated. Private credentials and receipt claim codes are redacted by the
kit, never printed or committed. Local evidence and unselected captures remain in
output/; private platform records and bundles remain in competition/.
