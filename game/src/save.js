'use strict';
EW.saveWorld = function(w){try{const copy={...w,particles:[],texts:[],messages:[],decor:undefined};localStorage.setItem(EW.C.saveKey,JSON.stringify({version:2,world:copy}));}catch(_){/* Private or file browsing can deny storage; play remains available. */}};
EW.loadWorld = function(){
  try{
    const value=JSON.parse(localStorage.getItem(EW.C.saveKey));
    if(![1,2].includes(value?.version)||!value.world||value.world.ended)return null;
    const w=value.world;
    if(!Number.isFinite(w.player?.hp)||!Array.isArray(w.resources)||!Array.isArray(w.structures))return null;
    for(const s of w.structures)if(s.type==='lantern'&&(value.version===1||!Number.isFinite(s.fuel)))s.fuel=120;
    for(const e of w.enemies||[])if(!Number.isFinite(e.strikeAngle))e.strikeAngle=Number.isFinite(e.angle)?e.angle:0;
    return {...EW.createWorld(),...w,decor:EW.createWorld().decor,particles:[],texts:[],messages:[],pickupFlash:{}};
  }catch(_){return null;}
};
