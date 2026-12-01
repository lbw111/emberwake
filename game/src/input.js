'use strict';
EW.Input = class Input {
  constructor(canvas) {
    this.keys = new Set(); this.pressed = new Set(); this.mouse = { x: 640, y: 400, down: false, clicked: false, right: false };
    window.addEventListener('keydown', e => {
      const k = e.key.toLowerCase();
      if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'tab'].includes(k)) e.preventDefault();
      if (!this.keys.has(k)) this.pressed.add(k);
      this.keys.add(k);
    });
    window.addEventListener('keyup', e => this.keys.delete(e.key.toLowerCase()));
    window.addEventListener('blur', () => { this.keys.clear(); this.mouse.down = false; });
    canvas.addEventListener('mousemove', e => {
      const r = canvas.getBoundingClientRect(); this.mouse.x = (e.clientX - r.left) / r.width * 1280; this.mouse.y = (e.clientY - r.top) / r.height * 800;
    });
    canvas.addEventListener('mousedown', e => { canvas.focus(); if (e.button === 0) { this.mouse.down = true; this.mouse.clicked = true; } if (e.button === 2) this.mouse.right = true; });
    window.addEventListener('mouseup', () => this.mouse.down = false);
    canvas.addEventListener('contextmenu', e => e.preventDefault());
  }
  has(...keys) { return keys.some(k => this.keys.has(k)); }
  take(key) { const value = this.pressed.has(key); this.pressed.delete(key); return value; }
  endFrame() { this.pressed.clear(); this.mouse.clicked = false; this.mouse.right = false; }
};
