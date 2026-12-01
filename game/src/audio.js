'use strict';
EW.Audio = class Audio {
  constructor() { this.context = null; this.muted = false; this.ambientClock = 0; }
  unlock() { if (!this.context) { try { this.context = new (window.AudioContext || window.webkitAudioContext)(); } catch (_) {} } if (this.context?.state === 'suspended') this.context.resume(); }
  tone(frequency, duration, type = 'sine', volume = .07, end = frequency) {
    if (!this.context || this.muted) return;
    const c = this.context, o = c.createOscillator(), g = c.createGain(), now = c.currentTime;
    o.type = type; o.frequency.setValueAtTime(frequency, now); o.frequency.exponentialRampToValueAtTime(Math.max(20,end), now + duration);
    g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(volume, now + .012); g.gain.exponentialRampToValueAtTime(.0001, now + duration);
    o.connect(g); g.connect(c.destination); o.start(); o.stop(now + duration);
  }
  play(name) {
    if (name === 'gather') { this.tone(480,.12,'triangle',.08,740); this.tone(960,.19,'sine',.035,620); }
    if (name === 'hit') this.tone(160,.13,'triangle',.15,48);
    if (name === 'hurt') this.tone(95,.23,'sawtooth',.06,42);
    if (name === 'build') { this.tone(280,.3,'triangle',.06,560); this.tone(420,.4,'sine',.05,840); }
    if (name === 'eat') this.tone(400,.18,'triangle',.06,660);
    if (name === 'dodge') this.tone(200,.15,'sine',.04,40);
    if (name === 'drain') {this.tone(660,.24,'sine',.055,160);this.tone(880,.2,'triangle',.025,220);}
    if (name === 'beacon') [220,330,440,660].forEach((f,i) => setTimeout(() => this.tone(f,1.2,'sine',.06),i*140));
  }
  update(dt, night) { this.ambientClock -= dt; if (this.ambientClock <= 0) { this.ambientClock = 4.5; this.tone(night > .5 ? 82.4 : 110, 3.8, 'sine', .012); this.tone(night > .5 ? 123.5 : 164.8,3.5,'sine',.008); } }
};
