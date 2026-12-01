'use strict';
EW.panel = function(c,x,y,w,h,alpha=.92){c.fillStyle=`rgba(16,39,43,${alpha})`;c.fillRect(x,y,w,h);c.strokeStyle='#a7ac7c55';c.lineWidth=1;c.strokeRect(x+.5,y+.5,w-1,h-1);c.fillStyle='#dfc58f';for(const [a,b] of [[x,y],[x+w-3,y],[x,y+h-3],[x+w-3,y+h-3]])c.fillRect(a,b,3,3);};
EW.text = function(c,text,x,y,size=14,color='#dfddbd',font='sans-serif',align='left'){c.font=`${size}px ${font}`;c.fillStyle=color;c.textAlign=align;c.fillText(text,x,y);};
EW.drawMeter = function(c,x,y,label,value,color,width=159){EW.text(c,label,x,y,12,'#c7dccb','monospace');EW.text(c,`${Math.ceil(value)}`,x+width,y,20,'#fff1c9','Georgia','right');c.fillStyle='#071f27';c.fillRect(x,y+10,width,11);c.fillStyle=value<25?'#f17659':color;c.fillRect(x,y+10,width*EW.clamp(value/100,0,1),11);};
// HUD geometry is also the input exclusion map; the world stays clickable.
EW.drawHUD = function(c,app,t){
  const w=app.world,p=w.player,A=EW.Art,m=app.input.mouse;app.buttons=[];app.uiRegions=[];
  const region=(x,y,width,height)=>app.uiRegions.push({x,y,w:width,h:height});
  const panel=(x,y,width,height,alpha=.9)=>{EW.panel(c,x,y,width,height,alpha);region(x,y,width,height);};
  const button=(id,x,y,width,height)=>{app.buttons.push({id,x,y,w:width,h:height});return m.x>x&&m.x<x+width&&m.y>y&&m.y<y+height;};
  panel(18,16,1244,65,.93);
  EW.text(c,'E M B E R W A K E',36,45,23,'#f2d59c','Georgia');EW.text(c,'THE LAST LIGHT  /  TIDEWATCH',38,65,9,'#9ebfb6','monospace');
  EW.drawMeter(c,352,40,'HEALTH',p.hp,'#d77e67',145);EW.drawMeter(c,526,40,'HUNGER',p.hunger,'#c8b36f',145);EW.drawMeter(c,700,40,'STAMINA',p.stamina,'#80bbae',120);
  const clock=w.time%240,next=clock<100?100:clock<125?125:clock<215?215:240,night=EW.nightAmount(w.time),level=EW.tideLevel(w.time);
  A.ellipse(c,868,48,15,15,night>.5?'#c5decc':'#edcc80');if(night>.5)A.ellipse(c,875,41,13,13,'#142e32');
  EW.text(c,`DAY ${String(w.day).padStart(2,'0')}  /  ${w.phase}`,895,43,17,'#f3d9a4','Georgia');EW.text(c,`${Math.ceil(next-clock)}s TO ${w.phase==='DAY'?'DUSK':w.phase==='DUSK'?'NIGHT':w.phase==='NIGHT'?'DAWN':'DAY'}`,895,64,10,'#a9c6bb','monospace');
  for(const [id,key,label,x]of [['guide','H','GUIDE',1124],['pause','P','PAUSE',1174],['sound','M',app.audio.muted?'MUTED':'SOUND',1224]]){EW.text(c,key,x,43,14,'#e9d29d','monospace','center');EW.text(c,label,x,63,8,'#9fbeb1','monospace','center');button(id,x-23,23,46,49);}
  EW.drawObjective(c,app,panel);
  panel(1054,96,208,70,.86);EW.text(c,level>.9?'HIGH TIDE':level<.02?'LOW TIDE':clock<180?'TIDE RISING':'TIDE RECEDING',1067,117,12,'#bce7db','monospace');
  c.fillStyle='#183a49';c.fillRect(1067,127,181,5);c.fillStyle='#80c7ca';c.fillRect(1067,127,181*level,5);
  EW.text(c,p.wading?'WADING • slower movement':EW.tideShelter(w,p.x,p.y)?'SHELTERED BY BREAKWATER':EW.onHighGround(p.x,p.y)?'HIGH GROUND • stays dry':'Wall south of fire keeps it dry',1067,151,10,p.wading?'#ffd099':'#c2d5bd');
  EW.drawChart(c,app,panel);
  // A compact tool belt. B reveals descriptions and resource costs on demand.
  panel(270,664,740,57,.94);
  for(let k=0;k<6;k++){
    const r=EW.recipes[k],x=279+k*111,afford=EW.canAfford(w,r.cost)&&!(r.id==='spear'&&w.spear>1),selected=app.buildRecipe?.id===r.id,hover=button('recipe'+k,x,671,105,43);
    c.fillStyle=selected?'#536950':hover?'#365a50':'#244442';c.fillRect(x,671,105,43);
    EW.text(c,r.key,x+9,690,14,afford?'#ffe2a1':'#83998b','Georgia');
    EW.text(c,['HEARTH','BREAKWATER','SNARE','SALT LAMP','COOK','SPEAR'][k],x+53,706,9,afford?'#e9d8ae':'#a0b5a4','monospace','center');
    c.save();c.translate(x+60,686);c.scale(.32,.32);if(k<4)A.structure(c,{type:r.id,x:0,y:8,fuel:1},t);else if(k===4)A.icon(c,'meal',0,0,1);else{A.line(c,[[-30,15],[30,-20]],'#d3bd82',5);A.poly(c,[[21,-28],[48,-30],[29,-8]],'#bce6d7');}c.restore();
    if(selected){c.strokeStyle='#ebca8c';c.strokeRect(x+.5,671.5,104,42);}
    if(hover&&!app.workbench)EW.drawRecipeTip(c,w,r,x,595);
  }
  EW.text(c,'B',981,686,14,'#efd9a6','monospace','center');EW.text(c,'ALL',981,706,9,'#adc8b8','monospace','center');button('workbench',950,669,51,46);
  panel(18,731,1244,50,.94);EW.text(c,'KEEPER’S SATCHEL',33,750,9,'#a3bcad','monospace');EW.text(c,`${w.gathered} gathered · ${w.built} built`,33,769,11,'#e3d6ad');
  for(let k=0;k<6;k++){
    const item=EW.items[k],x=242+k*121;c.fillStyle=w.pickupFlash[item.id]>0?'#587b60':'#294947';c.fillRect(x,737,113,38);A.icon(c,item.id,x+19,756,.38);
    EW.text(c,String(w.inventory[item.id]).padStart(2,'0'),x+55,764,23,item.color,'Georgia','center');EW.text(c,item.name.replace('DRIFTWOOD','WOOD').replace('SEA FRUIT','FRUIT').replace('GLOW SALT','SALT').replace('HOT MEAL','MEAL'),x+88,759,9,'#c8d8bd','monospace','center');
  }
  EW.text(c,w.spear>1?'TEMPERED SPEAR':'KEEPER’S SPEAR',1001,751,10,'#dfcba0','monospace');EW.text(c,'Q EAT  ·  F TEND',1001,770,11,'#abc8b8','monospace');
  EW.text(c,'WASD move   E gather   MOUSE strike   SPACE dodge   1–6 craft   B recipes   H guide',640,796,10,'#c5cfb8','monospace','center');
  if(app.buildRecipe){EW.text(c,'CLICK TO PLACE  •  '+app.buildRecipe.name+'  •  RMB CANCEL',640,651,12,'#ffe4aa','monospace','center');}
  if(w.messages.length&&!app.buildRecipe){const message=w.messages[0];c.font='12px sans-serif';const width=Math.min(800,c.measureText(message.text).width+35);c.globalAlpha=Math.min(1,message.life);EW.panel(c,640-width/2,624,width,29,.9);EW.text(c,message.text,640,644,12,'#efdbb2','sans-serif','center');c.globalAlpha=1;}
  if(app.workbench)EW.drawWorkbench(c,app,panel,button);
  if(app.screen==='title')EW.drawTitle(c,app,button);else if(app.paused||app.guide||w.ended)EW.drawOverlay(c,app,button);
};
EW.drawObjective = function(c,app,panel){
  const w=app.world;panel(18,96,237,130,.88);EW.text(c,'THE KEEPER’S WATCH',32,118,10,'#aabda6','monospace');
  EW.text(c,w.beaconLevel<3?'Restore the beacon':'Hold until dawn',32,143,22,'#f0d7a5','Georgia');
  if(w.beaconLevel<3){EW.text(c,`REPAIR ${w.beaconLevel}/3  ·  F AT THE TOWER`,32,166,11,'#c8d8b9','monospace');EW.text(c,EW.costLabel(EW.beaconCosts[w.beaconLevel]),32,189,11,'#dfc793','monospace');EW.text(c,'Gather the shore. Build before dark.',32,211,11,'#a6c1b2');}
  else{EW.text(c,`SIGNAL ${Math.floor(w.beaconHold)}/30s`,32,166,13,w.signalJammed?'#ffac89':'#d7f0c9','monospace');c.fillStyle='#254747';c.fillRect(32,177,208,6);c.fillStyle=w.signalJammed?'#ee9376':'#e4c681';c.fillRect(32,177,208*Math.min(1,w.beaconHold/30),6);EW.text(c,w.signalJammed?'JAMMED • drive moths away':w.beaconHold>=30?'Signal sent. Survive the tide.':'Keep moths away from the lens.',32,208,11,w.signalJammed?'#ffb595':'#b9d5c4');}
};
EW.drawChart = function(c,app,panel){
  const w=app.world,A=EW.Art,p=w.player;panel(18,537,181,117,.82);EW.text(c,'THE DROWNED COAST',31,556,9,'#bcc9a7','monospace');
  const mx=108,my=608,s=.055;A.ellipse(c,mx,my,67,40,'#7d937057','#b7c09a77');
  for(const r of w.resources)if(r.type==='salt'&&r.remaining)A.ellipse(c,mx+(r.x-1300)*s,my+(r.y-1150)*s,1.4,1.4,'#9fe0c0');
  for(const e of w.enemies)A.ellipse(c,mx+(e.x-1300)*s,my+(e.y-1150)*s,e.type==='brineback'?4:2,e.type==='brineback'?4:2,'#f9a27b');
  A.poly(c,[[mx-3,my-6],[mx+3,my-6],[mx,my-12]],'#e5c885');A.ellipse(c,mx+(p.x-1300)*s,my+(p.y-1150)*s,3,3,'#fff4c5');EW.text(c,'N',185,579,10,'#c5cdac','Georgia','center');
};
EW.drawRecipeTip = function(c,w,r,x,y){
  const left=EW.clamp(x-30,270,760);EW.panel(c,left,y,248,60,.97);EW.text(c,r.desc,left+12,y+20,11,'#e1d5b0');EW.text(c,EW.costLabel(r.cost),left+12,y+44,11,EW.canAfford(w,r.cost)?'#b5e3be':'#dfad8c','monospace');
};
EW.drawWorkbench = function(c,app,panel,button){
  const w=app.world;panel(1007,180,255,440,.96);EW.text(c,'FIELD WORKBENCH  /  B',1020,204,12,'#d8c38e','monospace');
  for(let k=0;k<6;k++){const r=EW.recipes[k],y=215+k*64,hover=button('recipe'+k,1016,y,237,59);c.fillStyle=hover?'#3b5c50':'#244442';c.fillRect(1016,y,237,59);EW.text(c,r.key+'  '+r.name,1026,y+18,12,'#edd8aa','monospace');EW.text(c,r.desc,1026,y+35,10,'#a9c3af');EW.text(c,EW.costLabel(r.cost),1026,y+51,10,EW.canAfford(w,r.cost)?'#c7dca8':'#cf9477','monospace');}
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
  const lines=[['WASD / ARROWS','Walk the coast. Aim your spear with the mouse.'],['E • HOLD','Gather nearby driftwood, shale, reeds, fruit or salt.'],['MOUSE / SPACE','Strike / dodge. Dodge the crush; strike the Brineback’s open shell.'],['1–4 • CLICK','Choose a structure, then place within reach. RMB cancels.'],['5 / 6','Cook at a burning hearth / permanently temper your spear.'],['Q / F','Eat / repair beacon or fuel fire (wood) and lantern (salt).'],['TIDE / B','Walls keep north ground dry. Salt lamps resist water. B: recipes.'],['GO HOME','Repair 3 stages. Clear moths; signal for 30s; reach dawn.']];
  for(let k=0;k<lines.length;k++){EW.text(c,lines[k][0],324,239+k*40,12,'#d2bd8b','monospace');EW.text(c,lines[k][1],498,239+k*40,12,'#b5cbbb');}
  button('resume',438,570,404,48);c.fillStyle='#a48f64';c.fillRect(438,570,404,48);EW.text(c,'RETURN TO THE SHORE',640,601,18,'#183b3d','Georgia','center');
  EW.text(c,'P / ESC resume   ·   M toggle sound   ·   Auto-saves every 10 seconds',640,640,10,'#87aaa0','monospace','center');
};
