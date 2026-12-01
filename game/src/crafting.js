'use strict';
EW.canAfford = (w,cost) => Object.entries(cost).every(([id,n])=>w.inventory[id]>=n);
EW.pay = function(w,cost) { for(const [id,n] of Object.entries(cost)) w.inventory[id]-=n; };
EW.costLabel = cost => Object.entries(cost).map(([id,n])=>`${n} ${id}`).join(' · ');
EW.nearFire = w => w.structures.find(s=>s.type==='fire' && EW.isLit(s) && EW.dist(w.player,s)<160);
EW.isLit = s => s.hp>0 && !s.soaked && (s.type==='fire'||s.type==='lantern') && s.fuel>0;
EW.wardRadius = s => s.type==='fire'?155:115;
EW.placementProblem = function(w,type,x,y) {
  const point={x,y};
  if(!Number.isFinite(x)||!Number.isFinite(y)||!EW.onLand(x,y,60))return 'Choose solid ground inside the shore.';
  if(EW.dist(w.player,point)>190)return 'Move closer: build within your lantern’s reach.';
  if(EW.dist(w.player,point)<36)return 'Step aside before placing a structure.';
  if(EW.dist(point,EW.C.beacon)<85)return 'Leave room around the beacon foundation.';
  if(w.structures.some(s=>s.hp>0&&EW.dist(s,point)<(type==='wall'?65:52)))return 'Leave more space between structures.';
  return null;
};
EW.canPlace = (w,type,x,y) => EW.placementProblem(w,type,x,y)===null;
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
  if(!r)return false;
  const problem=EW.placementProblem(w,r.id,x,y);
  if(problem){EW.tell(w,problem);return false;}
  if(!EW.canAfford(w,r.cost)){EW.tell(w,'Need '+EW.costLabel(r.cost));return false;}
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
// The action and its on-world hint share a target, including unfinished beacons.
EW.campTarget = function(w) {
  const candidates=w.structures.filter(s=>(s.type==='fire'||s.type==='lantern')&&s.hp>0&&EW.dist(w.player,s)<90);
  if(w.beaconLevel<3&&EW.dist(w.player,EW.C.beacon)<125)candidates.push(EW.C.beacon);
  return candidates.sort((a,b)=>EW.dist(w.player,a)-EW.dist(w.player,b))[0]||null;
};
EW.campHint = function(w,target) {
  if(target===EW.C.beacon)return 'F  REPAIR BEACON';
  if(target.soaked)return 'FLOODED • NEEDS DRY SHELTER';
  if(target.fuel>=175&&target.hp>=target.maxHp)return 'FULLY FUELLED';
  return target.type==='fire'?'F  +35s / 1 WOOD':'F  +60s / 1 SALT';
};
EW.interactCamp = function(app) {
  const w=app.world,target=EW.campTarget(w);
  if(target===EW.C.beacon) {
    const cost=EW.beaconCosts[w.beaconLevel];
    if(!EW.canAfford(w,cost)){EW.tell(w,'Beacon repair: '+EW.costLabel(cost));return;}
    EW.pay(w,cost);w.beaconLevel++;app.audio.play('beacon');EW.burst(w,1290,1030,'#ffe2a1',45);
    EW.tell(w,w.beaconLevel===3?'THE LAST LIGHT IS LIT. Survive one night to call the ship.':`Beacon restored ${w.beaconLevel}/3. The coast remembers its light.`);return;
  }
  if(target) {
    if(target.soaked){EW.tell(w,'Flooded hearth: build a breakwater to its south, or wait for low tide.');return;}
    if(target.fuel>=175&&target.hp>=target.maxHp){EW.tell(w,'Already fuelled and repaired. Save your supplies.');return;}
    const item=target.type==='fire'?'wood':'salt',seconds=target.type==='fire'?35:60;
    if(w.inventory[item]<1){EW.tell(w,`Need 1 ${item}: +${seconds}s of light.`);return;}
    w.inventory[item]--;target.fuel=Math.min(180,target.fuel+seconds);target.hp=Math.min(target.maxHp,target.hp+20);app.audio.play('build');EW.floatText(w,target.x,target.y-40,`+${seconds}s ${target.type==='fire'?'FIRE':'WARD'}`);return;
  }
  EW.tell(w,EW.dist(w.player,EW.C.beacon)<125?'The signal is lit. Keep it safe until dawn.':'F: repair the beacon or feed a nearby hearth or salt lantern.');
};
