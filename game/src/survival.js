'use strict';
EW.gather = function(app) {
  const w=app.world;if(w.gatherCooldown>0)return;
  const r=EW.nearestResource(w);if(!r)return;
  w.gatherCooldown=.38;r.remaining--;r.shake=.24;w.inventory[r.type]=Math.min(99,w.inventory[r.type]+1);w.gathered++;w.objectives.gather=true;
  w.pickupFlash[r.type]=.65;
  EW.burst(w,r.x,r.y-18,EW.items.find(i=>i.id===r.type).color,7);EW.floatText(w,r.x,r.y-45,'+1 '+r.type.toUpperCase());app.audio.play('gather');
};
EW.updateSurvival = function(app,dt) {
  const w=app.world,p=w.player,i=app.input;
  w.time+=dt;w.alive+=dt;const phase=EW.phaseAt(w.time);
  if(w.phase!==phase){w.phase=phase;EW.tell(w,phase==='DUSK'?'DUSK • Feed the hearth. Something is moving in the fog.':phase==='NIGHT'?'NIGHT • Hounds fear fire. Moths feed on it.':phase==='DAWN'?'DAWN • The fog is breaking. You made it.':'DAY • Gather, repair, prepare.');if(phase==='DAY'){w.day++;for(const r of w.resources)if(r.type==='fruit'||r.type==='reed')r.remaining=r.max;}if(phase==='NIGHT'){EW.spawnEnemy(w,'hound');EW.spawnEnemy(w,'moth');}}
  EW.updateTide(app,dt);
  const moving=i.has('w','a','s','d','arrowup','arrowleft','arrowdown','arrowright');
  p.hunger=EW.clamp(p.hunger-dt*(.19+(moving?.055:0)+(phase==='NIGHT'?.07:0)),0,100);
  if(p.hunger<=0)p.hp=Math.max(0,p.hp-dt*1.7);
  if(p.hunger>60&&EW.nearFire(w))p.hp=Math.min(100,p.hp+dt*.5);
  p.stamina=Math.min(100,p.stamina+dt*(p.attack>0?7:22));p.invulnerable=Math.max(0,p.invulnerable-dt);p.attack=Math.max(0,p.attack-dt);p.dodge=Math.max(0,p.dodge-dt);w.gatherCooldown=Math.max(0,w.gatherCooldown-dt);
  let dx=(i.has('d','arrowright')?1:0)-(i.has('a','arrowleft')?1:0),dy=(i.has('s','arrowdown')?1:0)-(i.has('w','arrowup')?1:0),length=Math.hypot(dx,dy);
  if(length){dx/=length;dy/=length;}
  if(i.take(' ')&&p.stamina>=28&&length&&p.dodge===0){p.dodge=.24;p.stamina-=28;p.dodgeX=dx;p.dodgeY=dy;app.audio.play('dodge');EW.burst(w,p.x,p.y,'#b9d0bc',5);}
  if(p.dodge>0){dx=p.dodgeX;dy=p.dodgeY;length=1;}
  const speed=EW.C.speed*(p.dodge>0?2.8:1)*(p.hunger<15?.78:1)*(p.wading?.7:1);
  EW.moveBody(w,p,dx*speed*dt,dy*speed*dt);if(length)p.step+=dt*speed*.075;
  const pointer=app.worldPointer();p.angle=Math.atan2(pointer.y-p.y,pointer.x-p.x);
  if(i.has('e'))EW.gather(app);
  if(i.take('q'))EW.eat(app);if(i.take('f'))EW.interactCamp(app);
  for(let k=0;k<6;k++)if(i.take(String(k+1)))EW.chooseRecipe(app,k);
  if(i.mouse.right)app.buildRecipe=null;
  if((i.mouse.down||i.mouse.clicked)&&!app.pointerOnUI()){if(app.buildRecipe){if(i.mouse.clicked)EW.placeStructure(app,pointer.x,pointer.y);}else EW.attack(app);}
  for(const s of w.structures){if(EW.isLit(s))s.fuel=Math.max(0,s.fuel-dt);s.hitFlash=Math.max(0,(s.hitFlash||0)-dt);}
  for(const r of w.resources)r.shake=Math.max(0,r.shake-dt);
  EW.updateEnemies(app,dt);
  w.signalJammed=w.beaconLevel===3&&w.enemies.some(e=>e.type==='moth'&&e.hp>0&&EW.dist(e,EW.C.beacon)<160);
  if(w.beaconLevel===3&&w.phase==='NIGHT'&&!w.signalJammed)w.beaconHold=Math.min(30,w.beaconHold+dt);
  if(w.beaconLevel===3&&w.beaconHold>=30&&w.phase==='DAWN'){w.ended='won';app.audio.play('beacon');EW.saveWorld(w);}
  if(p.hp<=0){w.ended='lost';EW.saveWorld(w);}
  app.audio.update(dt,EW.nightAmount(w.time));
};
EW.updateEffects = function(w,dt) {
  for(const id of Object.keys(w.pickupFlash))w.pickupFlash[id]=Math.max(0,w.pickupFlash[id]-dt);
  for(const p of w.particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=60*dt;p.life-=dt;}
  w.particles=w.particles.filter(p=>p.life>0);
  for(const t of w.texts){t.life-=dt;t.y-=dt*23;}w.texts=w.texts.filter(t=>t.life>0);
  for(const m of w.messages)m.life-=dt;w.messages=w.messages.filter(m=>m.life>0);
};
