'use strict';
window.EW = {};
EW.C = { width: 1280, height: 800, worldW: 2600, worldH: 2200, cycle: 240,
  beacon: { x: 1290, y: 1090 }, seed: 271128, speed: 174, saveKey: 'emberwake-save-v1' };
EW.clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
EW.dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
EW.random = function(seed) { return function() { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t ^= t + Math.imul(t ^ t >>> 7, 61 | t); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
EW.items = [
  { id: 'wood', name: 'DRIFTWOOD', color: '#d8ab78' },
  { id: 'stone', name: 'SHALE', color: '#b2cfca' },
  { id: 'reed', name: 'REEDS', color: '#b0c77e' },
  { id: 'fruit', name: 'SEA FRUIT', color: '#ed956d' },
  { id: 'salt', name: 'GLOW SALT', color: '#8de2d1' },
  { id: 'meal', name: 'HOT MEAL', color: '#ffc87e' }
];
EW.recipes = [
  { id: 'fire', name: 'HEARTH', desc: 'Warmth • cook • repel hounds', cost: { wood: 4, stone: 2 }, key: '1', hp: 90 },
  { id: 'wall', name: 'BREAKWATER', desc: 'Keeps ground north of it dry', cost: { wood: 3, stone: 1 }, key: '2', hp: 150 },
  { id: 'trap', name: 'REED SNARE', desc: 'Pins and wounds a small creature', cost: { reed: 3, stone: 1 }, key: '3', hp: 40 },
  { id: 'lantern', name: 'SALT LANTERN', desc: '120s ward • feed with glow salt', cost: { wood: 2, reed: 2, salt: 1 }, key: '4', hp: 60 },
  { id: 'meal', name: 'COOK SEA FRUIT', desc: '+42 hunger • +16 health', cost: { fruit: 2, wood: 1 }, key: '5' },
  { id: 'spear', name: 'TEMPER SPEAR', desc: 'Permanently doubles damage', cost: { wood: 3, stone: 4, salt: 2 }, key: '6' }
];
EW.beaconCosts = [{ wood: 6, stone: 5 }, { reed: 5, salt: 3 }, { wood: 8, stone: 4, salt: 4 }];
EW.phaseAt = function(time) { const p = time % 240; return p < 100 ? 'DAY' : p < 125 ? 'DUSK' : p < 215 ? 'NIGHT' : 'DAWN'; };
EW.nightAmount = function(time) { const p = time % 240; return p < 100 ? 0 : p < 125 ? (p - 100) / 25 : p < 215 ? 1 : (240 - p) / 25; };
