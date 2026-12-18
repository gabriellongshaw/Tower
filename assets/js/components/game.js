import { World } from './world.js';
import { Particles } from './particles.js';
import { fitStage } from './stage.js';
import { drawBlock, burstOptions, drawPulse, BLOCK_H } from './blocks.js';
import { readPalette } from '../core/theme.js';
import { paletteFor, isAnimated } from '../core/cosmetics.js';
import { currentLook } from './look.js';
import { clamp, rand, pick } from '../core/utils.js';
import { audio } from '../core/audio.js';
import { BASE_W, PERFECT, MIN_W, DROP_GAP, speedFor } from './rules.js';

const GROUND_LIFT = 96;
const TOP_FRAC = 0.4;
const REGROW_AFTER = 3;
const REGROW = 4;

export class Game {
  constructor(canvas, hooks) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.hooks = hooks;
    this.best = hooks.best || 0;
    this.look = currentLook();
    this.world = new World(this.look.world);
    this.world.bindSky(mode => {
      document.documentElement.dataset.sky = mode;
    });
    this.basePalette = readPalette();
    this.palette = paletteFor(this.basePalette, this.look);
    this.particles = new Particles();
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.time = 0;
    this.last = 0;
    this.state = 'ready';
    this.frame = this.frame.bind(this);
    this.resize();
    this.reset();
    requestAnimationFrame(t => {
      this.last = t;
      this.frame(t);
    });
  }

  get groundY() {
    return this.view.viewH - GROUND_LIFT;
  }

  get center() {
    return (this.view.fieldX0 + this.view.fieldX1) / 2;
  }

  resize() {
    this.view = fitStage(this.canvas);
    this.world.resize(this.view.viewW, this.view.viewH);
    if (this.stack) {
      const mid = this.center;
      if (this.cx !== undefined && this.cx !== mid) {
        const shift = mid - this.cx;
        for (const b of this.stack) b.x += shift;
        for (const d of this.debris) d.x += shift;
        this.mover.x += shift;
      }
      this.cx = mid;
      this.clampMover();
    }
  }

  setLook() {
    this.look = currentLook();
    this.world.setTheme(this.look.world);
    this.setPalette();
  }

  setPalette() {
    this.basePalette = readPalette();
    this.palette = paletteFor(this.basePalette, this.look);
  }

  reset() {
    this.score = -1;
    this.perfects = 0;
    this.streak = 0;
    this.cx = this.center;
    this.stack = [{ x: this.cx, w: BASE_W, i: 0, flash: 0 }];
    this.debris = [];
    this.pulses = [];
    this.pops = [];
    this.cam = 0;
    this.camTarget = 0;
    this.cooldown = 0;
    this.shake = 0;
    this.flash = 0;
    this.particles.clear();
    this.state = 'ready';
    this.spawn();
    this.emitScore(0);
    this.hooks.onStreak?.(0);
  }

  start() {
    this.reset();
    this.state = 'playing';
    this.cooldown = 0.35;
  }

  pause() {
    if (this.state !== 'playing') return false;
    this.state = 'paused';
    return true;
  }

  resume() {
    if (this.state === 'paused') this.state = 'playing';
  }

  get top() {
    return this.stack[this.stack.length - 1];
  }

  spawn() {
    const t = this.top;
    const fromLeft = this.stack.length % 2 === 1;
    const half = t.w / 2;
    this.mover = { x: fromLeft ? this.view.fieldX0 + half : this.view.fieldX1 - half, w: t.w, i: t.i + 1, dir: fromLeft ? 1 : -1, flash: 0 };
  }

  clampMover() {
    const m = this.mover;
    m.x = clamp(m.x, this.view.fieldX0 + m.w / 2, this.view.fieldX1 - m.w / 2);
  }

  emitScore(value) {
    if (value === this.score) return;
    this.score = value;
    this.hooks.onScore(value);
  }

  screenY(i) {
    return this.groundY - (i + 1) * BLOCK_H + this.cam;
  }

  drop() {
    if (this.state !== 'playing' || this.cooldown > 0) return false;
    this.cooldown = DROP_GAP;
    const m = this.mover;
    const t = this.top;
    const delta = m.x - t.x;
    const left = Math.max(m.x - m.w / 2, t.x - t.w / 2);
    const right = Math.min(m.x + m.w / 2, t.x + t.w / 2);
    const overlap = right - left;
    if (overlap < MIN_W) {
      this.miss();
      return true;
    }
    if (Math.abs(delta) <= PERFECT) {
      this.land({ x: t.x, w: m.w, i: m.i }, true);
      return true;
    }
    const placed = { x: (left + right) / 2, w: overlap, i: m.i };
    const cutW = m.w - overlap;
    const side = delta > 0 ? 1 : -1;
    const cutX = side > 0 ? right + cutW / 2 : left - cutW / 2;
    this.debris.push({ x: cutX, y: this.worldY(m.i), w: cutW, i: m.i, vx: side * rand(20, 60), vy: -rand(20, 80), rot: 0, spin: side * rand(0.6, 1.8), alpha: 1 });
    audio.sfx('cut');
    this.land(placed, false);
    return true;
  }

  worldY(i) {
    return this.screenY(i);
  }

  land(block, perfect) {
    block.flash = 0.18;
    if (perfect) {
      this.perfects++;
      this.streak++;
      if (this.streak >= REGROW_AFTER) block.w = Math.min(BASE_W, block.w + REGROW);
      audio.sfx('perfect');
      this.celebrate(block);
    } else {
      this.streak = 0;
      audio.sfx('drop');
      this.particles.emit(block.x, this.worldY(block.i) + BLOCK_H, 4, { a0: Math.PI, a1: Math.PI * 2, s0: 20, s1: 70, l0: 0.25, l1: 0.45, z0: 1.2, z1: 2.4, gravity: 200, color: this.palette.blocks?.[0] || '#ffffff' });
    }
    this.stack.push(block);
    this.hooks.onStreak?.(this.streak);
    this.emitScore(this.stack.length - 1);
    this.camTarget = Math.max(0, (this.stack.length - 1) * BLOCK_H - (this.groundY - this.view.viewH * TOP_FRAC) + BLOCK_H * 2);
    this.spawn();
  }

  celebrate(block) {
    const burst = this.palette.burst;
    const y = this.worldY(block.i);
    const o = burstOptions(burst);
    for (const x of [block.x - block.w / 2, block.x + block.w / 2]) {
      for (let k = 0; k < o.n; k++) {
        this.particles.emit(x, y + BLOCK_H / 2, 1, { s0: o.s0, s1: o.s1, l0: o.l0, l1: o.l1, z0: o.z0, z1: o.z1, gravity: o.gravity, color: pick(burst.colors) });
      }
    }
    this.pulses.push({ x: block.x, y, w: block.w, h: BLOCK_H, life: 0, max: 0.5 });
    const label = this.streak > 1 ? `Perfect x${this.streak}` : 'Perfect';
    this.pops.push({ x: block.x, y: y - 8, text: label, life: 0, max: 0.9 });
  }

  miss() {
    const m = this.mover;
    this.debris.push({ x: m.x, y: this.worldY(m.i), w: m.w, i: m.i, vx: m.dir * 40, vy: 0, rot: 0, spin: m.dir * 1.2, alpha: 1 });
    this.mover = { ...m, w: 0 };
    audio.sfx('fall');
    this.die();
  }

  die() {
    this.state = 'over';
    this.shake = this.reducedMotion ? 0 : 0.8;
    this.flash = this.reducedMotion ? 0 : 0.5;
    try {
      navigator.vibrate?.(30);
    } catch {}
    const isBest = this.score > this.best;
    if (isBest) this.best = this.score;
    this.hooks.onOver({ score: this.score, best: this.best, isBest, perfects: this.perfects });
  }

  update(dt) {
    this.cooldown = Math.max(0, this.cooldown - dt);
    const m = this.mover;
    if (m.w > 0) {
      const speed = speedFor(this.state === 'playing' ? this.score : 0);
      m.x += m.dir * speed * dt;
      const half = m.w / 2;
      if (m.x - half < this.view.fieldX0) {
        m.x = this.view.fieldX0 + half;
        m.dir = 1;
      } else if (m.x + half > this.view.fieldX1) {
        m.x = this.view.fieldX1 - half;
        m.dir = -1;
      }
    }
  }

  frame(now) {
    const dt = Math.min((now - this.last) / 1000, 0.05);
    this.last = now;
    if (this.state !== 'paused') {
      this.time += dt;
      if (this.state === 'playing' || this.state === 'ready') this.update(dt);
      this.cam += (this.camTarget - this.cam) * Math.min(1, dt * 5);
      this.world.update(dt, this.cam);
      for (const b of this.stack) b.flash = Math.max(0, (b.flash || 0) - dt);
      for (const d of this.debris) {
        d.vy += 900 * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.rot += d.spin * dt;
        d.alpha = Math.max(0, d.alpha - dt * 0.6);
      }
      this.debris = this.debris.filter(d => d.alpha > 0 && d.y < this.view.viewH + 200);
      for (const p of this.pulses) p.life += dt;
      this.pulses = this.pulses.filter(p => p.life < p.max);
      for (const p of this.pops) p.life += dt;
      this.pops = this.pops.filter(p => p.life < p.max);
      this.particles.update(dt);
      this.shake = Math.max(0, this.shake - dt * 2.5);
      this.flash = Math.max(0, this.flash - dt * 3.5);
    }
    this.draw();
    requestAnimationFrame(this.frame);
  }

  draw() {
    const ctx = this.ctx;
    const v = this.view;
    ctx.setTransform(v.pxScale, 0, 0, v.pxScale, 0, 0);
    if (this.shake > 0) ctx.translate((Math.random() - 0.5) * this.shake * 8, (Math.random() - 0.5) * this.shake * 8);
    this.world.draw(ctx);
    if (v.fieldX0 > 1) {
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      ctx.fillRect(-40, -40, v.fieldX0 + 40, v.viewH + 80);
      ctx.fillRect(v.fieldX1, -40, v.viewW - v.fieldX1 + 40, v.viewH + 80);
    }
    const ground = this.groundY + this.cam;
    if (ground < v.viewH + 20) {
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.fillRect(-40, ground, v.viewW + 80, v.viewH - ground + 80);
    }
    const palette = isAnimated(this.look) ? paletteFor(this.basePalette, this.look, this.time) : this.palette;
    for (const b of this.stack) {
      const y = this.screenY(b.i);
      if (y > v.viewH + BLOCK_H || y < -BLOCK_H) continue;
      drawBlock(ctx, palette, { x: b.x, y, w: b.w, index: b.i, flash: b.flash });
    }
    for (const p of this.pulses) drawPulse(ctx, palette.burst, p);
    if (this.mover.w > 0) drawBlock(ctx, palette, { x: this.mover.x, y: this.screenY(this.mover.i), w: this.mover.w, index: this.mover.i });
    for (const d of this.debris) {
      ctx.save();
      ctx.translate(d.x, d.y + BLOCK_H / 2);
      ctx.rotate(d.rot);
      drawBlock(ctx, palette, { x: 0, y: -BLOCK_H / 2, w: d.w, index: d.i, alpha: d.alpha });
      ctx.restore();
    }
    this.particles.draw(ctx);
    for (const p of this.pops) {
      const k = p.life / p.max;
      ctx.save();
      ctx.globalAlpha = Math.min(1, (1 - k) * 2);
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = 'rgba(0,0,0,0.35)';
      ctx.lineWidth = 3;
      ctx.font = '800 16px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.strokeText(p.text, p.x, p.y - k * 26);
      ctx.fillText(p.text, p.x, p.y - k * 26);
      ctx.restore();
    }
    if (this.flash > 0) {
      ctx.globalAlpha = this.flash * 0.35;
      ctx.fillStyle = '#ff4d4d';
      ctx.fillRect(-30, -30, v.viewW + 60, v.viewH + 60);
      ctx.globalAlpha = 1;
    }
  }
}