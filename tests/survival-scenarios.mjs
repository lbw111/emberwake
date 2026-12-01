import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// Isolated rule scenarios. Screenshot playthroughs use real keyboard/mouse input.
const storage = new Map();
const context = vm.createContext({ Math, console, window: {}, document: { getElementById: () => null },
  localStorage: { setItem: (k, v) => storage.set(k, v), getItem: k => storage.get(k) } });
context.window = context;
vm.runInContext(readFileSync(new URL('../game/src/config.js', import.meta.url), 'utf8'), context);
context.EW = context.window.EW;
for (const name of ['world', 'crafting', 'enemies', 'survival', 'save']) {
  vm.runInContext(readFileSync(new URL(`../game/src/${name}.js`, import.meta.url), 'utf8'), context);
}
const E = context.EW;
const appFor = world => ({ world, shake: 0, audio: { play() {}, tone() {}, update() {} },
  input: { has: () => false, take: () => false, mouse: {} }, worldPointer: () => ({ x: 1500, y: 1300 }), pointerOnUI: () => false });
const enemy = (type, x, y) => ({ type, x, y, hp: 52, maxHp: 52, cooldown: 0, windup: 0, stun: 0, angle: 0, seed: 1 });
const step = (app, seconds, update = E.updateEnemies) => { for (let t = 0; t < seconds; t += .01) update(app, .01); };
const results = [];
function scenario(name, test) { test(); results.push(name); }

scenario('A visible charge gives time to sidestep, and keeps its original direction', () => {
  const w = E.createWorld(); w.player.x = 1100; w.player.y = 1300;
  const h = enemy('hound', 1000, 1300); w.enemies = [h]; const app = appFor(w);
  step(app, .03); assert(h.windup > .7); assert.equal(w.player.hp, 100);
  w.player.y += 100; step(app, 1); assert.equal(w.player.hp, 100); assert(Math.abs(h.y - 1300) < 15);
});
scenario('Standing in the telegraphed charge causes one hit', () => {
  const w = E.createWorld(); w.player.x = 1100; w.player.y = 1300; w.enemies = [enemy('hound', 1000, 1300)];
  step(appFor(w), 1.05); assert.equal(w.player.hp, 86);
});
scenario('A moth drains a light; an extinguished light loses its ward until refuelled', () => {
  const w = E.createWorld(); const lamp = { type: 'lantern', x: 1100, y: 1300, hp: 60, maxHp: 60, fuel: 12 };
  w.structures = [lamp]; w.enemies = [enemy('moth', 1130, 1300)]; const app = appFor(w);
  step(app, .8); assert.equal(lamp.fuel, 0); assert.equal(lamp.hp, 51); assert.equal(E.isLit(lamp), false);
  w.player.x = 1080; w.player.y = 1310; w.inventory.salt = 1; E.interactCamp(app);
  assert.equal(lamp.fuel, 60); assert.equal(w.inventory.salt, 0); assert.equal(E.isLit(lamp), true);
});
scenario('A moth jams the beacon; clearing it resumes signal and permits rescue', () => {
  const w = E.createWorld(); w.time = 160; w.phase = 'NIGHT'; w.beaconLevel = 3; w.beaconHold = 28;
  w.enemies = [enemy('moth', 1335, 1090)]; w.spawnTimer = 999; const app = appFor(w);
  step(app, 1, E.updateSurvival); assert.equal(w.beaconHold, 28); assert.equal(w.signalJammed, true);
  w.enemies = []; step(app, 3, E.updateSurvival); assert.equal(w.beaconHold, 30);
  w.time = 214.99; step(app, .03, E.updateSurvival); assert.equal(w.ended, 'won');
});
scenario('Fire repels a hound, and an expended snare cannot trigger twice', () => {
  const w = E.createWorld(); w.player.x = 1120; w.player.y = 1300;
  const h = enemy('hound', 1000, 1300); h.cooldown = 10; w.enemies = [h];
  w.structures = [{ type: 'fire', x: 1080, y: 1300, hp: 90, fuel: 30 }];
  step(appFor(w), .2); assert(h.x < 1000);
  w.structures = [{ type: 'trap', x: h.x, y: h.y, hp: 40, armed: true }];
  step(appFor(w), .1); assert.equal(h.hp, 24); assert.equal(w.structures[0].armed, false);
  step(appFor(w), .5); assert.equal(h.hp, 24);
});
scenario('Old saves receive charged lanterns; spent new lanterns stay spent after reload', () => {
  const w = E.createWorld(); w.structures = [{ type: 'lantern', x: 1100, y: 1300, hp: 60, maxHp: 60, fuel: 0 }];
  storage.set(E.C.saveKey, JSON.stringify({ version: 1, world: w })); assert.equal(E.loadWorld().structures[0].fuel, 120);
  E.saveWorld(w); assert.equal(E.loadWorld().structures[0].fuel, 0);
});
scenario('A hound charging in an old save resumes with a finite direction', () => {
  const w = E.createWorld(); w.player.x = 1100; w.player.y = 1300;
  const h = enemy('hound', 1000, 1300); h.windup = .2; w.enemies = [h];
  storage.set(E.C.saveKey, JSON.stringify({ version: 1, world: w }));
  const restored = E.loadWorld(); step(appFor(restored), .6);
  assert(Number.isFinite(restored.enemies[0].x)); assert(Number.isFinite(restored.enemies[0].y));
  assert(restored.enemies[0].x > 1000);
});
scenario('A completed beacon does not prevent refuelling an adjacent lantern', () => {
  const w = E.createWorld(); w.beaconLevel = 3; w.player.x = 1290; w.player.y = 1190; w.inventory.salt = 1;
  const lamp = { type: 'lantern', x: 1340, y: 1190, hp: 60, maxHp: 60, fuel: 0 }; w.structures = [lamp];
  E.interactCamp(appFor(w)); assert.equal(lamp.fuel, 60); assert.equal(w.inventory.salt, 0);
});
scenario('Night travel spends food, starvation hurts, and food restores hunger', () => {
  const w = E.createWorld(); w.enemies = []; w.spawnTimer = 999; w.time = 140; w.phase = 'NIGHT';
  const app = appFor(w); app.input.has = (...keys) => keys.includes('d');
  const before = w.player.hunger; step(app, 10, E.updateSurvival); assert(before - w.player.hunger > 3);
  w.player.hunger = 0; step(app, 1, E.updateSurvival); assert(w.player.hp < 99);
  w.inventory.meal = 1; E.eat(app); assert.equal(w.player.hunger, 42); assert.equal(w.inventory.meal, 0);
});
console.log(JSON.stringify({ passed: results.length, scenarios: results }, null, 2));
