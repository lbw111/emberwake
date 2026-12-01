'use strict';
EW.Application = class Application {
  constructor(){
    this.canvas=document.getElementById('game');this.input=new EW.Input(this.canvas);this.audio=new EW.Audio();this.world=EW.createWorld();this.renderer=new EW.Renderer(this.canvas,this.world);
    this.camera={x:this.world.player.x-550,y:this.world.player.y-410};this.screen='title';this.paused=false;this.guide=false;this.buildRecipe=null;this.shake=0;this.hitPause=0;this.hurtFlash=0;this.buttons=[];this.hasSave=!!EW.loadWorld();this.saveTimer=10;this.last=performance.now();this.elapsed=0;
    window.addEventListener('blur',()=>{if(this.screen==='playing'&&!this.world.ended){this.paused=true;EW.saveWorld(this.world);}});
    document.addEventListener('visibilitychange',()=>{if(document.hidden&&this.screen==='playing'){this.paused=true;EW.saveWorld(this.world);}});
    window.addEventListener('beforeunload',()=>{if(this.screen==='playing')EW.saveWorld(this.world);});
    requestAnimationFrame(now=>this.frame(now));
  }
  worldPointer(){return{x:this.input.mouse.x+this.camera.x,y:this.input.mouse.y+this.camera.y};}
  pointerOnUI(){const m=this.input.mouse;return this.screen!=='playing'||this.paused||this.guide||m.y<100||m.y>700||m.x>1010&&m.y<600||m.x<260&&m.y<310||m.x<260&&m.y>345&&m.y<456&&EW.nightAmount(this.world.time)>.4||m.x<220&&m.y>550;}
  start(continued=false){this.world=continued?(EW.loadWorld()||EW.createWorld()):EW.createWorld();this.screen='playing';this.paused=false;this.guide=false;this.buildRecipe=null;this.hitPause=0;this.hurtFlash=0;this.shake=0;this.camera={x:this.world.player.x-550,y:this.world.player.y-410};this.audio.unlock();this.input.mouse.down=false;this.canvas.focus();}
  handleInterface(){
    const i=this.input;
    if(i.take('m'))this.audio.muted=!this.audio.muted;
    if(i.take('h')&&this.screen==='playing')this.guide=!this.guide;
    if(i.take('p')&&this.screen==='playing'){this.guide=false;this.paused=!this.paused;}
    if(i.take('escape')){if(this.buildRecipe)this.buildRecipe=null;else if(this.guide)this.guide=false;else if(this.screen==='playing')this.paused=!this.paused;}
    if(i.take('enter')&&this.screen==='title')this.start();
    if(!i.mouse.clicked)return;this.audio.unlock();
    const b=[...this.buttons].reverse().find(b=>i.mouse.x>=b.x&&i.mouse.x<=b.x+b.w&&i.mouse.y>=b.y&&i.mouse.y<=b.y+b.h);if(!b)return;
    if(b.id==='start'||b.id==='restart')this.start();
    else if(b.id==='continue')this.start(true);
    else if(b.id==='resume'){this.paused=false;this.guide=false;}
    else if(b.id==='guide'&&this.screen==='playing')this.guide=!this.guide;
    else if(b.id==='pause'&&this.screen==='playing')this.paused=!this.paused;
    else if(b.id==='sound')this.audio.muted=!this.audio.muted;
    else if(b.id.startsWith('recipe')&&this.screen==='playing'&&!this.paused&&!this.guide&&!this.world.ended)EW.chooseRecipe(this,Number(b.id.slice(6)));
    i.mouse.clicked=false;i.mouse.down=false;
  }
  frame(now){
    const dt=Math.min(.05,(now-this.last)/1000);this.last=now;this.elapsed+=dt;this.handleInterface();
    if(this.screen==='playing'&&!this.paused&&!this.guide&&!this.world.ended){const simDt=this.hitPause>0?dt*.15:dt;this.hitPause=Math.max(0,this.hitPause-dt);this.hurtFlash=Math.max(0,this.hurtFlash-dt);EW.updateSurvival(this,simDt);EW.updateEffects(this.world,dt);this.saveTimer-=dt;if(this.saveTimer<=0){EW.saveWorld(this.world);this.saveTimer=10;}}
    const p=this.world.player,m=this.input.mouse,lookX=EW.clamp((m.x-600)*.12,-55,55),lookY=EW.clamp((m.y-400)*.10,-35,35);
    const targetX=EW.clamp(p.x-560+lookX,0,EW.C.worldW-1280),targetY=EW.clamp(p.y-480+lookY,0,EW.C.worldH-800),smooth=1-Math.exp(-dt*5);
    this.camera.x+=(targetX-this.camera.x)*smooth;this.camera.y+=(targetY-this.camera.y)*smooth;this.shake=Math.max(0,this.shake-dt*28);
    this.renderer.draw(this,this.elapsed);this.input.endFrame();requestAnimationFrame(time=>this.frame(time));
  }
};
window.emberwake=new EW.Application();
