'use strict';
// Original articulated illustrations. All coordinates are relative to the feet;
// artwork never changes the simulation's collision or attack radii.
EW.ActorArt = {
  paths: new Map(),
  poses: new WeakMap(),
  motion(e,t){
    const pose=this.poses.get(e)||{x:e.x,y:e.y,time:t,phase:e.seed,amount:0};
    const dt=Math.max(.001,t-pose.time),distance=Math.hypot(e.x-pose.x,e.y-pose.y);
    pose.phase+=Math.min(distance,12)*.13;
    pose.amount+=(Math.min(1,distance/dt/60)-pose.amount)*Math.min(1,dt*12);
    pose.x=e.x;pose.y=e.y;pose.time=t;this.poses.set(e,pose);return pose;
  },
  path(c, d, fill, stroke='#142d35', width=1.25) {
    let path=this.paths.get(d);
    if(!path){path=new Path2D(d);if(this.paths.size<512)this.paths.set(d,path);}
    c.lineCap='round';c.lineJoin='round';
    if(fill){c.fillStyle=fill;c.fill(path);}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(path);}
  },
  shade(c,x,y,xx,yy,colors){
    const g=c.createLinearGradient(x,y,xx,yy);
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g;
  },
  oval(c,x,y,rx,ry,fill,stroke,width=1){
    c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);
    if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
  },
  barnacle(c,x,y,r){
    this.oval(c,x,y,r,r*.76,'#90a49b','#253f49',.7);
    this.oval(c,x-.3,y-r*.16,r*.71,r*.52,'#cbd3bb','#e3dfbd',.6);
    this.oval(c,x+.3,y-r*.12,r*.31,r*.27,'#34535a');
    this.path(c,`M${x-r*.63} ${y}l${r*.25} ${r*.32}m${r*.68} ${-r*.61}l${r*.1} ${r*.5}`,null,'#718c89',.6);
  },
  keeper(c,p,t){
    EW.Art.shadow(c,p.x,p.y,23);
    const facing=Math.cos(p.angle)<0?-1:1,gait=Math.sin(p.step),bob=Math.abs(Math.cos(p.step))*1.2;
    c.save();c.translate(p.x,p.y-bob);c.scale(1.12,1.12);
    if(p.invulnerable>0&&Math.floor(t*18)%2)c.globalAlpha=.55;
    c.save();c.scale(facing,1);
    // Each boot articulates independently beneath the split oilskin coat.
    for(const side of [-1,1]){
      c.save();c.translate(side*6,side*gait*3.5);
      this.path(c,'M-5-19 Q-8-9-5 2 L-6 8 Q1 12 10 9 Q12 6 6 3 L7-14Z',this.shade(c,-5,-8,8,5,['#60837c','#294954','#1b303c']));
      this.path(c,'M-5 1 Q1 3 6 1 L6 4 Q15 7 10 10 L-6 9Z','#2d363c','#152c34',1.2);
      this.path(c,'M-4 3 L5 4 M-5 8 Q3 10 11 8',null,'#b1a488',.9);c.restore();
    }
    const flutter=Math.sin(t*3.5)*2+gait*1.2;
    c.save();c.rotate(flutter*.012);
    this.path(c,'M-13-45 C-25-39-22-19-27-7 Q-18 0-8-6 L-2-35Z',this.shade(c,-25,-35,-5,-5,['#e7ac6c','#a44c3a','#5a3840']));
    this.path(c,'M-21-30 Q-22-17-25-9 M-17-21 L-18-8',null,'#f0bd7880',1);c.restore();
    // Canvas pack, rolled chart, leather webbing and a little brass tide compass.
    this.path(c,'M-17-46 Q-25-47-27-35 L-25-17 Q-21-12-15-17 L-10-36Z',this.shade(c,-27,-40,-14,-16,['#a4a289','#5a726d','#354f53']));
    this.path(c,'M-27-34 L-15-33 M-23-43 L-22-17',null,'#dbc18e',2);
    this.path(c,'M-28-44 L-30-23 Q-27-19-25-23 L-23-44Z','#dfca96','#675b49');
    this.oval(c,-25,-44,3.5,2.3,'#f4deb0','#8c7955');
    // Fitted torso and a split weighted hem give the figure a readable waist.
    this.path(c,'M-11-47 Q1-53 12-44 Q17-33 15-26 L20-9 Q16-3 8-2 L1-9 Q-4-2-16-5 Q-13-22-17-34Z',this.shade(c,-15,-42,19,-6,['#ffb17b','#d8694b','#a73f38','#67333a']),'#352f36',1.5);
    this.path(c,'M-9-43 Q-13-28-11-14 L-15-7 Q-8-6-3-11 L-3-38Z','#e88b5e',null);
    this.path(c,'M4-37 Q1-27 6-13 L13-7 Q10-18 11-30Z','#a44237',null);
    this.path(c,'M-7-35 L-8-17 M-9-10 L-13-8 M5-14 L13-8 M4-34 L5-23',null,'#ffbf8188',1);
    this.path(c,'M-13-23 Q1-19 15-23 L16-19 Q1-15-13-19Z','#51403b','#2d3237',.8);
    this.path(c,'M-1-23 L5-23 L5-17 L-1-17Z','#c89c57','#f0d28d',.8);
    this.path(c,'M-7-45 Q-3-29 10-19',null,'#ead3a5',2.4);
    this.path(c,'M10-25 Q18-27 19-22 L20-14 Q16-11 11-14Z','#7a553f','#b7966a');
    this.oval(c,15,-21,1.1,1.1,'#edcb82');
    // A high collar, ivory scarf and sculpted storm hood frame the face.
    this.path(c,'M-13-48 Q-4-56 12-48 L14-39 Q2-35-12-41Z',this.shade(c,-9,-49,11,-38,['#e3bd81','#f5dfad','#ab8057']));
    this.path(c,'M-4-40 Q4-35 9-30 L13-19 L7-22 Q9-30-1-35Z','#e9c895','#ac7d56',.8);
    this.path(c,'M-14-53 Q-19-64-9-72 L1-77 Q10-73 13-66 L18-58 L11-53 L5-45 L-10-47Z',this.shade(c,-14,-67,14,-48,['#ffbd7a','#dc8055','#994639']),'#3c3439',1.5);
    this.path(c,'M-10-56 Q-12-65-3-68 Q6-68 13-60 L10-48 Q3-44-5-49Z','#493f3b','#f4bf80',1.3);
    this.path(c,'M-5-61 Q3-67 10-60 L11-55 L14-52 L10-50 Q9-44 3-45 L-4-50Z',this.shade(c,-5,-59,12,-45,['#e4ae7c','#fbd7a0','#bd7d5e']),'#60493e',.8);
    this.path(c,'M-7-60 Q-2-69 6-63 L11-60 L5-61 L1-57 L-3-59 L-5-53Z','#493d36',null);
    this.path(c,'M3-56 Q6-58 9-56 M6-48 L9-49',null,'#674c42',.8);
    this.oval(c,7,-54.7,1.1,1.5,'#24343a');this.oval(c,7.2,-55.2,.35,.45,'#fff1cb');
    this.path(c,'M-11-65 Q-5-74 5-70 M-15-56 Q-15-48-10-46',null,'#ffce9288',1.2);
    this.path(c,'M-12-45 Q-7-48-4-42 M8-42 L12-44',null,'#fff0bd',1.2);
    // Hanging lamp swings from a real hand, with a separated handle and cage.
    c.save();c.translate(-19,-31);c.rotate(Math.sin(p.step)*.07);
    this.path(c,'M5-10 Q-3-12-6 1 L-7 8 Q-4 12-1 8 L3 0 L9-4Z',this.shade(c,-5,-7,7,7,['#eaa16b','#b85642']));
    this.path(c,'M-7 5 Q-11 9-7 12 Q-2 13-1 8Z','#e8bb87','#704d3d',.8);
    this.path(c,'M-8 18 L-9 13 Q-9 9-6 10 Q-2 10-3 15 L-3 18',null,'#d7b56d',1.7);
    EW.Art.glow(c,-6,26,25,'#ffbf564c');
    this.path(c,'M-13 19 Q-6 15 1 19 L0 32 Q-6 36-12 32Z',this.shade(c,-12,20,0,30,['#a96c39','#ffdb89','#b87d43']),'#59473a',1);
    this.path(c,'M-10 21 L-2 21 L-3 30 L-10 30Z','#ffe9a9','#9f7f4c',.6);
    this.path(c,'M-6 21 L-6 30 M-13 19 L1 19 M-12 33 L0 33',null,'#77553b',1.2);
    this.oval(c,-6,26,1.7,3.2,'#fff9d7');c.restore();c.restore();
    // Spear remains in aim space while the body turns. The thrust reads at a glance.
    const a=p.angle,thrust=p.attack>0?Math.sin(p.attack/.34*Math.PI)*24:0,hx=Math.cos(a)*15,hy=-31+Math.sin(a)*7;
    this.path(c,`M${facing*10} -39 Q${facing*20} -35 ${hx} ${hy}`,null,'#422f32',8);
    this.path(c,`M${facing*10} -40 Q${facing*20} -36 ${hx} ${hy-1}`,null,'#dd855b',5);
    this.oval(c,hx,hy,3.7,3.2,'#e7bd86','#714f3d');
    c.save();c.translate(hx,hy);c.rotate(a);
    this.path(c,`M-20 0 L${48+thrust} 0`,null,'#3e3936',4);
    this.path(c,`M-20 -1 L${48+thrust} -1`,null,'#c0a173',2);
    for(let k=0;k<4;k++)this.path(c,`M${3+k*3} -2 L${1+k*3} 2`,null,'#ede0b1',.8);
    c.translate(48+thrust,0);
    this.path(c,'M-4-4 Q7-4 17 0 Q7 6-4 4 L0 0Z',this.shade(c,0,-5,0,5,['#f1edcd','#a0ccc7','#456f7c']),'#537482',.7);
    this.path(c,'M-2 0 L15 0',null,'#eaffdc',.7);c.restore();
    if(p.attack>.14){c.beginPath();c.arc(0,-17,80,a-.8,a+.8);c.strokeStyle='#ffe2a5bd';c.lineWidth=3;c.stroke();}
    c.restore();
  },
  crab(c,e,t,motion={phase:t*7+e.seed,amount:1}){
    const step=motion.phase,coil=e.windup>0?Math.sin(e.windup*4)*4:0;
    for(const side of [-1,1])for(let k=0;k<3;k++){
      c.save();c.scale(side,1);c.translate(0,k*7-5);c.rotate(Math.sin(step+k)*.06*motion.amount);
      this.path(c,'M14-15 Q25-19 29-9 L39 5 L34 3 L24-6 L15-6Z',this.shade(c,17,-15,38,4,['#a3b7a0','#607a77','#2b4c58']),'#233f49',1);
      this.path(c,'M19-13 L28-10 L35 0',null,'#d3d8b4',1);this.oval(c,27,-9,2.6,2.6,'#5a7471','#abc2ab',.7);c.restore();
    }
    c.save();c.translate(0,-coil);
    this.path(c,'M-24-13 C-29-32-17-43-2-43 C15-46 27-33 26-16 Q24-2 0 2 Q-22 0-24-13Z',this.shade(c,-15,-42,13,1,['#f4ce8e','#c88b59','#91543e','#483c3d']),'#233e46',1.6);
    this.path(c,'M-21-22 Q-15-40 2-39 Q17-40 22-25 Q14-30 3-26 Q-7-22-21-22Z',this.shade(c,0,-40,0,-20,['#efcd91','#be794d']),null);
    this.path(c,'M-20-15 Q-9-9 0-14 Q12-9 22-17 M-17-28 Q-8-34 2-32 L4-20 M6-31 Q15-30 19-26',null,'#673f36',1.3);
    this.path(c,'M-18-28 Q-8-37 2-35 M-21-18 Q-12-12-6-15 M8-15 Q16-14 21-19',null,'#f8dc9d',1.1);
    for(let k=0;k<16;k++){const a=k*2.4,r=10+(k%3)*3;this.oval(c,Math.cos(a)*r,-25+Math.sin(a)*r*.56,.6+(k%2)*.3,.7,k%3?'#714c3f66':'#ffe2aa88');}
    for(const side of [-1,1]){
      c.save();c.scale(side,1);c.rotate((e.windup>0?-.2:Math.sin(step*.6)*.035));
      this.path(c,'M15-10 Q23-16 28-12 L32-22 L37-20 Q35-8 28-5 L18-3Z',this.shade(c,17,-19,27,-5,['#d2b27c','#77867b','#375564']));
      c.save();c.translate(35,-23);
      this.path(c,'M-6 2 C-15-3-11-18-4-24 Q-5-14 0-9 Q1-16 7-20 C12-12 13-5 5 2 Q0 6-6 2Z',this.shade(c,-8,-23,9,3,['#f1d59f','#ce9c65','#8c6650']),'#3d4c4d',1.1);
      this.path(c,'M-7-7 Q-10-15-5-20 M5-12 L7-16',null,'#fff0c3',1.2);c.restore();
      this.path(c,'M7-8 Q8-18 11-20',null,'#2b464a',3.5);
      this.oval(c,11,-20,2.8,3.4,'#efb76f','#664e3b',.8);this.oval(c,11.5,-20.7,1.2,2.1,'#283f48');this.oval(c,10.7,-22,.65,.8,'#fff5d0');c.restore();
    }
    this.path(c,'M-6-6 L-2-5 L-1 1 L-5-1Z M6-6 L2-5 L1 1 L5-1Z','#c3b48a','#4b5753',.6);c.restore();
  },
  hound(c,e,t,motion={phase:t*9+e.seed,amount:1}){
    c.save();c.scale(Math.cos(e.angle)<0?-1:1,1);
    const gait=Math.sin(motion.phase)*motion.amount,crouch=e.windup>0?4:0;
    // Kelp tail and four digitigrade limbs remain separate from the ribcage.
    c.save();c.translate(-28,-20);c.rotate(Math.sin(t*4+e.seed)*.08);
    this.path(c,'M3-5 C-13 3-24-4-29-17 Q-36-27-30-33 Q-27-22-22-22 Q-23-29-16-31 Q-18-16-10-17 L5-17Z',this.shade(c,-22,-28,2,-2,['#84c5b6','#3b7985','#23455e']),'#173747',1.1);
    this.path(c,'M-27-25 Q-21-8-7-10',null,'#c2e3c4',1);c.restore();
    for(const far of [true,false]){
      const ink=far?'#244959':'#467d86';
      for(const front of [false,true]){
        c.save();c.translate(front?22:-22,front?-15:-13);c.rotate(gait*(far?-1:1)*.18*(front?-1:1));
        this.path(c,front?'M-5-6 Q3-10 7-2 L4 11 L12 20 Q18 24 13 26 L2 25 L-2 13 L-5 5Z':'M-6-8 Q5-11 9-1 Q9 6 1 10 L-5 18 L-2 22 L5 24 L4 27 L-9 26 L-11 20 L-5 7 L-11 1Z',this.shade(c,-6,0,7,24,[ink,far?'#234454':'#7da99d','#2c4e5d']),'#183747',1.2);
        if(!far){this.path(c,front?'M1 2 L0 12 L6 21 M7 23 L8 26 M11 23 L12 26':'M3 0 Q3 5-3 8 L-8 20 M-5 24 L-5 26 M0 24 L0 26',null,'#c7d7b0',.9);}
        c.restore();
      }
      if(far){
        c.save();c.translate(0,crouch+Math.abs(gait)*1.1);
        this.path(c,'M-33-19 C-37-32-27-43-13-43 Q0-42 9-35 Q25-45 34-29 Q32-18 19-12 Q7-9-4-14 Q-17-7-29-12Z',this.shade(c,-14,-43,7,-8,['#8bbaad','#4e8491','#2d5872','#203e54']),'#173442',1.6);
        this.path(c,'M-27-32 Q-19-42-8-34 Q-14-26-22-25 M-8-32 Q-1-24 7-23 M-11-27 Q-5-20 1-20',null,'#b0d5c177',1.2);
        this.path(c,'M-23-16 Q-6-21 3-16 Q10-12 20-19',null,'#99bfac',1.2);
        // Soft flowing gill fins replace the old triangular crystal spikes.
        for(let k=0;k<5;k++){
          c.save();c.translate(-17+k*8,-34+(k>2?-2:2));c.rotate(-.1-k*.06);
          this.path(c,'M-4 9 C-9-1-7-14-15-20 Q-3-18 2-10 Q2-22 7-24 Q5-10 12-2 L7 10Z',this.shade(c,0,-21,0,10,['#b6d5bd','#669e9c','#315e75']),'#224953',1);
          this.path(c,'M-8-15 Q-2-10 4 5 M5-18 Q3-9 6-3',null,'#d9e7c4a0',.7);c.restore();
        }
        // Long muzzle, heavy brow, gill collar and ivory lower tusk.
        this.path(c,'M13-30 Q10-43 23-47 Q35-49 40-36 L53-31 Q57-28 53-23 L40-20 L33-15 Q21-15 17-23Z',this.shade(c,20,-45,44,-18,['#bfd6c1','#598994','#30526d']),'#183545',1.5);
        this.path(c,'M19-42 Q19-54 24-58 L29-43 M30-44 Q35-53 38-53 L39-39',this.shade(c,25,-55,32,-38,['#c7d7b8','#4c8590']),'#244653',1.1);
        this.path(c,'M23-49 L25-44 M35-48 L35-43',null,'#335968',1.6);
        this.path(c,'M24-33 Q31-40 38-34 L35-29 Q30-26 25-28Z','#203c4f',null);
        this.path(c,'M27-32 Q32-35 36-32',null,'#ffac6d',2.1);this.oval(c,32,-32,.8,1.6,'#fff1af');
        this.path(c,'M46-30 Q52-33 55-29 L53-25 L48-25Z','#142f43','#95b9b0',.7);
        this.path(c,'M32-22 Q40-21 49-24',null,'#102c3b',1.5);
        this.path(c,'M37-21 Q36-15 40-12 Q44-13 44-18 L42-17 L41-22Z','#e7dfb4','#789385',.7);
        this.path(c,'M17-29 Q20-23 24-22 M15-24 Q19-19 22-18',null,'#a5d1b8',1.2);
        this.path(c,'M41-34 L47-32 M22-39 Q26-42 30-41',null,'#d8e3c4',1);c.restore();
      }
    }
    c.restore();
  },
  moth(c,e,t){
    const flap=.72+Math.sin(t*11+e.seed)*.25,bob=Math.sin(t*3+e.seed)*3;
    c.save();c.translate(0,-25+bob);
    EW.Art.glow(c,0,-5,43,'#8cf4d72c');
    for(const side of [-1,1]){
      c.save();c.scale(side*flap,1);
      this.path(c,'M3-5 C16-5 30 8 34 20 Q29 31 21 29 Q20 43 11 49 Q15 29 5 23 L0 12Z',this.shade(c,0,0,25,35,['#6ca8a6c9','#70c8b3e0','#376b85cc']),'#bce8cb',1);
      this.path(c,'M4 5 Q22 11 26 24 M5 12 Q17 21 13 34',null,'#ccecd08c',.9);
      this.path(c,'M2-4 C10-23 25-44 47-47 Q60-46 55-34 Q50-24 54-14 Q53-7 44-8 Q44 1 35-1 Q29 7 23 1 Q14 10 5 8Z',this.shade(c,12,-30,45,7,['#bbebd5d9','#74b9c6e6','#477e99eb','#2c536fd9']),'#d3f0d0',1.4);
      this.path(c,'M5 1 Q23-16 51-40 M14-10 Q18-29 39-42 M24-19 L44-13 M30-25 L48-26 M12-2 L31-1',null,'#d3f1d190',.85);
      this.path(c,'M18-12 Q22-26 32-28 Q43-29 42-19 Q40-8 29-7 Q22-6 18-12Z','#35617c','#abdccc',1.2);
      this.path(c,'M22-13 Q25-23 33-24 Q40-25 38-18 Q34-9 27-11Z','#e6edb5','#8ac5bf',1);
      this.oval(c,31,-17,4,5,'#277281','#f5edb3',1);this.oval(c,31,-17,1.7,2.6,'#173c5c');this.oval(c,29.7,-18.6,1,1,'#e8ffe0');
      for(let k=0;k<7;k++){const x=22+k*4,y=-35-Math.sin(k*.6)*5;this.oval(c,x,y,1,1.5,'#e5f0c4c9');}
      this.path(c,'M47-45 Q53-46 54-41 M45-9 L49-10 M35-2 L39-4',null,'#ffffdb',1.1);c.restore();
    }
    // Segmented luminous abdomen, fur collar, hooked feet and feathered antennae.
    this.path(c,'M-4-11 Q-7 1-3 18 Q0 27 4 16 Q7 1 4-11Z',this.shade(c,-5,0,5,0,['#2e6a78','#cae6b1','#f1f4ce','#478f95']),'#c5e8cb',.8);
    for(let k=0;k<5;k++)this.path(c,`M-4 ${k*4-1}Q0 ${k*4+1} 4 ${k*4-1}`,null,'#397681',.7);
    for(const side of [-1,1]){
      this.path(c,`M${side*3} -2 Q${side*10} 3 ${side*8} 10 M${side*3} 6L${side*9} 16`,null,'#b8dcb6',.9);
      c.save();c.scale(side,1);
      this.path(c,'M2-16 Q6-31 17-30',null,'#e0edbe',1.2);
      for(let k=0;k<5;k++)this.path(c,`M${5+k*2} ${-23-k}l-2 -4`,null,'#9fcbbb',.7);c.restore();
    }
    this.path(c,'M-6-11 L-8-16 L-4-17 L-4-21 L0-19 L4-22 L5-17 L9-16 L5-10Z','#b9d9b6','#5d9291',.8);
    this.oval(c,-3.7,-17,2.1,2.5,'#f0d999');this.oval(c,3.7,-17,2.1,2.5,'#f0d999');c.restore();
  },
  brineback(c,e,t,motion={phase:t*4+e.seed,amount:1}){
    const lift=e.windup>0?Math.sin((1.4-e.windup)/1.4*Math.PI/2)*22:0,bob=Math.sin(t*2.5+e.seed)*1.4;
    // Eight jointed walking legs with tapered tips and overlapping armour cuffs.
    for(const side of [-1,1])for(let k=0;k<4;k++){
      c.save();c.scale(side,1);c.translate(0,-9+k*10);c.rotate(Math.sin(motion.phase+k)*.025*motion.amount);
      this.path(c,'M31-21 Q49-28 61-16 Q68-8 78 9 L74 14 Q61 1 55-7 L39-8Z',this.shade(c,48,-23,62,12,['#b7c9ac','#658f8d','#284d63']),'#183644',1.5);
      this.path(c,'M76 6 Q85 9 86 18 L80 17 L73 12Z','#d0cfaa','#3e626b');
      this.path(c,'M40-17 Q54-22 60-13 L72 5',null,'#dae3bc',1.2);
      this.oval(c,58,-11,4.5,5,'#405f6e','#aec8ad',1);this.path(c,'M44-22 L47-12 M49-21 L52-11',null,'#2e5664',1);c.restore();
    }
    c.save();c.translate(0,bob-lift*.26);
    // The open shell moves apart during the counterattack window.
    const open=e.recovery>0?Math.min(1,e.recovery*3):0;
    this.path(c,'M-43-20 Q-42-45 0-48 Q43-45 44-17 Q35 10 0 12 Q-37 10-43-20Z',this.shade(c,0,-45,0,12,['#395a64','#163749','#b08a65']),'#193541',1.8);
    if(open){EW.Art.glow(c,0,-35,65,'#ffc97958');this.path(c,'M-23-39 Q0-55 25-37 Q23-13 0-7 Q-24-15-23-39Z',this.shade(c,0,-44,0,-7,['#ffd796','#ba6755','#724747']),'#ffd9a1',1.5);for(let k=0;k<6;k++)this.path(c,`M-17 ${-35+k*4}Q0 ${-28+k*4} 17 ${-35+k*4}`,null,'#edba7a',1.1);}
    for(const side of [-1,1]){
      c.save();c.scale(side,1);c.translate(open*11,-open*8);c.rotate(open*.12);
      this.path(c,'M0-76 C17-81 35-72 46-59 Q57-45 55-21 Q51-9 38-5 Q19-7 1-18 Q10-38 0-76Z',this.shade(c,8,-73,47,-8,['#b1d0b2','#5fa5a0','#337a89','#244b67']),'#193b4a',1.7);
      this.path(c,'M4-69 Q24-76 40-58 L42-42 Q24-48 9-39Z',this.shade(c,19,-71,28,-40,['#a7cbb0','#53958e','#326e80']),'#2c5965',1.2);
      this.path(c,'M10-37 Q26-44 45-38 L48-22 Q27-25 6-19Z',this.shade(c,25,-42,30,-17,['#81b5a1','#407f87','#28566f']),'#254d5b',1.2);
      this.path(c,'M7-67 Q21-73 34-64 M12-36 Q27-41 42-35 M10-20 Q30-15 44-19',null,'#d5e1bc',1.2);
      this.path(c,'M48-52 L55-56 L53-43 L60-43 L55-31 L59-27 L51-16',this.shade(c,48,-50,59,-15,['#acbea0','#5b9690']),'#274d5b',1);
      for(let k=0;k<24;k++){const a=k*2.399,x=26+Math.cos(a)*(8+k%9),y=-48+Math.sin(a)*(12+k%8);this.oval(c,x,y,.65+(k%2)*.3,.7,k%3?'#183c474f':'#d8e3bd70');}
      c.restore();
    }
    // Weathered crest: layered scutes, asymmetric barnacle colonies, torn kelp.
    this.path(c,'M-8-75 Q-9-89-2-96 Q1-86 8-87 Q12-76 5-65 L1-48 L-6-55Z',this.shade(c,-7,-91,8,-50,['#d7dfbc','#89b8a6','#326c7e']),'#325965',1.2);
    this.path(c,'M-2-89 Q3-77 0-59',null,'#f0edcb',1);
    for(const [x,y,r]of [[-27,-62,5],[-36,-53,4],[-28,-51,3.5],[-33,-44,2.5],[26,-70,4.5],[34,-65,3],[18,-64,2.6],[-14,-72,2.7]])this.barnacle(c,x-open*Math.sign(-x)*8,y,r);
    for(let k=0;k<4;k++){
      c.save();c.translate(-37+k*5,-44+k*3);c.rotate(Math.sin(t*2+k)*.07);
      this.path(c,'M0 0 C-6 8 3 12-2 22 Q7 17 4 10 Q0 6 4 0Z',this.shade(c,0,0,0,24,['#9fae6b','#537c5f','#2b635d']),'#456a5c',.6);c.restore();
    }
    this.path(c,'M-28-7 Q-16-18-7-8 L0-3 L7-8 Q16-18 28-7 L22 3 Q10 0 0 7 Q-9 1-23 4Z',this.shade(c,0,-14,0,8,['#d2c696','#768d7e','#374f59']),'#294653',1.2);
    this.path(c,'M-10-3 Q-3-5-2 2 L-4 8 L-9 3Z M10-3 Q3-5 2 2 L4 8 L9 3Z',this.shade(c,0,-4,0,8,['#e2d7ab','#688c85']),'#2c4c58',1);
    for(const side of [-1,1]){
      c.save();c.scale(side,1);
      this.path(c,'M11-9 Q12-22 18-29',null,'#21404e',7);
      this.path(c,'M11-10 Q13-23 18-29',null,'#97b4a0',3);
      this.oval(c,19,-29,4.7,5.7,'#a26545','#d4ba83',1);this.oval(c,20,-30,2.9,3.9,'#ffad60');this.oval(c,21,-30,1.1,2.6,'#382e30');this.oval(c,18.7,-32,1,1,'#fff2c3');
      this.path(c,'M14-34 Q19-39 24-32 L21-31 L16-32Z','#749e90','#c9d4af',.8);
      c.save();c.translate(36,-8);c.rotate(-lift*.012);
      this.path(c,'M0-9 Q16-24 29-24 Q38-20 40-6 L30 2 Q22-10 13-6 L5 6Z',this.shade(c,10,-22,20,3,['#a5bfa9','#53868a','#264c65']),'#203c4d',1.8);
      this.path(c,'M8-12 Q19-21 28-19',null,'#e3dfb8',1.5);this.oval(c,30,-12,8,8,'#517c7d','#b0c7ad',1.4);
      c.translate(35,-16-lift*.23);c.rotate(-.22-lift*.006);if(side<0)c.scale(1.12,1.1);
      this.path(c,'M-8 8 C-21-1-20-21-9-34 Q-2-42 6-39 Q-2-31-3-23 Q-3-16 1-15 Q8-25 15-28 Q24-17 20-4 Q17 6 5 12 Q-1 15-8 8Z',this.shade(c,-13,-35,14,11,['#eee0b6','#cdb77f','#a48f67','#577c7d']),'#273e4b',1.7);
      this.path(c,'M-11-8 Q-15-24 1-35 M8-13 L15-23 M-9 5 Q0 12 10 5',null,'#fff0ca',1.6);
      this.path(c,'M-3-22 Q0-19 1-15 M5-19 L8-16 M10-23 L13-20',null,'#385362',2);
      this.path(c,'M-15-14 L-9-12 M-16-8 L-10-6 M-14-1 L-8 0',null,'#74978a',1.1);
      this.barnacle(c,-9,-6,3.1);this.barnacle(c,-5,0,2.2);c.restore();c.restore();
    }
    c.restore();
  },
  enemy(c,e,t){
    const A=EW.Art;A.shadow(c,e.x,e.y,e.type==='brineback'?77:e.type==='hound'?40:29);
    c.save();c.translate(e.x,e.y);c.scale(1.12,1.12);
    if(e.hitFlash>0){c.shadowColor='#fff3d0';c.shadowBlur=9;}
    if(e.windup>0&&e.type!=='brineback')A.ellipse(c,0,3,e.type==='hound'?62:43,24,'#ec785b22','#ff9775');
    const motion=this.motion(e,t);
    if(e.type==='brineback')this.brineback(c,e,t,motion);
    else if(e.type==='hound')this.hound(c,e,t,motion);
    else if(e.type==='moth')this.moth(c,e,t);
    else this.crab(c,e,t,motion);
    if(e.stun>1)A.ellipse(c,0,3,30,10,null,'#d5df97');c.restore();
  }
};
