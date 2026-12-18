import { blockColor } from '../core/cosmetics.js';

export const BLOCK_H = 24;

export function withAlpha(color, alpha) {
  if (color.startsWith('hsl(')) return color.replace('hsl(', 'hsla(').replace(')', `, ${alpha})`);
  return color + Math.round(alpha * 255).toString(16).padStart(2, '0');
}

export function drawBlock(ctx, palette, { x, y, w, h = BLOCK_H, index = 0, alpha = 1, flash = 0 }) {
  const color = blockColor(palette, index, palette.time || 0);
  const left = x - w / 2;
  const style = palette.finish || 'glossy';
  ctx.save();
  ctx.globalAlpha = alpha;
  if (style === 'outline') {
    ctx.fillStyle = withAlpha(color, 0.2);
    ctx.beginPath();
    ctx.roundRect(left, y, w, h, 4);
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(left + 1.25, y + 1.25, w - 2.5, h - 2.5, 3.5);
    ctx.stroke();
  } else if (style === 'pixel') {
    ctx.fillStyle = color;
    ctx.fillRect(left, y, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.fillRect(left, y, w, 3);
    ctx.fillRect(left, y, 3, h);
    ctx.fillStyle = 'rgba(0,0,0,0.32)';
    ctx.fillRect(left, y + h - 3, w, 3);
    ctx.fillRect(left + w - 3, y, 3, h);
  } else if (style === 'glass') {
    ctx.fillStyle = withAlpha(color, 0.5);
    ctx.beginPath();
    ctx.roundRect(left, y, w, h, 5);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.7)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(left + 0.75, y + 0.75, w - 1.5, h - 1.5, 4.5);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath();
    ctx.roundRect(left + 4, y + 3, Math.max(0, w - 8), 4, 2);
    ctx.fill();
  } else if (style === 'bevel') {
    ctx.fillStyle = color;
    ctx.fillRect(left, y, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.beginPath();
    ctx.moveTo(left, y);
    ctx.lineTo(left + w, y);
    ctx.lineTo(left + w - 5, y + 5);
    ctx.lineTo(left + 5, y + 5);
    ctx.lineTo(left + 5, y + h - 5);
    ctx.lineTo(left, y + h);
    ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.moveTo(left + w, y + h);
    ctx.lineTo(left, y + h);
    ctx.lineTo(left + 5, y + h - 5);
    ctx.lineTo(left + w - 5, y + h - 5);
    ctx.lineTo(left + w - 5, y + 5);
    ctx.lineTo(left + w, y);
    ctx.fill();
  } else {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(left, y, w, h, style === 'flat' ? 3 : 5);
    ctx.fill();
    if (style === 'glossy') {
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.beginPath();
      ctx.roundRect(left + 3, y + 3, Math.max(0, w - 6), 5, 2.5);
      ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.2)';
      ctx.beginPath();
      ctx.roundRect(left, y + h - 5, w, 5, [0, 0, 5, 5]);
      ctx.fill();
    } else if (style === 'flat') {
      ctx.fillStyle = 'rgba(0,0,0,0.14)';
      ctx.beginPath();
      ctx.roundRect(left, y + h - 4, w, 4, [0, 0, 3, 3]);
      ctx.fill();
    } else if (style === 'stripe') {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(left, y, w, h, 5);
      ctx.clip();
      ctx.fillStyle = 'rgba(0,0,0,0.16)';
      for (let sx = left - h; sx < left + w; sx += 14) {
        ctx.beginPath();
        ctx.moveTo(sx, y + h);
        ctx.lineTo(sx + 7, y + h);
        ctx.lineTo(sx + 7 + h, y);
        ctx.lineTo(sx + h, y);
        ctx.fill();
      }
      ctx.restore();
    } else if (style === 'brick') {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(left, y, w, h, 4);
      ctx.clip();
      ctx.strokeStyle = 'rgba(0,0,0,0.28)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(left, y + h / 2);
      ctx.lineTo(left + w, y + h / 2);
      for (let bx = left + 14; bx < left + w; bx += 28) {
        ctx.moveTo(bx, y);
        ctx.lineTo(bx, y + h / 2);
        ctx.moveTo(bx + 14, y + h / 2);
        ctx.lineTo(bx + 14, y + h);
      }
      ctx.stroke();
      ctx.restore();
    }
  }
  if (flash > 0) {
    ctx.globalAlpha = Math.min(1, flash * 3) * 0.8;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(left, y, w, h, 5);
    ctx.fill();
  }
  ctx.restore();
}

export function burstOptions(burst) {
  switch (burst.style) {
    case 'confetti':
      return { n: 6, s0: 70, s1: 260, l0: 0.7, l1: 1.3, z0: 2.5, z1: 4.5, gravity: 520 };
    case 'stars':
      return { n: 3, s0: 40, s1: 180, l0: 0.6, l1: 1.1, z0: 3.5, z1: 5.5, gravity: 40 };
    case 'bubbles':
      return { n: 4, s0: 20, s1: 90, l0: 0.8, l1: 1.5, z0: 3, z1: 6, gravity: -90 };
    case 'embers':
      return { n: 5, s0: 30, s1: 140, l0: 0.6, l1: 1.2, z0: 1.5, z1: 3.2, gravity: -140 };
    case 'petals':
      return { n: 4, s0: 30, s1: 110, l0: 1, l1: 1.8, z0: 3, z1: 5, gravity: 90 };
    case 'ring':
      return { n: 1, s0: 20, s1: 60, l0: 0.3, l1: 0.5, z0: 1.5, z1: 2.5, gravity: 0 };
    default:
      return { n: 4, s0: 60, s1: 220, l0: 0.35, l1: 0.7, z0: 1.5, z1: 3, gravity: 0 };
  }
}

export function drawPulse(ctx, burst, p) {
  const k = 1 - p.life / p.max;
  const grow = 4 + k * 26;
  ctx.save();
  ctx.globalAlpha = (1 - k) * (burst.style === 'ring' ? 0.9 : 0.55);
  ctx.strokeStyle = burst.colors[0];
  ctx.lineWidth = burst.style === 'ring' ? 3 : 2;
  ctx.beginPath();
  ctx.roundRect(p.x - p.w / 2 - grow, p.y - grow * 0.6, p.w + grow * 2, p.h + grow * 1.2, 8 + grow * 0.4);
  ctx.stroke();
  ctx.restore();
}