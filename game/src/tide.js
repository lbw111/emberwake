'use strict';
// The same shoreline and shelter geometry drive simulation and rendering.
EW.tideLevel = function(time) {
  const p=time%EW.C.cycle;
  return p<110?0:p<175?(p-110)/65:p<190?1:p<225?(225-p)/35:0;
};
EW.tideEdge = (x,time) => 1680-EW.tideLevel(time)*510+Math.sin(x*.0045)*65+Math.cos(x*.011)*17;
EW.onHighGround = (x,y) => ((x-1290)/175)**2+((y-1085)/135)**2<1;
EW.tideShelter = (w,x,y) => w.structures.find(s=>s.type==='wall'&&s.hp>0&&Math.abs(x-s.x)<125&&y>s.y-190&&y<s.y+10);
EW.inTide = (w,x,y) => EW.tideLevel(w.time)>.02&&y>EW.tideEdge(x,w.time)&&EW.onLand(x,y,0)&&!EW.onHighGround(x,y)&&!EW.tideShelter(w,x,y);
EW.updateTide = function(app,dt) {
  const w=app.world,p=w.player,level=EW.tideLevel(w.time);
  p.wading=EW.inTide(w,p.x,p.y);
  for(const s of w.structures) {
    if(s.hp<=0)continue;
    const soaked=s.type==='fire'&&EW.inTide(w,s.x,s.y);
    if(soaked&&!s.soaked&&s.fuel>0){s.fuel=Math.max(0,s.fuel-20);EW.floatText(w,s.x,s.y-45,'FIRE DROWNED','#a4e9e1');EW.burst(w,s.x,s.y,'#b2e7db',15);app.audio.play('drain');}
    s.soaked=soaked;
    if(s.type==='wall'&&level>.7&&s.y>EW.tideEdge(s.x,w.time))s.hp=Math.max(0,s.hp-dt*.35);
  }
  if(level>.72&&w.tideWarnDay!==w.day){w.tideWarnDay=w.day;EW.tell(w,'HIGH TIDE • Stay north of breakwaters. Salt lamps burn in water.');}
  if(w.phase==='NIGHT'&&w.time%EW.C.cycle>157&&w.bossDay!==w.day){
    if(EW.spawnEnemy(w,'brineback')){w.bossDay=w.day;EW.tell(w,'THE BRINEBACK RISES • Dodge the crush. Strike when its shell opens.');}
  }
};
EW.drawTide = function(c,w,cam,t) {
  const level=EW.tideLevel(w.time);if(level<.02)return;
  const A=EW.Art,left=Math.floor(cam.x/30)*30-60,right=cam.x+1360,bottom=cam.y+850;
  c.save();c.beginPath();c.moveTo(left,bottom);
  for(let x=left;x<=right;x+=20)c.lineTo(x,EW.tideEdge(x,w.time));
  c.lineTo(right,bottom);c.closePath();c.clip();
  c.beginPath();c.rect(left,cam.y-100,right-left,1100);
  c.moveTo(1465,1085);c.ellipse(1290,1085,175,135,0,0,Math.PI*2);
  // Overlapping walls should make one dry area, not alternate wet/dry holes.
  c.clip('evenodd');
  const water=c.createLinearGradient(0,EW.tideEdge(1290,w.time),0,bottom);water.addColorStop(0,'#377d8fbb');water.addColorStop(.35,'#174b63e8');water.addColorStop(1,'#0a304df0');c.fillStyle=water;c.fillRect(left,cam.y-100,right-left,1100);
  for(let k=0;k<52;k++){
    const x=left+(k*137.71)%1380,y=cam.y+(k*61.3+t*7)%900;
    if(EW.tideShelter(w,x,y))continue;
    const len=12+Math.sin(k*7)*9;A.line(c,[[x-len,y],[x,y+Math.sin(t*2+k)*2],[x+len,y]],k%4?'#7acacb30':'#a6e9db70',k%4?1:2);
  }
  c.restore();
  // Shelter is drawn from a copy of the dry terrain by the renderer before entities.
  c.save();c.setLineDash([7,8]);
  for(const s of w.structures)if(s.type==='wall'&&s.hp>0&&s.y>EW.tideEdge(s.x,w.time)){
    c.strokeStyle='#d9d1a580';c.lineWidth=1.5;c.strokeRect(s.x-125,s.y-190,250,200);
  }c.restore();
  for(let layer=0;layer<3;layer++){
    const points=[];for(let x=left;x<=right;x+=12)points.push([x,EW.tideEdge(x,w.time)+layer*9+Math.sin(x*.06+t*2+layer)*3]);
    A.line(c,points,['#daefe1b0','#86d6d680','#62bcce45'][layer],layer?1.5:3);
  }
};
