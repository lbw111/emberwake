'use strict';
EW.hurtPlayer = function(app,damage,x,y) {
  const w=app.world,p=w.player;if(p.invulnerable>0 || p.dodge>0)return;
  p.hp=Math.max(0,p.hp-damage);p.invulnerable=.75;app.shake=7;app.hitPause=.045;app.hurtFlash=.28;app.audio.play('hurt');EW.floatText(w,p.x,p.y-40,'−'+damage,'#ff967c');EW.burst(w,p.x,p.y,'#d96f57',10);
  const d=Math.max(1,Math.hypot(p.x-x,p.y-y));EW.moveBody(w,p,(p.x-x)/d*18,(p.y-y)/d*18);
};
EW.spawnEnemy = function(w,kind) {
  if(w.enemies.length>=12)return;
  const night=EW.nightAmount(w.time)>.5,type=kind||(night?(Math.random()<.35?'moth':'hound'):'crab');
  for(let k=0;k<20;k++) {
    const a=type==='brineback'?.75+(Math.random()-.5)*.5:Math.random()*Math.PI*2,x=w.player.x+Math.cos(a)*530,y=w.player.y+Math.sin(a)*430;
    if(!EW.onLand(x,y,40))continue;
    const hp=type==='brineback'?224:type==='hound'?52:type==='moth'?25:36;
    w.enemies.push({type,x,y,hp,maxHp:hp,cooldown:1.5,windup:0,stun:0,angle:a,seed:Math.random()*100,hitFlash:0,lunge:0,repel:0});return true;
  }
};
EW.damageEnemy = function(app,e,damage,angle) {
  const w=app.world;if(e.type==='brineback'&&!(e.recovery>0))damage=Math.ceil(damage*.35);e.hp-=damage;e.stun=e.type==='brineback'?.06:.2;e.hitFlash=.18;e.lunge=0;app.hitPause=.035;const push=e.type==='brineback'?3:24;EW.moveBody(w,e,Math.cos(angle)*push,Math.sin(angle)*push,16,true);
  EW.burst(w,e.x,e.y,'#c7e8cb');EW.floatText(w,e.x,e.y-35,String(damage));app.audio.play('hit');app.shake=3;
  if(e.hp<=0){w.kills++;w.inventory.salt+=e.type==='brineback'?6:e.type==='hound'?2:1;w.pickupFlash.salt=.7;EW.floatText(w,e.x,e.y-65,e.type==='brineback'?'+6 SALT • TIDEGUARD FELLED':'+ GLOW SALT','#a5f4d6');EW.burst(w,e.x,e.y,'#8fe8bd',18);}
};
EW.attack = function(app) {
  const w=app.world,p=w.player;if(p.attack>0 || p.stamina<6)return;
  p.attack=.34;p.stamina-=6;app.audio.tone(260,.08,'triangle',.035,90);
  for(const e of w.enemies) {const angle=Math.atan2(e.y-p.y,e.x-p.x),delta=Math.atan2(Math.sin(angle-p.angle),Math.cos(angle-p.angle));if(e.hp>0&&EW.dist(p,e)<(e.type==='brineback'?145:108) && Math.abs(delta)<1.2)EW.damageEnemy(app,e,16*w.spear,p.angle);}
};
EW.updateEnemies = function(app,dt) {
  const w=app.world,p=w.player,night=EW.nightAmount(w.time);
  w.spawnTimer-=dt;if(w.spawnTimer<=0){EW.spawnEnemy(w);w.spawnTimer=night>.5?9:28;}
  for(const e of w.enemies) {
    if(e.hp<=0)continue;e.cooldown-=dt;e.stun-=dt;e.hitFlash=Math.max(0,(e.hitFlash||0)-dt);e.repel=Math.max(0,(e.repel||0)-dt);if(e.stun>0)continue;
    if(e.type==='brineback'){EW.updateBrineback(app,e,dt);continue;}
    let target=p, speed=e.type==='hound'?92:e.type==='moth'?108:56;
    const lights=w.structures.filter(EW.isLit);
    if(e.type==='moth') {target=lights.sort((a,b)=>EW.dist(e,a)-EW.dist(e,b))[0]||(w.beaconLevel===3?EW.C.beacon:p);}
    e.feeding=e.type==='moth'&&target!==p;
    e.targetX=target.x;e.targetY=target.y;
    if(e.type==='crab' && EW.dist(e,p)>250) {e.angle+=dt*.3;EW.moveBody(w,e,Math.cos(e.angle)*dt*18,Math.sin(e.angle)*dt*18,16,true);continue;}
    const distance=EW.dist(e,target),angle=Math.atan2(target.y-e.y,target.x-e.x);e.angle=angle;
    const trap=w.structures.find(s=>s.hp>0&&s.type==='trap'&&s.armed&&EW.dist(s,e)<37);
    if(trap) {trap.armed=false;trap.hp=0;e.stun=3.2;EW.damageEnemy(app,e,28,angle+Math.PI);e.stun=3.2;EW.floatText(w,e.x,e.y-60,'SNARED','#d5df97');continue;}
    if(e.lunge>0){e.lunge=Math.max(0,e.lunge-dt);EW.moveBody(w,e,Math.cos(e.strikeAngle)*430*dt,Math.sin(e.strikeAngle)*430*dt,16,true);if(!e.lungeHit&&EW.dist(e,p)<47){EW.hurtPlayer(app,14,e.x,e.y);e.lungeHit=true;}continue;}
    if(e.windup>0) {
      e.windup-=dt;
      if(e.windup<=0) {
        if(e.type==='hound'){e.lunge=.2;e.lungeHit=false;}
        else if(EW.dist(e,target)<65) {
          if(target===p)EW.hurtPlayer(app,8,e.x,e.y);
          else if(target!==EW.C.beacon){target.hp-=9;target.hitFlash=.35;target.fuel=Math.max(0,target.fuel-15);EW.burst(w,target.x,target.y,'#b0f4d7',12);EW.floatText(w,target.x,target.y-65,'−15s LIGHT','#b5f9e5');app.audio.play('drain');}
        }
        e.cooldown=e.type==='hound'?1.7:2.2;
      }continue;
    }
    if(distance<(e.type==='hound'?120:48)&&e.cooldown<=0){e.windup=e.type==='hound'?.8:.65;e.strikeAngle=angle;continue;}
    if(distance<42)continue;
    let vx=Math.cos(angle)*speed,vy=Math.sin(angle)*speed;
    if(e.type==='hound')for(const l of lights){const d=EW.dist(e,l),radius=EW.wardRadius(l);if(d<radius){const push=(radius-d)/radius*290;vx+=(e.x-l.x)/Math.max(d,1)*push;vy+=(e.y-l.y)/Math.max(d,1)*push;e.repel=.35;}}
    const wall=w.structures.find(s=>s.hp>0&&s.type==='wall'&&EW.dist(s,e)<82);
    if(wall&&e.cooldown<=0){wall.hp-=14;wall.hitFlash=.3;e.cooldown=1.5;EW.burst(w,wall.x,wall.y,'#b99e78',9);}
    EW.moveBody(w,e,vx*dt,vy*dt,16,true);
  }
  w.enemies=w.enemies.filter(e=>e.hp>0&&EW.dist(e,p)<1400);
};
