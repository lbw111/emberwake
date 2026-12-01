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
EW.drawBrineback = function(c,e,t) {
  const A=EW.Art,bob=Math.sin(t*3+e.seed)*2,raise=e.windup>0?Math.sin((1.4-e.windup)/1.4*Math.PI/2)*24:0;
  A.shadow(c,0,0,74);
  for(const side of [-1,1])for(let k=0;k<4;k++){
    const y=-12+k*11,swing=Math.sin(t*5+k)*4;
    A.line(c,[[side*37,y-12],[side*(70-k*3),y-11+swing],[side*(83-k*4),y+14]],'#183c4e',10);
    A.line(c,[[side*37,y-14],[side*(70-k*3),y-13+swing],[side*(83-k*4),y+12]],'#87a99e',5);
  }
  c.save();c.translate(0,bob-raise*.3);
  const shell=c.createLinearGradient(-42,-70,50,6);shell.addColorStop(0,'#5ea59c');shell.addColorStop(.4,'#397a80');shell.addColorStop(1,'#163e58');
  A.poly(c,[[-52,-17],[-46,-48],[-27,-70],[8,-79],[39,-63],[56,-32],[49,-8],[25,6],[-26,6]],shell,'#bddbc1',3);
  for(let k=0;k<6;k++){const x=-30+k*12,y=-46-Math.sin(k*.7)*13;A.poly(c,[[x-7,y+15],[x-8,y-9],[x,y-25-(k%2)*12],[x+10,y-8],[x+7,y+10]],k%2?'#b0ead3':'#79cbbd','#d3f5d5',1.5);A.line(c,[[x,y-23-(k%2)*12],[x,y+9]],'#356b78',2);}
  if(e.recovery>0){A.glow(c,0,-29,66,'#ffc77d65');A.line(c,[[-24,-50],[-7,-25],[4,-40],[19,-15],[31,-38]],'#ffe6ad',4);}
  A.line(c,[[-40,-16],[-21,-25],[0,-17],[21,-25],[43,-17]],'#d2d6a3',2);
  for(const side of [-1,1]){
    A.line(c,[[side*32,-5],[side*63,-25-raise],[side*74,-46-raise]],'#20495b',17);
    A.line(c,[[side*32,-8],[side*63,-28-raise],[side*74,-48-raise]],'#89ae9f',9);
    A.poly(c,[[side*60,-47-raise],[side*68,-72-raise],[side*86,-83-raise],[side*83,-60-raise],[side*98,-70-raise],[side*96,-47-raise],[side*78,-35-raise]],'#d8b56f','#ffe0a0',2);
    A.line(c,[[side*15,-10],[side*18,-26]],'#183c4c',5);A.ellipse(c,side*18,-27,5,5,'#ffad61','#fff4bc');
  }
  c.restore();
};
