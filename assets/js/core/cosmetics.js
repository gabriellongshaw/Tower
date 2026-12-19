import { WORLDS } from './worlds.js';

export { WORLDS };

const skin = (id, name, price, colors, extra = {}) => ({ id: `skin:${id}`, name, price, colors, ...extra });

export const SKINS = [
  skin('classic', 'Classic', 0, ['#14b8a6', '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899', '#f97316', '#eab308', '#22c55e']),
  skin('sunset', 'Sunset', 40, ['#7f1d1d', '#b91c1c', '#ea580c', '#f97316', '#fbbf24', '#fde047', '#f472b6', '#c026d3']),
  skin('ocean', 'Ocean', 40, ['#082f49', '#0c4a6e', '#0369a1', '#0284c7', '#0ea5e9', '#38bdf8', '#7dd3fc', '#bae6fd']),
  skin('forest', 'Forest', 40, ['#14532d', '#166534', '#15803d', '#16a34a', '#22c55e', '#4ade80', '#86efac', '#bbf7d0']),
  skin('candy', 'Candy', 60, ['#f472b6', '#c084fc', '#60a5fa', '#34d399', '#fbbf24', '#fb7185', '#a78bfa', '#38bdf8']),
  skin('pastel', 'Pastel', 60, ['#fda4af', '#fdba74', '#fde68a', '#bbf7d0', '#bae6fd', '#ddd6fe', '#fbcfe8', '#99f6e4']),
  skin('neon', 'Neon', 80, ['#ff3d71', '#ff9f1c', '#f5ff3d', '#2bff88', '#22d3ee', '#8b5cf6', '#ff4dd2', '#00ffd0']),
  skin('mono', 'Mono', 80, ['#18181b', '#27272a', '#3f3f46', '#52525b', '#71717a', '#a1a1aa', '#d4d4d8', '#e4e4e7']),
  skin('ember', 'Ember', 100, ['#450a0a', '#7f1d1d', '#991b1b', '#dc2626', '#ef4444', '#f97316', '#fb923c', '#fdba74']),
  skin('aurora', 'Aurora', 120, ['#065f46', '#059669', '#10b981', '#14b8a6', '#06b6d4', '#6366f1', '#8b5cf6', '#c026d3']),
  skin('gold', 'Gold', 200, ['#78350f', '#92400e', '#b45309', '#d97706', '#f59e0b', '#fbbf24', '#fcd34d', '#fde68a']),
  skin('prism', 'Prism', 350, ['#ef4444'], { rainbow: true })
];

const finish = (id, name, price, style) => ({ id: `finish:${id}`, name, price, style });

export const FINISHES = [
  finish('glossy', 'Glossy', 0, 'glossy'),
  finish('flat', 'Flat', 30, 'flat'),
  finish('outline', 'Outline', 40, 'outline'),
  finish('pixel', 'Pixel', 50, 'pixel'),
  finish('stripe', 'Striped', 60, 'stripe'),
  finish('brick', 'Brick', 70, 'brick'),
  finish('glass', 'Glass', 100, 'glass'),
  finish('bevel', 'Bevel', 120, 'bevel')
];

const burst = (id, name, price, style, colors) => ({ id: `burst:${id}`, name, price, style, colors });

export const BURSTS = [
  burst('sparkle', 'Sparkle', 0, 'sparkle', ['#ffffff', '#fde68a', '#fef9c3']),
  burst('confetti', 'Confetti', 40, 'confetti', ['#f43f5e', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7']),
  burst('stars', 'Stars', 60, 'stars', ['#fde047', '#facc15', '#ffffff']),
  burst('ring', 'Shockwave', 70, 'ring', ['#ffffff', '#93c5fd']),
  burst('bubbles', 'Bubbles', 80, 'bubbles', ['#bae6fd', '#e0f2fe', '#ffffff']),
  burst('embers', 'Embers', 100, 'embers', ['#fb923c', '#f97316', '#fde047']),
  burst('petals', 'Petals', 120, 'petals', ['#f9a8d4', '#fbcfe8', '#fda4af'])
];

export const ITEMS = [...SKINS, ...FINISHES, ...BURSTS, ...WORLDS];

const PRICE_SCALE = 2;

for (const item of ITEMS) item.price = Math.round((item.price * PRICE_SCALE) / 5) * 5;

export const GIFT_GROUPS = [
  ['Blocks', SKINS],
  ['Finishes', FINISHES],
  ['Effects', BURSTS],
  ['Skies', WORLDS]
];

export const KINDS = ['skin', 'finish', 'burst', 'world'];

export const DEFAULT_EQUIPPED = { skin: 'skin:classic', finish: 'finish:glossy', burst: 'burst:sparkle', world: 'world:dawn' };

export const DEFAULT_OWNED = Object.values(DEFAULT_EQUIPPED);

const BY_ID = new Map(ITEMS.map(item => [item.id, item]));

export const findItem = id => (typeof id === 'string' ? BY_ID.get(id) || null : null);

export const kindOf = id => (typeof id === 'string' ? id.split(':')[0] : '');

export function resolveLook(equipped) {
  const pick = kind => findItem(equipped[kind]) || findItem(DEFAULT_EQUIPPED[kind]);
  return { skin: pick('skin'), finish: pick('finish'), burst: pick('burst'), world: pick('world') };
}

export const isAnimated = look => Boolean(look.skin.rainbow);

export function blockColor(palette, index, time = 0) {
  if (palette.rainbow) return `hsl(${(index * 13 + time * 45) % 360}, 78%, 58%)`;
  return palette.blocks[index % palette.blocks.length];
}

export function paletteFor(base, look, time = 0) {
  const palette = { ...base };
  palette.blocks = look.skin.colors;
  palette.rainbow = Boolean(look.skin.rainbow);
  palette.time = time;
  palette.finish = look.finish.style;
  palette.burst = look.burst;
  return palette;
}