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
for (const name of ['world', 'crafting', 'tide', 'brineback', 'enemies', 'survival', 'save']) {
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
scenario('High tide drowns an exposed hearth while a breakwater protects a working camp', () => {
  const w=E.createWorld(); w.time=180; w.phase='NIGHT'; w.bossDay=w.day;
  const fire={type:'fire',x:1135,y:1195,hp:90,maxHp:90,fuel:80};
  const lamp={type:'lantern',x:1450,y:1300,hp:60,maxHp:60,fuel:80};w.structures=[fire,lamp];const app=appFor(w);
  E.updateTide(app,.1);assert.equal(fire.soaked,true);assert.equal(E.isLit(fire),false);assert.equal(fire.fuel,60);assert.equal(E.isLit(lamp),true);
  w.structures.push({type:'wall',x:1200,y:1300,hp:150,maxHp:150});E.updateTide(app,.1);
  assert.equal(fire.soaked,false);assert.equal(E.isLit(fire),true);assert.equal(E.inTide(w,1135,1195),false);
  w.structures[2].hp=0;E.updateTide(app,.1);assert.equal(E.isLit(fire),false);
  w.time=230;E.updateTide(app,.1);assert.equal(E.isLit(fire),true);assert.equal(E.inTide(w,1450,1300),false);
});
scenario('High ground stays dry and flooded movement is measurably slower', () => {
  const travel = time => {const w=E.createWorld();w.time=time;w.phase=E.phaseAt(time);w.bossDay=w.day;w.enemies=[];w.spawnTimer=999;w.player.x=1450;w.player.y=1400;const app=appFor(w);app.input.has=(...keys)=>keys.includes('d');step(app,.5,E.updateSurvival);return w.player.x-1450;};
  const wet=travel(180),dry=travel(30);assert(wet<dry*.75&&wet>dry*.65);
  const w=E.createWorld();w.time=180;assert.equal(E.inTide(w,1290,1100),false);
});
scenario('Brineback commits its crushing circle, allowing a retreat before impact', () => {
  const w=E.createWorld();w.spawnTimer=999;w.player.x=1430;w.player.y=1400;
  const boss={...enemy('brineback',1300,1400),hp:224,maxHp:224};w.enemies=[boss];const app=appFor(w);
  step(app,.03);assert(boss.windup>1.3);assert.equal(w.player.hp,100);
  w.player.x=1500;step(app,1.5);assert.equal(w.player.hp,100);assert(boss.cooldown>4);
  boss.cooldown=0;w.player.x=boss.x+130;step(app,1.6);assert.equal(w.player.hp,82);
});
scenario('Brineback armour rewards a successful dodge with an open-shell punish window', () => {
  const w=E.createWorld();w.player.x=1430;w.player.y=1400;w.spawnTimer=999;
  const boss={...enemy('brineback',1300,1400),hp:224,maxHp:224};w.enemies=[boss];const app=appFor(w);
  E.damageEnemy(app,boss,32,0);assert.equal(boss.hp,212);
  step(app,.15);assert(boss.windup>0);w.player.x=1505;step(app,1.5);assert(boss.recovery>2);
  E.damageEnemy(app,boss,32,0);assert.equal(boss.hp,180);assert.equal(w.player.hp,100);
});
scenario('Only one Brineback rises per night and its salt reward is paid once', () => {
  const w=E.createWorld();w.time=165;w.phase='NIGHT';w.enemies=[];const app=appFor(w);
  for(let k=0;k<5;k++)E.updateTide(app,.1);assert.equal(w.enemies.filter(e=>e.type==='brineback').length,1);
  const boss=w.enemies[0];w.player.x=boss.x-100;w.player.y=boss.y;w.player.angle=0;boss.hp=5;
  const salt=w.inventory.salt;E.attack(app);assert.equal(w.inventory.salt,salt+6);w.player.attack=0;E.attack(app);assert.equal(w.inventory.salt,salt+6);
});
scenario('The nearer lantern can be fuelled beside an unfinished beacon', () => {
  const w=E.createWorld();w.player.x=1290;w.player.y=1190;w.inventory.salt=1;
  const lamp={type:'lantern',x:1340,y:1190,hp:60,maxHp:60,fuel:0};w.structures=[lamp];
  E.interactCamp(appFor(w));assert.equal(lamp.fuel,60);assert.equal(w.inventory.salt,0);assert.equal(w.beaconLevel,0);
});
scenario('Tending a full healthy lamp does not waste salt', () => {
  const w=E.createWorld();w.beaconLevel=3;w.player.x=1500;w.player.y=1200;w.inventory.salt=1;
  const lamp={type:'lantern',x:1540,y:1200,hp:60,maxHp:60,fuel:180};w.structures=[lamp];
  E.interactCamp(appFor(w));assert.equal(lamp.fuel,180);assert.equal(w.inventory.salt,1);
});
scenario('Invalid placement explains the problem and spends no materials', () => {
  const w=E.createWorld();w.inventory.wood=10;w.inventory.stone=10;const app=appFor(w);
  E.chooseRecipe(app,0);const before=JSON.stringify(w.inventory);assert.equal(E.placeStructure(app,w.player.x+500,w.player.y),false);
  assert.equal(JSON.stringify(w.inventory),before);assert.match(w.messages[0].text,/closer|reach/i);
  assert.equal(E.placeStructure(app,w.player.x,w.player.y),false);assert.match(w.messages[0].text,/step|standing/i);
});
scenario('An incomplete or corrupted saved watch never becomes a broken Continue option', () => {
  const valid=E.createWorld();E.saveWorld(valid);assert(E.loadWorld());
  for(const change of [w=>w.inventory=null,w=>w.player.x=null,w=>w.resources[0].remaining='broken',w=>w.time='bad',w=>w.enemies=null,w=>w.resources[0].type='meal',w=>w.player.angle=null]){
    const w=E.createWorld();change(w);storage.set(E.C.saveKey,JSON.stringify({version:2,world:w}));assert(E.loadWorld()===null);
  }
  storage.set(E.C.saveKey,'{broken');assert(E.loadWorld()===null);
});
console.log(JSON.stringify({ passed: results.length, scenarios: results }, null, 2));
