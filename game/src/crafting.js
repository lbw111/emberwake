'use strict';
EW.canAfford = (w,cost) => Object.entries(cost).every(([id,n])=>w.inventory[id]>=n);
EW.pay = function(w,cost) { for(const [id,n] of Object.entries(cost)) w.inventory[id]-=n; };
EW.costLabel = cost => Object.entries(cost).map(([id,n])=>`${n} ${id}`).join(' · ');
EW.nearFire = w => w.structures.find(s=>s.type==='fire' && EW.isLit(s) && EW.dist(w.player,s)<160);
EW.isLit = s => s.hp>0 && !s.soaked && (s.type==='fire'||s.type==='lantern') && s.fuel>0;
EW.wardRadius = s => s.type==='fire'?155:115;
EW.canPlace = function(w,type,x,y) {
  if(EW.dist(w.player,{x,y})>190 || !EW.onLand(x,y,60) || EW.dist({x,y},EW.C.beacon)<85 || EW.dist(w.player,{x,y})<36) return false;
  return !w.structures.some(s=>s.hp>0 && EW.dist(s,{x,y})<(type==='wall'?65:52));
};
EW.chooseRecipe = function(app,index) {
  const w=app.world,r=EW.recipes[index];
  if(!EW.canAfford(w,r.cost)) { EW.tell(w,'Need '+EW.costLabel(r.cost)); return; }
  if(r.id==='meal') {
    if(!EW.nearFire(w)) {EW.tell(w,'Cook within the amber circle of a burning hearth.');return;}
    EW.pay(w,r.cost);w.inventory.meal++;app.audio.play('build');EW.tell(w,'Sea-fruit stew cooked. Press Q to eat.');return;
  }
  if(r.id==='spear') {
    if(w.spear>1) {EW.tell(w,'Your spear is already tempered.');return;}
    EW.pay(w,r.cost);w.spear=2;app.audio.play('build');EW.tell(w,'Spear tempered: 32 damage.');return;
  }
  app.buildRecipe=r;
};
EW.placeStructure = function(app,x,y) {
  const w=app.world,r=app.buildRecipe;
  if(!r || !EW.canPlace(w,r.id,x,y) || !EW.canAfford(w,r.cost)) return false;
  EW.pay(w,r.cost);w.structures.push({type:r.id,x,y,hp:r.hp,maxHp:r.hp,fuel:r.id==='fire'?85:r.id==='lantern'?120:0,armed:true,hitFlash:0});
  w.built++;if(r.id==='fire')w.objectives.fire=true;
  EW.burst(w,x,y,'#ffd397',20);app.audio.play('build');EW.floatText(w,x,y-30,r.name+' BUILT');app.buildRecipe=null;return true;
};
EW.eat = function(app) {
  const w=app.world,p=w.player;
  if(w.inventory.meal>0) {w.inventory.meal--;p.hunger=EW.clamp(p.hunger+42,0,100);p.hp=EW.clamp(p.hp+16,0,100);EW.floatText(w,p.x,p.y-45,'+42 food  +16 health');}
  else if(w.inventory.fruit>0) {w.inventory.fruit--;p.hunger=EW.clamp(p.hunger+18,0,100);EW.floatText(w,p.x,p.y-45,'+18 food');}
  else {EW.tell(w,'Find orange sea fruit. Cook two at a hearth for a healing meal.');return;}
  app.audio.play('eat');
};
EW.interactCamp = function(app) {
  const w=app.world;
  if(EW.dist(w.player,EW.C.beacon)<125&&w.beaconLevel<3) {
    const cost=EW.beaconCosts[w.beaconLevel];
    if(!EW.canAfford(w,cost)){EW.tell(w,'Beacon repair: '+EW.costLabel(cost));return;}
    EW.pay(w,cost);w.beaconLevel++;app.audio.play('beacon');EW.burst(w,1290,1030,'#ffe2a1',45);
    EW.tell(w,w.beaconLevel===3?'THE LAST LIGHT IS LIT. Survive one night to call the ship.':`Beacon restored ${w.beaconLevel}/3. The coast remembers its light.`);return;
  }
  const light=w.structures.filter(s=>(s.type==='fire'||s.type==='lantern')&&s.hp>0&&EW.dist(w.player,s)<90).sort((a,b)=>EW.dist(w.player,a)-EW.dist(w.player,b))[0];
  if(light) {
    if(light.soaked){EW.tell(w,'Flooded hearth: build a breakwater to its south, or wait for low tide.');return;}
    const item=light.type==='fire'?'wood':'salt',seconds=light.type==='fire'?35:60;
    if(w.inventory[item]<1){EW.tell(w,`Need 1 ${item}: +${seconds}s of light.`);return;}
    w.inventory[item]--;light.fuel=Math.min(180,light.fuel+seconds);light.hp=Math.min(light.maxHp,light.hp+20);app.audio.play('build');EW.floatText(w,light.x,light.y-40,`+${seconds}s ${light.type==='fire'?'FIRE':'WARD'}`);return;
  }
  EW.tell(w,EW.dist(w.player,EW.C.beacon)<125?'The signal is lit. Keep it safe until dawn.':'F: repair the beacon or feed a nearby hearth or salt lantern.');
};
