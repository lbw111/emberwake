# EMBERWAKE — The Last Light

An original, offline survival game about keeping a drowned coast's last beacon alive.

The keeper gathers driftwood, shale, reeds and sea fruit. Wood is shared between fire,
construction and beacon repairs. Raw fruit keeps hunger at bay; cooking it spends fuel
but heals. Reeds make snares and lanterns. Luminous salt can be gathered from coastal
deposits or earned in combat; it is shared by beacon repairs, lantern fuel and the
spear upgrade. Repair three beacon stages and hold the beacon's light
through a night to guide the rescue ship home.

The day lasts 100 seconds, dusk 25, night 90 and dawn 25. Shore crabs are present by day;
night brings charging brine hounds and lantern-eating moths. Fire repels hounds but draws
moths. Position snares and barriers before the fog arrives. Enemies telegraph attacks,
the camera looks toward the mouse, and dodge spends stamina. Death and victory both
have replay. Pause, sound, a field guide and local saving are available.

Canvas 2D with a 1280 × 800 logical viewport and proportional letterboxing. Original
vector illustrations, gradients, seeded environmental detail and synthesized audio;
no outside images, fonts, engines or requests. Classic scripts also run from file://.
Warm brass and parchment HUD, crimson keeper, teal water, indigo night, amber lights.
Entity silhouettes and ground contacts take priority over decorative detail.

Source boundaries: settings/recipes, input, world generation, survival simulation,
crafting, enemy behavior, audio, illustration primitives, world rendering, HUD,
save management, and application lifecycle. Official vendor is copied byte for byte.

Polished revision: local light now cuts openings in the night
overlay, preserving saturated surfaces instead of washing them out. Keeper and
creature silhouettes are stronger; threat labels and health bars render above the
lighting. Hounds mark a directional charge for 0.8 seconds before committing to it.
Hits briefly slow time and flash the struck creature; gathered inventory slots pulse.

Lanterns last 120 seconds and consume one glow salt to restore 60 seconds. Moths drain
15 seconds of light per attack and jam the beacon while within 160 units. Clearing
them resumes its 30-second night signal. Night travel consumes more food, and spear
attacks slow stamina recovery, giving preparation and deliberate dodges more value.
Existing version-1 saves migrate lanterns once; new saves preserve exhausted fuel.
Old charging enemies receive a valid attack direction on load. Nearby lamps remain
refuellable after the beacon is completed. World labels move aside when they would
cover the keeper, preserving the silhouette during crowded camp combat.

Tidewatch revision: water advances up the southern coast from dusk, peaks in the
middle of night and recedes by dawn. Flooded movement is 30% slower. Exposed hearths
lose 20 seconds of fuel on inundation and cannot burn or be refuelled until dry;
salt lanterns keep working. A living breakwater shelters a 250 × 200 area north of
it, sharing the exact geometry between simulation, placement preview and rendering.
The beacon's raised stone ground is always dry. Waves wear flooded walls down,
so their remaining health matters; destroyed walls stop protecting their camp.

A Brineback approaches from the southeast once each night. Its 150-unit crushing
circle has a 1.4-second committed warning, deals 18 damage and harms nearby
structures. Its shell blocks most spear damage while closed; the impact exposes it
for a 2.3-second counterattack window. Dodge invulnerability applies normally.
The creature is optional to defeat: the goal remains protecting the beacon until
dawn. Defeating it supplies six glow salt for wards and repairs.

The HUD uses a bottom tool belt and on-demand B workbench. World clicks use the
actual panel bounds, not a second hard-coded layout. The camera anticipates nearby
tidal danger without hiding the beacon. Etched ground, pine needles, rising water,
foam and a warm/cool light palette carry the coastal identity. The game defaults to
this interface during ordinary play; screenshots do not use a hidden presentation
mode or fabricated simulation state.

Acceptance: playable gather → craft → defend → beacon rescue; meaningful resource
tradeoffs; Chrome keyboard and mouse test; real day/dusk/night screenshots; no runtime
requests; deterministic Node 22 output and byte-identical official dossier. Platform
acceptance is checked separately after each upload.

Last Watch art revision: the keeper now has a fitted split oilskin coat, cloth hood,
boots, a canvas pack, ivory scarf, copper lamp and an articulated spear arm. Shore
crabs have jointed limbs and a curved copper carapace; brine hounds have a low
ribcage, digitigrade legs, gill fins and a kelp tail. Wick moths have veined,
translucent wings and a segmented abdomen. The Brineback has layered scutes,
barnacles, kelp growth and asymmetric pincers; its shell physically opens during
the existing recovery window. These are original code-authored Canvas curves and
gradients, not generated images or downloaded models. No image-generation service
was used. The five actors share the same feet-origin coordinate convention, ink
palette and warm upper-left highlights. Animation articulates limbs, cloth, wings
and pincers independently; aiming and hit geometry remain in simulation space.
A bounded Path2D cache avoids unbounded growth from aim-dependent curves.

The F prompt and action now select the same closest camp target. Fully fuelled,
healthy lights do not waste resources. Invalid placement explains the rejected
location without spending materials. Continue validates saved world structure.
Labels prefer free space away from the keeper and each other; foreground trees
fade when they cover the keeper or an imminent attacker.
