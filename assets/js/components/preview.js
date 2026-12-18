import { World } from './world.js';
import { drawBlock, BLOCK_H } from './blocks.js';
import { paletteFor } from '../core/cosmetics.js';

export function createScene(theme) {
  return new World(theme);
}

function setup(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (!w || !h) return null;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  return { ctx, w, h };
}

const WIDTHS = [96, 84, 84, 70, 60];
const OFFSETS = [0, 6, 0, -8, 4];

export function drawStack(ctx, palette, { x, y, scale = 1, count = 5, sway = 0, lift = 0 }) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  for (let i = 0; i < count; i++) {
    const top = i === count - 1;
    drawBlock(ctx, palette, { x: OFFSETS[i] + (top ? sway : 0), y: -(i + 1) * BLOCK_H - (top ? lift : 0), w: WIDTHS[i], index: i });
  }
  ctx.restore();
}

export function drawLook(canvas, base, look, { scene, time = 0 } = {}) {
  const view = setup(canvas);
  if (!view) return;
  const { ctx, w, h } = view;
  const palette = paletteFor(base, look, time);
  if (scene) {
    if (scene.w !== w || scene.h !== h) scene.resize(w, h);
    scene.draw(ctx);
  }
  const scale = Math.max(0.5, Math.min(h / 170, w / 150, 1.2));
  const ground = h * 0.9;
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.fillRect(0, ground, w, h - ground);
  drawStack(ctx, palette, { x: w / 2, y: ground, scale });
  const colors = palette.burst.colors;
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = colors[i % colors.length];
    ctx.globalAlpha = 0.9;
    const a = (i / 6) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(w / 2 + Math.cos(a) * 46 * scale, ground - 5 * BLOCK_H * scale + Math.sin(a) * 18 * scale, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}