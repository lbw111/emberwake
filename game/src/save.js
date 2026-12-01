'use strict';
EW.saveWorld = function(w){try{const copy={...w,particles:[],texts:[],messages:[],decor:undefined};localStorage.setItem(EW.C.saveKey,JSON.stringify({version:2,world:copy}));}catch(_){/* Private or file browsing can deny storage; play remains available. */}};
EW.validSavedWorld = function(w){
  const finite=Number.isFinite,point=o=>o&&finite(o.x)&&finite(o.y);
  if(!point(w.player)||!['hp','hunger','stamina','angle','step','attack','dodge','invulnerable'].every(k=>finite(w.player[k])))return false;
  if(!finite(w.time)||w.time<0||!finite(w.beaconLevel)||w.beaconLevel<0||w.beaconLevel>3)return false;
  if(!w.inventory||!EW.items.every(i=>finite(w.inventory[i.id])&&w.inventory[i.id]>=0))return false;
  if(!Array.isArray(w.resources)||!w.resources.every(r=>point(r)&&['wood','stone','reed','fruit','salt'].includes(r.type)&&finite(r.remaining)&&finite(r.max)&&finite(r.seed)))return false;
  if(!Array.isArray(w.structures)||!w.structures.every(s=>point(s)&&['fire','wall','trap','lantern'].includes(s.type)&&finite(s.hp)&&finite(s.maxHp)))return false;
  return Array.isArray(w.enemies)&&w.enemies.every(e=>point(e)&&['crab','hound','moth','brineback'].includes(e.type)&&finite(e.hp)&&finite(e.maxHp)&&finite(e.seed));
};
EW.loadWorld = function(){
  try{
    const value=JSON.parse(localStorage.getItem(EW.C.saveKey));
    if(![1,2].includes(value?.version)||!value.world||value.world.ended)return null;
    const w=value.world;
    if(!EW.validSavedWorld(w))return null;
    for(const s of w.structures)if(s.type==='lantern'&&(value.version===1||!Number.isFinite(s.fuel)))s.fuel=120;
    for(const e of w.enemies||[])if(!Number.isFinite(e.strikeAngle))e.strikeAngle=Number.isFinite(e.angle)?e.angle:0;
    return {...EW.createWorld(),...w,decor:EW.createWorld().decor,particles:[],texts:[],messages:[],pickupFlash:{}};
  }catch(_){return null;}
};
