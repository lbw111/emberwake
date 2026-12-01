'use strict';
EW.onLand = function(x, y, margin = 0) {
  const dx = (x - 1300) / (1080 - margin), dy = (y - 1150) / (880 - margin);
  const a = Math.atan2(dy, dx), rim = 1 + .055 * Math.sin(a * 7) + .035 * Math.cos(a * 11);
  return dx * dx + dy * dy < rim * rim;
};
EW.createWorld = function() {
  const rand = EW.random(EW.C.seed), resources = [], decor = [];
  const resource = (type,x,y) => resources.push({ id: resources.length, type, x, y, remaining: type === 'wood' ? 5 : type === 'stone' ? 4 : 3, max: type === 'wood' ? 5 : type === 'stone' ? 4 : 3, shake: 0, seed: rand()*100 });
  [['wood',1080,1135],['wood',970,1295],['stone',1220,1260],['stone',1450,1190],['reed',1120,1370],['reed',1400,1310],['fruit',1015,1190],['fruit',1510,1060],['salt',1560,860]].forEach(a=>resource(...a));
  for (let i=0;i<145;i++) {
    const x=360+rand()*1880,y=390+rand()*1470;
    if (!EW.onLand(x,y,70) || Math.hypot(x-1290,y-1120)<180 || resources.some(r=>Math.hypot(r.x-x,r.y-y)<86)) continue;
    const p=rand(); resource(p<.35?'wood':p<.56?'stone':p<.77?'reed':p<.94?'fruit':'salt',x,y);
  }
  for(let i=0;i<1400;i++) { const x=200+rand()*2200,y=200+rand()*1900; decor.push({x,y,s:rand(),a:rand()*Math.PI*2,type:rand()}); }
  return { resources, decor, structures:[], enemies:[{type:'crab',x:1530,y:1280,hp:36,maxHp:36,cooldown:2,windup:0,stun:0,angle:0,seed:3}], particles:[], texts:[],
    player:{x:1150,y:1195,hp:100,hunger:84,stamina:100,angle:0,invulnerable:0,attack:0,dodge:0,step:0},
    inventory:{wood:2,stone:1,reed:0,fruit:1,salt:0,meal:0}, time:20, alive:0, day:1, phase:'DAY',
    beaconLevel:0, beaconHold:0, signalJammed:false, spear:1, gathered:0, built:0, kills:0, spawnTimer:22, gatherCooldown:0, pickupFlash:{},
    messages:[{text:'The tide took everything. Keep the last light alive.',life:7}], objectives:{gather:false,fire:false}, ended:null };
};
EW.tell = function(w,text) { w.messages.unshift({text,life:5}); w.messages=w.messages.slice(0,3); const a=document.getElementById('announcer'); if(a) a.textContent=text; };
EW.burst = function(w,x,y,color,count=9) { for(let i=0;i<count;i++) { const a=Math.random()*Math.PI*2,v=20+Math.random()*75; w.particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-25,life:.4+Math.random()*.45,max:.85,color,size:2+Math.random()*3}); } };
EW.floatText = function(w,x,y,text,color='#ffe0a4') { w.texts.push({x,y,text,color,life:1.5}); };
EW.nearestResource = function(w) { let best=null,range=75; for(const r of w.resources) { const d=EW.dist(w.player,r); if(r.remaining>0 && d<range) {best=r;range=d;} } return best; };
EW.moveBody = function(w,body,dx,dy,radius=13,enemy=false) {
  for(const axis of ['x','y']) {
    const amount=axis==='x'?dx:dy, next={x:body.x,y:body.y};next[axis]+=amount;
    if(!EW.onLand(next.x,next.y,25)) continue;
    if(EW.dist(next,EW.C.beacon)<48) continue;
    let blocked=false;
    for(const s of w.structures) if(s.hp>0 && s.type==='wall' && Math.abs(next.x-s.x)<45+radius && Math.abs(next.y-s.y)<15+radius) {blocked=true;break;}
    if(!blocked) body[axis]=next[axis];
  }
};
