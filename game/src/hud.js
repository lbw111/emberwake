'use strict';
EW.panel = function(c,x,y,w,h,alpha=.92){c.fillStyle=`rgba(16,39,43,${alpha})`;c.fillRect(x,y,w,h);c.strokeStyle='#a7ac7c55';c.lineWidth=1;c.strokeRect(x+.5,y+.5,w-1,h-1);c.fillStyle='#dfc58f';for(const [a,b] of [[x,y],[x+w-3,y],[x,y+h-3],[x+w-3,y+h-3]])c.fillRect(a,b,3,3);};
EW.text = function(c,text,x,y,size=14,color='#dfddbd',font='sans-serif',align='left'){c.font=`${size}px ${font}`;c.fillStyle=color;c.textAlign=align;c.fillText(text,x,y);};
EW.drawMeter = function(c,x,y,label,value,color,width=159){EW.text(c,label,x,y,12,'#c7dccb','monospace');EW.text(c,`${Math.ceil(value)}`,x+width,y,20,'#fff1c9','Georgia','right');c.fillStyle='#071f27';c.fillRect(x,y+10,width,11);c.fillStyle=value<25?'#f17659':color;c.fillRect(x,y+10,width*EW.clamp(value/100,0,1),11);};
EW.drawHUD = function(c,app,t){
  const w=app.world,p=w.player,A=EW.Art,mouse=app.input.mouse;app.buttons=[];
  const button=(id,x,y,width,height)=>{app.buttons.push({id,x,y,w:width,h:height});return mouse.x>x&&mouse.x<x+width&&mouse.y>y&&mouse.y<y+height;};
  EW.panel(c,20,18,1240,78,.94);
  EW.text(c,'E M B E R W A K E',40,53,27,'#f2d59c','Georgia');EW.text(c,'T H E   L A S T   L I G H T',43,77,10,'#9cbbb1','monospace');
  EW.drawMeter(c,382,44,'HEALTH',p.hp,'#d17b62',158);EW.drawMeter(c,567,44,'HUNGER',p.hunger,'#c0ad6c',158);EW.drawMeter(c,752,44,'STAMINA',p.stamina,'#84b8ae',130);
  c.strokeStyle='#a6af7c40';c.beginPath();c.moveTo(913,32);c.lineTo(913,82);c.stroke();
  const phase=w.phase,night=EW.nightAmount(w.time),clock=w.time%240,next=clock<100?100:clock<125?125:clock<215?215:240;
  A.ellipse(c,950,56,16,16,night>.5?'#c5d8be':'#e4c780');if(night>.5)A.ellipse(c,958,49,14,14,'#142e32');else for(let k=0;k<8;k++){const a=k*Math.PI/4;A.line(c,[[950+Math.cos(a)*21,56+Math.sin(a)*21],[950+Math.cos(a)*25,56+Math.sin(a)*25]],'#c4b87d',1);}
  EW.text(c,`DAY ${String(w.day).padStart(2,'0')} / ${phase}`,984,48,17,'#f3d9a4','Georgia');EW.text(c,`${Math.ceil(next-clock)}s TO ${phase==='DAY'?'DUSK':phase==='DUSK'?'NIGHT':phase==='NIGHT'?'DAWN':'DAY'}`,984,70,11,'#9bbcb2','monospace');
  EW.text(c,'H',1229,48,15,'#e8d1a0','monospace','center');EW.text(c,'GUIDE',1229,69,9,'#9db8a9','monospace','center');button('guide',1204,27,46,55);
  EW.panel(c,24,116,231,186,.86);EW.text(c,'A LIGHT AGAINST THE TIDE',39,140,11,'#c3bd8e','monospace');
  EW.text(c,'Restore the beacon',39,168,21,'#f0d7a5','Georgia');
  for(let k=0;k<3;k++){A.poly(c,[[47+k*31,185],[54+k*31,192],[47+k*31,199],[40+k*31,192]],k<w.beaconLevel?'#f0c47b':'#3f6259','#b4b185');}
  EW.text(c,`${w.beaconLevel} / 3`,225,197,14,'#d9d5b0','monospace','right');
  if(w.beaconLevel<3){EW.text(c,['Stone foundation','Salt-glass lens','Signal apparatus'][w.beaconLevel],39,222,13,'#bdcdb8');const cost=EW.beaconCosts[w.beaconLevel];EW.text(c,EW.costLabel(cost),39,245,11,EW.canAfford(w,cost)?'#d4e9a9':'#d4b68d','monospace');EW.text(c,'F near the tower to repair',39,280,11,'#90b3aa');}
  else{EW.text(c,'Survive until dawn',39,226,16,'#ead5a0','Georgia');EW.text(c,`SIGNAL ${Math.floor(w.beaconHold)} / 30s`,39,250,15,w.signalJammed?'#ffac89':'#d7f0c9','monospace');c.fillStyle='#254747';c.fillRect(39,260,198,7);c.fillStyle=w.signalJammed?'#ee9376':'#e4c681';c.fillRect(39,260,198*Math.min(1,w.beaconHold/30),7);EW.text(c,w.signalJammed?'JAMMED • drive moths away':w.beaconHold>=30?'Signal sent. Hold until dawn.':'Keep moths away from the lens.',39,285,11,w.signalJammed?'#ffb595':'#b9d5c4');}
  const tip=!w.objectives.gather?'Hold E near a resource to gather.':!w.objectives.fire?'Build a hearth before nightfall.':'Fire repels hounds. Moths eat light.';
  EW.text(c,tip,30,325,11,'#e4d8b3');
  if(night>.4){
    const hounds=w.enemies.filter(e=>e.type==='hound').length,moths=w.enemies.filter(e=>e.type==='moth').length,fire=EW.nearFire(w);
    EW.panel(c,24,345,231,111,.9);EW.text(c,'THE NIGHT WATCH',39,369,13,'#f1d093','monospace');
    EW.text(c,`${hounds} HOUNDS   ${moths} WICK MOTHS`,39,393,12,'#e9c9ad','monospace');
    EW.text(c,fire?'Fire is holding the hounds back.':'Reach fire or dodge the charge.',39,418,11,fire?'#e4d498':'#ffb393');
    EW.text(c,'Protect your lights from moths.',39,439,11,'#a8e4cf');
  }
  // The workbench shows live resource tradeoffs without hiding the world.
  EW.panel(c,1016,116,240,474,.9);EW.text(c,'FIELD WORKBENCH',1031,143,13,'#d4bd89','monospace');EW.text(c,'Build where your lantern reaches',1031,163,10,'#9ab9ac');
  for(let k=0;k<6;k++){
    const r=EW.recipes[k],y=181+k*64,afford=EW.canAfford(w,r.cost)&&!(r.id==='spear'&&w.spear>1),hover=button('recipe'+k,1025,y,222,58),selected=app.buildRecipe?.id===r.id;
    c.fillStyle=selected?'#486858':hover?'#34554c':'#1d3d3e';c.fillRect(1025,y,222,58);if(selected){c.strokeStyle='#e0c285';c.strokeRect(1025.5,y+.5,221,57);}
    EW.text(c,r.key,1035,y+22,16,afford?'#f0d09b':'#72938b','Georgia');EW.text(c,r.name,1057,y+20,12,afford?'#e9dbb3':'#9aafa0','monospace');EW.text(c,r.desc,1057,y+36,9,'#a3b9a7');
    let ix=1056;for(const [id,n]of Object.entries(r.cost)){A.icon(c,id,ix+5,y+48,.22);EW.text(c,String(n),ix+18,y+53,10,w.inventory[id]>=n?'#ccd6aa':'#d08a6d','monospace');ix+=53;}
  }
  EW.text(c,app.buildRecipe?'CLICK ground to place • RMB cancel':'1–6 select • Q eat • F tend',1030,578,10,app.buildRecipe?'#efd496':'#91b1a7','monospace');
  // A physical chart in the lower corner gives exploration and threat context.
  EW.panel(c,24,556,194,134,.83);EW.text(c,'THE DROWNED COAST',36,576,10,'#aebd9d','monospace');
  const mx=121,my=634,s=.062;A.ellipse(c,mx,my,70,48,'#73886a66','#b0b58b77');
  for(const r of w.resources)if(r.type==='salt'&&r.remaining)A.ellipse(c,mx+(r.x-1300)*s,my+(r.y-1150)*s,1.6,1.6,'#9fe0c0');
  for(const e of w.enemies)A.ellipse(c,mx+(e.x-1300)*s,my+(e.y-1150)*s,2,2,'#e79a7b');
  A.poly(c,[[mx-3,my-8],[mx+3,my-8],[mx,my-15]],'#e5c885');A.ellipse(c,mx+(p.x-1300)*s,my+(p.y-1150)*s,3,3,'#fff0bb');
  EW.text(c,'N',207,601,10,'#c5cdac','Georgia','center');
  EW.panel(c,24,704,1232,76,.94);
  EW.text(c,'KEEPER’S SATCHEL',40,729,10,'#a3bbac','monospace');EW.text(c,`${w.gathered} gathered · ${w.built} built`,40,751,12,'#e3d6ad');
  for(let k=0;k<6;k++){const item=EW.items[k],x=277+k*113;c.fillStyle=w.pickupFlash[item.id]>0?'#54775f':'#284847';c.fillRect(x,713,102,57);if(w.pickupFlash[item.id]>0){c.strokeStyle='#ffe0a1';c.strokeRect(x+.5,713.5,101,56);}A.icon(c,item.id,x+24,738,.51);EW.text(c,String(w.inventory[item.id]).padStart(2,'0'),x+88,741,25,item.color,'Georgia','right');EW.text(c,item.name,x+51,761,9,'#d9e1be','monospace','center');}
  EW.text(c,w.spear>1?'TEMPERED SPEAR':'KEEPER’S SPEAR',1004,730,11,'#d9cba0','monospace');EW.text(c,'Q  EAT',1004,752,12,'#b9cbb6','monospace');
  EW.text(c,'P  PAUSE',1216,732,11,'#c0c8a9','monospace','right');EW.text(c,app.audio.muted?'M  MUTED':'M  SOUND',1216,752,11,'#95b5a9','monospace','right');button('pause',1140,714,102,28);button('sound',1140,744,102,28);
  EW.text(c,'WASD move    E gather    LMB spear    SPACE dodge    F repair / fuel    H field guide',640,795,11,'#c5cfb8','monospace','center');
  if(w.messages.length){const message=w.messages[0];c.globalAlpha=Math.min(1,message.life);const width=Math.min(730,c.measureText(message.text).width+35);EW.panel(c,640-width/2,654,width,32,.88);EW.text(c,message.text,640,675,12,'#efdbb2','sans-serif','center');c.globalAlpha=1;}
  if(app.screen==='title')EW.drawTitle(c,app,button);
  else if(app.paused||app.guide||w.ended)EW.drawOverlay(c,app,button);
};
EW.drawTitle = function(c,app,button){
  c.fillStyle='#071d28ad';c.fillRect(0,0,1280,800);EW.panel(c,278,147,724,492,.96);
  EW.text(c,'AN ORIGINAL COASTAL SURVIVAL GAME',640,191,12,'#99bfb3','monospace','center');
  EW.text(c,'EMBERWAKE',640,262,68,'#eed39e','Georgia','center');EW.text(c,'T H E   L A S T   L I G H T',640,301,18,'#a9ccbd','Georgia','center');
  EW.text(c,'The sea swallowed the road home.',640,350,20,'#e0d9b7','Georgia','center');EW.text(c,'Gather the shore. Build your refuge. Keep the beacon burning.',640,380,16,'#bacfc0','sans-serif','center');
  EW.text(c,'FIRE KEEPS HOUNDS AWAY. LIGHT BRINGS SOMETHING ELSE.',640,421,11,'#d0b985','monospace','center');
  const start=button('start',437,456,406,54);c.fillStyle=start?'#c8ab70':'#a58e60';c.fillRect(437,456,406,54);EW.text(c,'BEGIN THE WATCH  →',640,491,20,'#15373a','Georgia','center');
  if(app.hasSave){button('continue',500,523,280,35);EW.text(c,'CONTINUE YOUR WATCH',640,548,12,'#dcd2a9','monospace','center');}
  EW.text(c,'WASD move  ·  E gather  ·  Mouse attack  ·  SPACE dodge',640,586,12,'#b2cabb','monospace','center');EW.text(c,'H opens your field guide. Your watch saves locally.',640,613,11,'#799e97','sans-serif','center');
};
EW.drawOverlay = function(c,app,button){
  const w=app.world;c.fillStyle='#071c27bd';c.fillRect(0,0,1280,800);EW.panel(c,296,143,688,515,.98);
  if(w.ended){EW.text(c,w.ended==='won'?'THE COAST REMEMBERS':'THE LIGHT WENT OUT',640,224,32,'#efd49e','Georgia','center');EW.text(c,w.ended==='won'?'A ship finds its way through the fog. You are going home.':'The tide keeps what it takes. Another keeper will try.',640,276,17,'#b7cbbb','Georgia','center');EW.text(c,`${Math.floor(w.alive/60)}m ${Math.floor(w.alive%60)}s survived  ·  ${w.gathered} gathered  ·  ${w.built} built  ·  ${w.kills} creatures`,640,338,14,'#d5caa5','monospace','center');button('restart',452,424,376,54);c.fillStyle='#af9868';c.fillRect(452,424,376,54);EW.text(c,'KEEP ANOTHER WATCH',640,459,20,'#173c3c','Georgia','center');return;}
  EW.text(c,app.guide?'THE KEEPER’S FIELD GUIDE':'THE WATCH IS PAUSED',640,193,29,'#efd49e','Georgia','center');
  const lines=[['WASD / ARROWS','Walk the coast. Aim your spear with the mouse.'],['E • HOLD','Gather nearby driftwood, shale, reeds, fruit or salt.'],['MOUSE / SPACE','Strike / dodge. Sidestep the orange charge warning.'],['1–4 • CLICK','Choose a structure, then place within reach. RMB cancels.'],['5 / 6','Cook at a burning hearth / permanently temper your spear.'],['Q / F','Eat / repair beacon or fuel fire (wood) and lantern (salt).'],['SURVIVE','Fire repels hounds. Moths drain lights and jam the beacon.'],['GO HOME','Repair 3 stages. Clear moths; signal for 30s; reach dawn.']];
  for(let k=0;k<lines.length;k++){EW.text(c,lines[k][0],324,239+k*40,12,'#d2bd8b','monospace');EW.text(c,lines[k][1],498,239+k*40,12,'#b5cbbb');}
  button('resume',438,570,404,48);c.fillStyle='#a48f64';c.fillRect(438,570,404,48);EW.text(c,'RETURN TO THE SHORE',640,601,18,'#183b3d','Georgia','center');
  EW.text(c,'P / ESC resume   ·   M toggle sound   ·   Auto-saves every 10 seconds',640,640,10,'#87aaa0','monospace','center');
};
