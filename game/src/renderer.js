'use strict';
EW.Renderer = class Renderer {
  constructor(canvas,world){this.canvas=canvas;this.c=canvas.getContext('2d',{alpha:false});this.terrain=this.makeTerrain(world);this.nightMask=document.createElement('canvas');this.nightMask.width=1280;this.nightMask.height=800;}
  makeTerrain(w){
    const canvas=document.createElement('canvas');canvas.width=2600;canvas.height=2200;const c=canvas.getContext('2d'),A=EW.Art;
    const sea=c.createLinearGradient(0,0,2600,2200);sea.addColorStop(0,'#2b6369');sea.addColorStop(.5,'#32686a');sea.addColorStop(1,'#1e4d5a');c.fillStyle=sea;c.fillRect(0,0,2600,2200);
    const coastline=(scale)=>{c.beginPath();for(let k=0;k<=200;k++){const a=k/200*Math.PI*2,r=1+.055*Math.sin(a*7)+.035*Math.cos(a*11),x=1300+Math.cos(a)*1080*r*scale,y=1150+Math.sin(a)*880*r*scale;k?c.lineTo(x,y):c.moveTo(x,y);}c.closePath();};
    for(const [scale,color,width] of [[1.07,'#72a09844',2],[1.038,'#91baab77',3],[1.015,'#b3c6ab99',7]]){coastline(scale);c.strokeStyle=color;c.lineWidth=width;c.stroke();}
    coastline(1);c.fillStyle='#b9b492';c.fill();c.strokeStyle='#d1c7a2';c.lineWidth=4;c.stroke();
    coastline(.94);const land=c.createRadialGradient(1270,1120,100,1300,1100,1250);land.addColorStop(0,'#7f9471');land.addColorStop(.6,'#708a70');land.addColorStop(1,'#8d9c79');c.fillStyle=land;c.fill();
    c.save();coastline(.945);c.clip();
    for(const d of w.decor){if(!EW.onLand(d.x,d.y,90))continue;
      if(d.type<.2){A.ellipse(c,d.x,d.y,30+d.s*55,13+d.s*23,d.type<.1?'#99a17b22':'#3e6b5e22');}
      else if(d.type<.8){for(let k=0;k<3;k++)A.line(c,[[d.x+k*4,d.y],[d.x+k*4-3,d.y-4-d.s*8]],d.s>.5?'#b5bb8966':'#446e5d55',1);}
      else{A.ellipse(c,d.x,d.y,2+d.s*3,1+d.s*2,'#cad0a066');}
    }
    const texture=EW.random(8915);
    for(let k=0;k<11000;k++){
      const x=200+texture()*2200,y=220+texture()*1870;
      if(!EW.onLand(x,y,95))continue;
      const shade=texture();c.strokeStyle=shade>.6?'#d3d2a51b':'#274d4220';c.lineWidth=.6+texture();c.beginPath();c.moveTo(x,y);c.lineTo(x+3+texture()*6,y+texture()*2);c.stroke();
    }
    const paths=[[[1290,1090],[1150,1230],[950,1380],[690,1580],[500,1720]],[[1290,1090],[1460,1010],[1620,820],[1820,650]],[[1290,1090],[1130,920],[890,800],[730,550]]];
    for(const p of paths){A.line(c,p,'#b2ad8380',55);A.line(c,p,'#c4bc9350',28);}
    c.restore();
    // Shallow tidal mirrors make the drowned shore visible even from the central refuge.
    for(const pool of [{x:805,y:1260,rx:120,ry:55},{x:1590,y:1400,rx:110,ry:52},{x:1475,y:920,rx:75,ry:31}]){
      A.ellipse(c,pool.x,pool.y,pool.rx+10,pool.ry+7,'#b5b38c66');
      const water=c.createLinearGradient(0,pool.y-pool.ry,0,pool.y+pool.ry);water.addColorStop(0,'#3f7877');water.addColorStop(1,'#719e8c');A.ellipse(c,pool.x,pool.y,pool.rx,pool.ry,water,'#c1c4a477');
      for(let k=0;k<7;k++){const xx=pool.x+Math.sin(k*5)*pool.rx*.65,yy=pool.y+(k-3)*pool.ry*.22;A.line(c,[[xx-12,yy],[xx+20,yy]],'#c8ddbc55',1);}
      for(let k=0;k<5;k++)A.ellipse(c,pool.x-pool.rx*.6+k*9,pool.y+pool.ry*.5+Math.sin(k)*3,4,2,'#406d62');
    }
    for(let k=0;k<3;k++){A.ellipse(c,1290,1100,125+k*14,67+k*8,null,k===2?'#bac19a77':'#536f5f88');}
    for(let k=0;k<18;k++){const a=k/18*Math.PI*2,x=1290+Math.cos(a)*143,y=1100+Math.sin(a)*78;c.save();c.translate(x,y);c.rotate(a*.3);A.poly(c,[[-9,-4],[8,-5],[10,4],[-8,5]],'#b3b494','#6b816d');c.restore();}
    for(let k=0;k<33;k++){const a=k*2.399,x=1290+Math.cos(a)*(154+(k%3)*8),y=1100+Math.sin(a)*(88+(k%3)*5);A.poly(c,[[x-6,y],[x-4,y-4],[x+4,y-5],[x+7,y],[x+2,y+3]],'#8c9e88','#526e61',.8);}
    for(const d of w.decor)if(!EW.onLand(d.x,d.y,0)&&d.type>.5){A.line(c,[[d.x-15,d.y],[d.x+18+d.s*22,d.y]],'#b1c9b326',1);}
    // Shipwreck and survey stones are original world landmarks, drawn into the terrain.
    c.save();c.translate(580,1530);c.rotate(-.5);A.poly(c,[[-100,-20],[80,-20],[118,0],[80,25],[-90,25],[-115,0]],'#746f55','#c4b78b',3);for(let k=0;k<9;k++)A.line(c,[[-90+k*22,-19],[-90+k*22,24]],'#a79a70',3);A.line(c,[[-50,0],[55,0]],'#374e49',12);c.restore();
    c.font='italic 21px Georgia';c.textAlign='center';c.fillStyle='#dfddbb55';c.fillText('W R E C K W A T E R',610,1635);c.fillText('T H E   S A L T   G A R D E N',1720,750);c.fillText('W H I S P E R   G R O V E',815,690);
    return canvas;
  }
  draw(app,t){
    const c=this.c,w=app.world,A=EW.Art,cam=app.camera,n=EW.nightAmount(w.time);this.tagPlayer=w.player;this.tagCamera=cam;this.tags=[];
    this.tagActors=w.enemies.map(e=>({x:e.x-(e.type==='brineback'?104:46),y:e.y-(e.type==='brineback'?111:78),w:e.type==='brineback'?208:92,h:e.type==='brineback'?135:92}));
    c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,1280,800);c.save();
    const shake=app.shake;c.translate(-cam.x+(Math.random()-.5)*shake,-cam.y+(Math.random()-.5)*shake);
    c.drawImage(this.terrain,0,0);
    EW.drawTide(c,w,cam,t);
    // Restore the exact dry terrain under each shelter; overlapping walls form a union.
    if(EW.tideLevel(w.time)>.02)for(const wall of w.structures)if(wall.type==='wall'&&wall.hp>0){
      c.save();c.beginPath();c.rect(wall.x-125,wall.y-190,250,200);c.clip();c.drawImage(this.terrain,0,0);c.restore();
      if(wall.y>EW.tideEdge(wall.x,w.time)){c.setLineDash([7,8]);A.line(c,[[wall.x-125,wall.y],[wall.x-125,wall.y-190],[wall.x+125,wall.y-190],[wall.x+125,wall.y]],'#dfd7a670',1);c.setLineDash([]);}
    }
    if(w.player.wading){const r=18+(t*20)%16;A.ellipse(c,w.player.x,w.player.y+7,r,r*.35,null,'#b5e7d999');}
    // A visible safe circle belongs to each built light, so its tactical range is readable.
    for(const s of w.structures)if(EW.isLit(s)){
      const radius=EW.wardRadius(s);A.ellipse(c,s.x,s.y,radius,radius*.72,s.type==='fire'?'#ffba4212':'#64f1d512',s.type==='fire'?'#efc58480':'#8ce3ce80');c.setLineDash([5,10]);A.ellipse(c,s.x,s.y,radius+5,radius*.72+4,null,'#ead29b45');c.setLineDash([]);
    }
    for(const e of w.enemies){
      if(e.type==='brineback'){
        if(e.windup>0){const charge=1-e.windup/1.4;A.ellipse(c,e.x,e.y,150,150,'#fa7c4530','#ffc793');c.setLineDash([10,8]);A.ellipse(c,e.x,e.y,150,150,null,'#ffd0a2');c.setLineDash([]);c.beginPath();c.arc(e.x,e.y,150,-Math.PI/2,-Math.PI/2+Math.PI*2*charge);c.strokeStyle='#ffb774';c.lineWidth=5;c.stroke();}
        if(e.impact>0){const r=150*(1-e.impact/.7);A.ellipse(c,e.x,e.y,r,r*.8,null,'#d0ede0');A.ellipse(c,e.x,e.y,r+20,r*.8+12,null,'#a7d8d7');}
      }
      if(e.windup>0&&e.type==='hound'){const a=e.strikeAngle,spread=.32,r=138;c.beginPath();c.moveTo(e.x,e.y);c.arc(e.x,e.y,r,a-spread,a+spread);c.closePath();c.fillStyle='#f66d4338';c.fill();c.strokeStyle='#ffc397';c.lineWidth=2;c.stroke();}
      if(e.feeding&&e.windup>0){c.setLineDash([5,5]);A.line(c,[[e.x,e.y-25],[e.targetX,e.targetY-25]],'#9df9d8',3);c.setLineDash([]);}
    }
    const entities=w.resources.filter(r=>r.x>cam.x-120&&r.x<cam.x+1400&&r.y>cam.y-100&&r.y<cam.y+1000).map(r=>({y:r.y,draw:()=>{
      const obscures=r.type==='wood'&&r.remaining>0&&[w.player,...w.enemies.filter(e=>e.type==='brineback'||e.windup>0)].some(e=>Math.abs(e.x-r.x)<(e.type==='brineback'?82:38)&&e.y<r.y+8&&e.y>r.y-130);
      c.save();if(obscures)c.globalAlpha=.38;A[r.type==='wood'?'tree':r.type==='stone'?'rock':r.type==='reed'?'reeds':r.type](c,r,t);c.restore();
    }}));
    entities.push({y:EW.C.beacon.y,draw:()=>A.beacon(c,w,t)});
    for(const s of w.structures)if(s.hp>0)entities.push({y:s.y,draw:()=>A.structure(c,s,t)});
    for(const e of w.enemies)entities.push({y:e.y,draw:()=>A.enemy(c,e,t)});
    entities.push({y:w.player.y,draw:()=>A.keeper(c,w.player,t)});entities.sort((a,b)=>a.y-b.y).forEach(e=>e.draw());
    for(const p of w.particles){c.globalAlpha=EW.clamp(p.life/p.max,0,1);A.ellipse(c,p.x,p.y,p.size,p.size,p.color);}c.globalAlpha=1;
    c.restore();
    this.drawNightLighting(w,cam,n);
    // Wind-driven fog, translucent rain and fireflies share the world, not a separate illustration.
    for(let k=0;k<4;k++){const yy=(k*227+t*7)%1000-100,xx=Math.sin(k*4+t*.045)*230;const fog=c.createRadialGradient(560+xx,yy,0,560+xx,yy,600);fog.addColorStop(0,`rgba(151,188,179,${.004+n*.006})`);fog.addColorStop(1,'rgba(151,188,179,0)');c.save();c.translate(0,yy);c.scale(1,.12);c.translate(0,-yy);c.fillStyle=fog;c.fillRect(-100,yy-600,1500,1200);c.restore();}
    if(n>.3)for(let k=0;k<58;k++){const x=(k*137+t*36)%1400-80,y=(k*211+t*320)%900-40;A.line(c,[[x,y],[x-5,y+13]],'#b2d9cb15',1);}
    for(let k=0;k<17;k++){const x=(k*163+Math.sin(t*.5+k)*16-cam.x*.12)%1280,y=(k*137+Math.cos(t*.6+k)*19-cam.y*.12)%800;A.ellipse(c,x,y,1.4,1.4,`rgba(226,235,162,${(.4+Math.sin(t+k)*.3)*(n+.2)})`);}
    const vignette=c.createRadialGradient(640,390,220,640,400,780);vignette.addColorStop(0,'#061d2400');vignette.addColorStop(1,'#06192480');c.fillStyle=vignette;c.fillRect(0,0,1280,800);
    c.save();c.translate(-cam.x,-cam.y);
    for(const e of w.enemies){
      if(e.x<cam.x-60||e.x>cam.x+1340||e.y<cam.y||e.y>cam.y+850)continue;
      const label=e.type==='brineback'?(e.windup>0?'CRUSH INCOMING • DODGE OUT':e.recovery>0?'SHELL OPEN • STRIKE!':'THE BRINEBACK • ARMOURED'):e.stun>1?'SNARED':e.windup>0?(e.type==='hound'?'DODGE!':e.type==='moth'&&e.feeding?'DRAINING LIGHT':'STRIKE!'):e.repel>0?'HELD BACK BY LIGHT':e.type==='hound'?'BRINE HOUND':e.type==='moth'?'WICK MOTH':'SHORE CRAB';
      const tag=this.tag(c,e.x,e.y-(e.type==='brineback'?137:e.type==='crab'?84:96),label,e.type==='moth'?'#a2ffdd':'#ffc4a2');
      const bar=e.type==='brineback'?125:52;c.fillStyle='#0b202b';c.fillRect(tag.x-bar/2,tag.y+13,bar,5);c.fillStyle=e.type==='moth'?'#8ff4d3':'#f19b75';c.fillRect(tag.x-bar/2,tag.y+13,bar*EW.clamp(e.hp/e.maxHp,0,1),5);
    }
    for(const s of w.structures)if(s.hp>0){
      if(s.type==='fire'||s.type==='lantern'){this.tag(c,s.x,s.y+31,`${s.soaked?'FLOODED HEARTH':s.type==='fire'?'HEARTH':'SALT WARD'}  ${Math.ceil(s.fuel)}s`,s.fuel<20?'#ff9c79':'#f6df9d');}
      if(s.hp<s.maxHp){c.fillStyle='#152f36';c.fillRect(s.x-28,s.y+12,56,5);c.fillStyle=s.hitFlash>0?'#ffdfad':'#f19b75';c.fillRect(s.x-28,s.y+12,56*Math.max(0,s.hp/s.maxHp),5);}
    }
    for(const text of w.texts){c.globalAlpha=Math.min(1,text.life);c.font='bold 14px Georgia';c.textAlign='center';c.fillStyle='#173b3d';c.fillText(text.text,text.x+1,text.y+1);c.fillStyle=text.color;c.fillText(text.text,text.x,text.y);}c.globalAlpha=1;
    if(app.buildRecipe){const p=app.worldPointer(),valid=EW.canPlace(w,app.buildRecipe.id,p.x,p.y);A.ellipse(c,p.x,p.y,44,22,valid?'#b9e3a633':'#eb846233',valid?'#d2e8a1':'#f19b7b');A.structure(c,{type:app.buildRecipe.id,x:p.x,y:p.y,fuel:90},t,true);if(app.buildRecipe.id==='wall'){c.fillStyle='#b7dba821';c.fillRect(p.x-125,p.y-190,250,200);c.strokeStyle='#d1dfaa';c.strokeRect(p.x-125,p.y-190,250,200);this.tag(c,p.x,p.y-200,'DRY SHELTER • NORTH OF WALL');}}
    const resource=EW.nearestResource(w);if(resource&&!app.buildRecipe){A.ellipse(c,resource.x,resource.y+2,30,12,null,'#ffe4ab');this.tag(c,resource.x,resource.y+28,'E  '+resource.type.toUpperCase()+'  '+resource.remaining);}
    const camp=EW.campTarget(w);if(camp)this.tag(c,camp.x,camp.y+52,EW.campHint(w,camp));
    c.restore();
    if(app.hurtFlash>0){c.strokeStyle=`rgba(255,100,60,${app.hurtFlash*2})`;c.lineWidth=12;c.strokeRect(6,6,1268,788);}
    EW.drawHUD(c,app,t);
  }
  drawNightLighting(w,cam,n){
    const c=this.c,A=EW.Art;
    // Light removes darkness instead of whitening every surface under a screen blend.
    const mask=this.nightMask.getContext('2d');mask.clearRect(0,0,1280,800);mask.globalCompositeOperation='source-over';mask.fillStyle=`rgba(6,16,40,${n*.57})`;mask.fillRect(0,0,1280,800);mask.globalCompositeOperation='destination-out';
    const clearLight=(x,y,r,strength)=>{const g=mask.createRadialGradient(x-cam.x,y-cam.y,r*.12,x-cam.x,y-cam.y,r);g.addColorStop(0,`rgba(0,0,0,${strength})`);g.addColorStop(.48,`rgba(0,0,0,${strength*.86})`);g.addColorStop(1,'rgba(0,0,0,0)');mask.fillStyle=g;mask.fillRect(x-cam.x-r,y-cam.y-r,r*2,r*2);};
    for(const s of w.structures)if(EW.isLit(s))clearLight(s.x,s.y-20,s.type==='fire'?235:180,.98);
    clearLight(w.player.x,w.player.y-20,135,.85);if(w.beaconLevel)clearLight(1290,1000,230,.85);mask.globalCompositeOperation='source-over';c.drawImage(this.nightMask,0,0);
    c.save();c.globalCompositeOperation='screen';
    const light=(x,y,r,alpha)=>A.glow(c,x-cam.x,y-cam.y,r,`rgba(246,176,75,${alpha})`);
    for(const s of w.structures)if(EW.isLit(s))light(s.x,s.y-20,125,n*.09+.025);
    light(w.player.x-28*(Math.cos(w.player.angle)<0?-1:1),w.player.y-9,55,n*.08+.015);if(w.beaconLevel)light(1290,930,100,n*.10+.025);c.restore();
  }
  tag(c,x,y,text,color='#f1dfb4'){
    c.font='bold 12px monospace';const width=c.measureText(text).width+18,p=this.tagPlayer,cam=this.tagCamera,anchor={x,y};
    if(x+width/2<cam.x||x-width/2>cam.x+1280||y<cam.y-20||y>cam.y+800)return{x,y};
    const overlaps=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
    const player={x:p.x-39,y:p.y-92,w:78,h:109};
    const candidates=[[0,0],[0,-30],[0,30],[-width*.6,0],[width*.6,0],[0,-60],[0,60],[-width,0],[width,0]];
    let best=null,bestCost=Infinity;
    for(const [dx,dy]of candidates){
      const xx=EW.clamp(anchor.x+dx,cam.x+width/2+8,cam.x+1272-width/2),yy=EW.clamp(anchor.y+dy,cam.y+104,cam.y+635),rect={x:xx-width/2-3,y:yy-16,w:width+6,h:40};
      const crowded=(this.tags||[]).filter(r=>overlaps(rect,r)).length,coverKeeper=overlaps(rect,player);
      const behindObjective=xx-width/2<cam.x+255&&yy<cam.y+240;
      const coverCreature=this.tagActors.some(r=>overlaps(rect,r));
      const cost=crowded*800+(coverKeeper?2000:0)+(coverCreature?1100:0)+(behindObjective?800:0)+Math.hypot(xx-anchor.x,yy-anchor.y);
      if(cost<bestCost){best={x:xx,y:yy,rect};bestCost=cost;}
    }
    x=best.x;y=best.y;this.tags.push(best.rect);
    if(Math.hypot(x-anchor.x,y-anchor.y)>14)EW.Art.line(c,[[anchor.x,anchor.y+9],[x,y+9]],'#a7b58a88',1);
    c.fillStyle='#102b34f2';c.fillRect(x-width/2,y-14,width,23);c.strokeStyle='#a7b58a88';c.strokeRect(x-width/2,y-14,width,23);c.textAlign='center';c.fillStyle=color;c.fillText(text,x,y+2);
    return{x,y};
  }
};
