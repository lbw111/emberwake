'use strict';
EW.Art = {
  poly(c,points,fill,stroke,width=1) { c.beginPath();points.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();} },
  ellipse(c,x,y,rx,ry,fill,stroke) {c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke();}},
  line(c,points,color,width=2){c.beginPath();points.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke();},
  shadow(c,x,y,r=25){this.ellipse(c,x+5,y+5,r,r*.35,'#0b22294f');},
  glow(c,x,y,r,color) {const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'#ffc86b00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);},
  tree(c,r,t) {
    const x=r.x,y=r.y,s=1+Math.sin(r.seed)*.15,lean=Math.sin(t*1.5+r.seed)*1.7+(r.shake?Math.sin(t*55)*6:0);
    this.shadow(c,x,y,37);c.save();c.translate(x,y);c.scale(s,s);
    if(!r.remaining){this.poly(c,[[-12,0],[-10,-15],[8,-17],[13,0]],'#77634b','#283f3c');this.ellipse(c,0,-16,9,4,'#b49a6c');c.restore();return;}
    this.poly(c,[[-9,1],[-5,-79],[2,-106],[7,-57],[10,2]],'#756e4c','#2a433b',2);
    this.line(c,[[0,-25],[-23,-51],[-30,-71]],'#887e54',4);this.line(c,[[3,-43],[28,-65],[31,-83]],'#887e54',4);
    for(let k=0;k<4;k++){const h=-29-k*22,spread=43-k*7;this.poly(c,[[-spread+lean,h],[-spread*.65+lean,h-15],[-15+lean,h-25],[lean,h-43],[18+lean,h-25],[spread+lean,h-10],[spread*.7+lean,h+1],[10+lean,h-4],[-10+lean,h+6]],['#345b4c','#3a6653','#46755b','#548566'][k],'#254b42',1.5);this.line(c,[[-spread*.65+lean,h-9],[lean,h-22],[spread*.65+lean,h-9]],'#91a46a66',1.5);}
    for(let k=0;k<4;k++){
      const h=-29-k*22,spread=43-k*7;
      for(let q=0;q<10;q++){const xx=(Math.sin(q*13+r.seed+k)*.85)*spread,yy=h-8-Math.cos(q*7)*5;this.line(c,[[xx,yy],[xx-3,yy+5]],q%3?'#91ac7455':'#b9c58a90',1.2);}
      this.line(c,[[-spread*.75+lean,h-1],[-spread*.4+lean,h+3]],'#1f493b70',3);
    }
    this.line(c,[[-7,1],[-3,-30],[-1,-47]],'#c1a27199',2);this.line(c,[[-7,2],[-18,9]],'#536951',3);this.line(c,[[8,1],[18,6]],'#536951',3);
    c.restore();
  },
  rock(c,r) {const x=r.x,y=r.y;this.shadow(c,x,y,26);if(!r.remaining){this.ellipse(c,x,y,13,5,'#72857a');return;}
    this.poly(c,[[x-26,y-5],[x-20,y-29],[x-3,y-45],[x+20,y-34],[x+30,y-7],[x+12,y+5]],'#728e89','#345452',2);
    this.poly(c,[[x-20,y-29],[x-3,y-45],[x+20,y-34],[x+5,y-21]],'#a7b9a8');
    this.poly(c,[[x+5,y-21],[x+20,y-34],[x+30,y-7],[x+12,y+5]],'#526f70');
    this.line(c,[[x-17,y-20],[x+5,y-21],[x+10,y-3]],'#d6d9bb88');this.line(c,[[x-9,y-35],[x-2,y-28]],'#e3e3bb',2);
  },
  reeds(c,r,t) {this.shadow(c,r.x,r.y,22);const n=r.remaining?9:3;for(let k=0;k<n;k++){const x=r.x+(k-4)*5,y=r.y+Math.sin(k*3)*6,h=r.remaining?28+(Math.sin(k+r.seed)+1)*17:8,bend=Math.sin(t*2+k)*4;this.line(c,[[x,y],[x-3+bend,y-h*.55],[x+bend,y-h]],'#899d64',2);if(r.remaining){this.line(c,[[x+bend,y-h],[x+bend+1,y-h-9]],'#d8c18a',4);this.line(c,[[x-1,y-15],[x+10+bend,y-28]],'#adb77d',2);}}},
  fruit(c,r,t) {this.shadow(c,r.x,r.y,24);for(let k=0;k<6;k++){const a=k*2.4,x=r.x+Math.cos(a)*15,y=r.y+Math.sin(a)*9;this.poly(c,[[x,y],[x-12,y-16],[x-4,y-29],[x+8,y-14]],'#62816a','#365748');}
    if(r.remaining)for(let k=0;k<r.remaining+2;k++){const a=k*2.4,x=r.x+Math.cos(a)*16,y=r.y-13+Math.sin(a)*8;this.ellipse(c,x,y,6,8,'#d88054','#714e38');this.line(c,[[x-2,y-4],[x-1,y]],'#ffd19a',2);}},
  salt(c,r,t) {this.shadow(c,r.x,r.y,22);if(!r.remaining)return;this.glow(c,r.x,r.y-14,44,'#80e9d530');for(let k=0;k<4;k++){const x=r.x+(k-1.5)*10,y=r.y+Math.sin(k)*6,h=20+(k%2)*15;this.poly(c,[[x-7,y],[x-8,y-h],[x,y-h-10],[x+8,y-h],[x+6,y]],'#7dc8bc','#c0f3d2');this.poly(c,[[x,y-h-10],[x+8,y-h],[x+6,y],[x,y-4]],'#4f9297');}},
  beacon(c,w,t) {const x=EW.C.beacon.x,y=EW.C.beacon.y,l=w.beaconLevel;
    this.shadow(c,x,y,65);this.ellipse(c,x,y+7,64,26,'#536960','#a5a68a');
    for(let k=0;k<3;k++)this.poly(c,[[x-48+k*8,y-k*9],[x+48-k*8,y-k*9],[x+48-k*8,y+8-k*9],[x-48+k*8,y+8-k*9]],['#8d967d','#9da38a','#b4b79a'][k],'#53695f');
    const g=c.createLinearGradient(x-30,0,x+30,0);g.addColorStop(0,'#617870');g.addColorStop(.35,'#b8b89a');g.addColorStop(.65,'#a7af92');g.addColorStop(1,'#54706c');
    this.poly(c,[[x-32,y-15],[x-22,y-135],[x+22,y-135],[x+32,y-15]],g,'#345552',2);
    for(let k=0;k<6;k++){const yy=y-28-k*18;this.line(c,[[x-28+k,yy],[x+28-k,yy]],'#61786b',1);this.line(c,[[x+(k%2?8:-10),yy],[x+(k%2?8:-10),yy-17]],'#697d6d',1);}
    this.poly(c,[[x-11,y-15],[x-10,y-49],[x,y-59],[x+11,y-49],[x+12,y-15]],'#263f40','#d6c49a',2);
    this.poly(c,[[x-37,y-136],[x-30,y-145],[x+30,y-145],[x+37,y-136],[x+34,y-126],[x-34,y-126]],'#8c9b86','#344f49',2);
    this.poly(c,[[x-24,y-146],[x-22,y-184],[x+22,y-184],[x+24,y-146]],l>0?'#bfa36a':'#28474b','#c7b58a',3);
    if(l>0){this.glow(c,x,y-164,75+l*22,'#ffd78760');this.ellipse(c,x,y-164,7+l*3,17,'#ffe6a5');}
    for(const xx of [-23,0,23])this.line(c,[[x+xx,y-146],[x+xx*.9,y-185]],'#3f5146',3);
    this.poly(c,[[x-33,y-185],[x,y-207],[x+33,y-185]],'#496e69','#c0b387',2);this.line(c,[[x,y-207],[x,y-224]],'#a8a786',3);
    this.poly(c,[[x,y-224],[x+26,y-217+Math.sin(t*3)*3],[x,y-211]],'#bf6650');
    if(l===3){c.save();c.globalCompositeOperation='screen';const a=t*.17;c.translate(x,y-164);c.rotate(a);const beam=c.createLinearGradient(0,0,650,0);beam.addColorStop(0,'#ffe8a54d');beam.addColorStop(1,'#ffe8a500');this.poly(c,[[0,0],[650,-150],[650,150]],beam);c.restore();}
    c.font='11px Georgia';c.fillStyle='#e0d8b2';c.textAlign='center';c.fillText('THE LAST LIGHT',x,y+33);
  },
  structure(c,s,t,ghost=false) {c.save();c.translate(s.x,s.y);if(ghost)c.globalAlpha=.55;this.shadow(c,0,0,s.type==='wall'?49:30);
    if(s.type==='fire'){
      this.ellipse(c,0,0,33,14,'#334641');for(let k=0;k<9;k++){const a=k/9*Math.PI*2;this.ellipse(c,Math.cos(a)*29,Math.sin(a)*11,7,5,'#899285','#bec0a2');}
      this.line(c,[[-19,-3],[18,3]],'#785b40',8);this.line(c,[[-15,4],[15,-6]],'#a57c4d',7);
      if((s.fuel>0&&!s.soaked)||ghost){this.glow(c,0,-12,58,'#ffb94a75');for(let k=0;k<3;k++){const x=(k-1)*11,h=28+Math.sin(t*12+k)*7;this.poly(c,[[x-10,0],[x-8,-h*.4],[x+Math.sin(t*7+k)*4,-h],[x+9,-h*.35],[x+9,0]],k===1?'#ffe5a0':'#ef9a4f');}this.ellipse(c,0,-6,8,8,'#fff0b6');for(let q=0;q<7;q++){const age=(t*.7+q*.14)%1;this.ellipse(c,Math.sin(q*7+t)*11*(1+age),-18-age*55,1.7*(1-age),1.7*(1-age),'#ffdd9d');}}
    }
    if(s.type==='wall') {for(let k=0;k<6;k++){const x=(k-2.5)*14;this.poly(c,[[x-6,5],[x-6,-40-(k%2)*7],[x,-49-(k%2)*7],[x+6,-41-(k%2)*7],[x+6,4]],k%2?'#937c58':'#ad9568','#4e5644',2);this.line(c,[[x-2,-32],[x-1,0]],'#d4b98477');}this.line(c,[[-44,-28],[44,-28]],'#d6be88',3);this.line(c,[[-44,-8],[44,-8]],'#665e45',5);}
    if(s.type==='trap'){this.ellipse(c,0,0,28,12,'#77895a66','#c5c38a');for(let k=0;k<6;k++){const x=(k-2.5)*9;this.line(c,[[x,-9],[x,10]],'#bdc08b',1);this.line(c,[[-25,k*4-10],[25,k*4-10]],'#bdc08b',1);}this.line(c,[[-23,4],[-29,-20],[-24,-26]],'#aa9468',3);}
    if(s.type==='lantern'){this.line(c,[[0,0],[0,-65],[14,-65],[14,-53]],'#c1c39b',4);if(s.fuel>0||ghost)this.glow(c,14,-41,52,'#64e9cb70');this.poly(c,[[5,-52],[23,-52],[25,-31],[3,-31]],s.fuel>0||ghost?'#a9ffe0':'#355961','#d8dfba',2);this.line(c,[[10,-51],[10,-32]],'#5d7460',2);this.line(c,[[19,-51],[19,-32]],'#5d7460',2);}
    c.restore();
  },
  keeper(c,p,t){const x=p.x,y=p.y,bob=Math.sin(p.step)*2;this.shadow(c,x,y,24);c.save();c.translate(x,y+bob);c.scale(1.12,1.12);
    if(p.invulnerable>0&&Math.floor(t*18)%2)c.globalAlpha=.55;
    this.line(c,[[-7,-3],[-8+Math.sin(p.step)*4,7]],'#172e35',7);this.line(c,[[7,-3],[8-Math.sin(p.step)*4,7]],'#172e35',7);
    this.poly(c,[[-13,-36],[-20,-5],[-9,2],[0,-2],[11,3],[19,-5],[11,-37]],'#df6045','#ffd49b',1.5);
    this.poly(c,[[-13,-36],[-7,-12],[-13,-5],[-20,-5]],'#db7f5c');this.line(c,[[1,-32],[2,-9]],'#edb07a',2);
    this.ellipse(c,0,-42,13,14,'#d0ac7d','#3d4740');this.poly(c,[[-20,-43],[-13,-54],[0,-60],[13,-54],[20,-43]],'#d4b67b','#555b45',2);this.ellipse(c,0,-42,21,5,'#ac9569','#665d47');
    this.line(c,[[3,-39],[7,-39]],'#263b3c',2);this.poly(c,[[9,-31],[26,-27+Math.sin(t*4)*3],[20,-20],[7,-25]],'#e7b574');
    const a=p.angle,handX=Math.cos(a)*18,handY=-22+Math.sin(a)*10;
    this.line(c,[[7,-29],[handX,handY]],'#d5ac79',5);
    const reach=p.attack>0?32:12,tipX=handX+Math.cos(a)*(42+reach),tipY=handY+Math.sin(a)*(42+reach);
    this.line(c,[[handX-Math.cos(a)*18,handY-Math.sin(a)*18],[tipX,tipY]],'#c4ae79',3);
    c.save();c.translate(tipX,tipY);c.rotate(a);this.poly(c,[[-8,-5],[12,0],[-8,5]],'#cbe1d2','#5e8b83');c.restore();
    if(p.attack>.15){c.beginPath();c.arc(0,-15,77,a-1,a+1);c.strokeStyle='#ffedbb';c.lineWidth=5;c.stroke();c.beginPath();c.arc(0,-15,85,a-.65,a+.7);c.strokeStyle='#ffd59980';c.lineWidth=2;c.stroke();}
    this.line(c,[[-12,-26],[-23,-18]],'#d5ac79',5);this.glow(c,-23,-11,25,'#ffd98560');this.poly(c,[[-28,-18],[-18,-18],[-17,-5],[-29,-5]],'#ffd494','#79684c',2);
    c.restore();
  },
  enemy(c,e,t) {const x=e.x,y=e.y;this.shadow(c,x,y,e.type==='moth'?24:32);c.save();c.translate(x,y);c.scale(1.12,1.12);if(e.hitFlash>0){c.shadowColor='#fff3cd';c.shadowBlur=13;}
    if(e.windup>0&&e.type!=='brineback'){this.ellipse(c,0,3,e.type==='hound'?62:43,24,'#ec785b22','#ff9775');}
    if(e.type==='brineback'){EW.drawBrineback(c,e,t);}
    else if(e.type==='crab'){
      for(const side of [-1,1])for(let k=0;k<3;k++){const yy=k*7-10;this.line(c,[[side*15,yy-8],[side*(30+Math.sin(t*8+k)*3),yy],[side*36,yy+9]],'#72918a',4);}
      this.poly(c,[[-24,-10],[-20,-27],[-8,-38],[14,-35],[26,-19],[23,-4],[5,3],[-16,0]],'#b87945','#f1d59c',2);
      this.poly(c,[[-20,-27],[-8,-38],[14,-35],[4,-19]],'#d9aa6b');this.line(c,[[-4,-30],[5,-18],[18,-13]],'#ffe2a8',2);
      for(const side of [-1,1]){this.line(c,[[side*16,-8],[side*29,-17]],'#9bad91',5);this.poly(c,[[side*27,-17],[side*40,-25],[side*41,-12],[side*31,-7]],'#b6b99a','#416b67');this.ellipse(c,side*8,-10,3,3,'#ffbe80');}
    } else if(e.type==='hound') {
      const flip=Math.cos(e.angle)<0?-1:1;c.scale(flip,1);const bob=Math.sin(t*9+e.seed)*3;
      for(const k of [-1,1]){this.line(c,[[-16,k*3-9],[-24+k*4,8],[-31+k*6,15]],'#80a79d',4);this.line(c,[[15,k*2-9],[22+k*5,5],[30+k*6,12]],'#a3beb0',3);}
      this.poly(c,[[-26,-13],[-22,-31],[-6,-40],[7,-31],[20,-33],[30,-24],[38,-21],[35,-12],[20,-9],[7,-8],[-9,-5]],'#345e87','#a8d7e3',2.5);
      for(let k=0;k<6;k++)this.poly(c,[[-25+k*6,-23],[-34+k*7,-49-(k%2)*7+bob],[-13+k*5,-28]],'#497eaa','#bddee7');
      this.poly(c,[[18,-31],[20,-47],[27,-32]],'#c5deeb');this.line(c,[[25,-24],[31,-24]],'#ff784e',4);this.line(c,[[30,-13],[36,-16]],'#fff0c8',3);
      this.line(c,[[-24,-17],[-39,-23],[-47,-36]],'#67998b',5);
    } else {
      const flap=Math.sin(t*14+e.seed)*9;for(const side of [-1,1]){this.poly(c,[[0,-24],[side*22,-54-flap],[side*45,-31],[side*26,-9],[side*40,7],[side*11,3]],'#369daab8','#a5ffdf',2);this.ellipse(c,side*25,-26,7,10,'#e1ffc5');}
      this.glow(c,0,-23,26,'#cbf5bd75');this.ellipse(c,0,-23,5,18,'#c5e2b8');this.line(c,[[0,-40],[-9,-50]],'#cedfb5',1);this.line(c,[[0,-40],[9,-50]],'#cedfb5',1);
    }
    if(e.stun>1){c.strokeStyle='#d5df97';c.beginPath();c.ellipse(0,3,30,10,0,0,Math.PI*2);c.stroke();}
    c.restore();
  },
  icon(c,id,x,y,scale=.5){c.save();c.translate(x,y);c.scale(scale,scale);if(id==='wood'){this.line(c,[[-17,10],[15,-15]],'#c7a274',11);this.line(c,[[-14,7],[18,-18]],'#e0c08b',3);this.ellipse(c,-17,10,6,5,'#f0d5a0');}else if(id==='stone')this.rock(c,{x:0,y:13,remaining:1});else if(id==='reed')this.reeds(c,{x:0,y:16,remaining:3,seed:1},0);else if(id==='fruit')this.fruit(c,{x:0,y:10,remaining:2},0);else if(id==='salt')this.salt(c,{x:0,y:14,remaining:1},0);else if(id==='meal'){this.ellipse(c,0,8,22,10,'#c9955e');this.ellipse(c,0,2,24,10,'#ecc48b');this.ellipse(c,0,1,18,7,'#bd7046');this.line(c,[[-8,-8],[-12,-19],[-8,-28]],'#eedcb2',2);this.line(c,[[7,-8],[3,-19],[7,-28]],'#eedcb2',2);}c.restore();}
};
