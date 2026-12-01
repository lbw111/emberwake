'use strict';
// A slow tidal predator: committed wind-up, visible impact area, long recovery.
EW.updateBrineback = function(app,e,dt) {
  const w=app.world,p=w.player;
  e.recovery=Math.max(0,(e.recovery||0)-dt);
  e.impact=Math.max(0,(e.impact||0)-dt);
  if(e.windup>0){
    e.windup-=dt;
    if(e.windup<=0){
      e.impact=.7;e.cooldown=4.8;e.recovery=2.3;app.shake=9;app.audio.play('hurt');
      EW.burst(w,e.x,e.y,'#abdacf',30);
      if(EW.dist(e,p)<150)EW.hurtPlayer(app,18,e.x,e.y);
      for(const s of w.structures)if(s.hp>0&&EW.dist(e,s)<150){s.hp=Math.max(0,s.hp-22);s.hitFlash=.4;}
    }
    return;
  }
  const distance=EW.dist(e,p);e.angle=Math.atan2(p.y-e.y,p.x-e.x);
  if(distance<160&&e.cooldown<=0){e.windup=1.4;app.audio.tone(90,.2,'triangle',.05,50);return;}
  if(distance>102){
    const speed=e.cooldown>3.6?16:48;
    EW.moveBody(w,e,Math.cos(e.angle)*speed*dt,Math.sin(e.angle)*speed*dt,32,true);
    const wall=w.structures.find(s=>s.type==='wall'&&s.hp>0&&EW.dist(s,e)<115);
    if(wall&&e.cooldown<=0)e.windup=1.4;
  }
};
