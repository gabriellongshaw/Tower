import { WORLDS } from './worlds.js';

export { WORLDS };

const skin = (id, name, price, colors, extra = {}) => ({ id: `skin:${id}`, name, price, colors, ...extra });

export const SKINS = [
  skin('classic', 'Classic', 0, ['#14b8a6', '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899', '#f97316', '#eab308', '#22c55e']),
  skin('sunset', 'Sunset', 40, ['#7f1d1d', '#b91c1c', '#ea580c', '#f97316', '#fbbf24', '#fde047', '#f472b6', '#c026d3']),
  skin('ocean', 'Ocean', 40, ['#082f49', '#0c4a6e', '#0369a1', '#0284c7', '#0ea5e9', '#38bdf8', '#7dd3fc', '#bae6fd']),
  skin('forest', 'Forest', 40, ['#14532d', '#166534', '#15803d', '#16a34a', '#22c55e', '#4ade80', '#86efac', '#bbf7d0']),
  skin('cherryblossom', 'Cherry blossom', 40, ['#fecdd3', '#fdc2d3', '#fbb8d4', '#faadd4', '#f1a3da', '#e199e5', '#d08ef1', '#c084fc']),
  skin('lavaflow', 'Lava flow', 45, ['#450a0a', '#701212', '#9b1a1a', '#c62222', '#e1412b', '#ea7634', '#f4ab3e', '#fde047']),
  skin('glacier', 'Glacier', 45, ['#082f49', '#16587b', '#2380ad', '#31a9df', '#52c6f9', '#87d7fb', '#bbe8fd', '#f0f9ff']),
  skin('jungle', 'Jungle', 50, ['#052e16', '#0a4f25', '#0f7134', '#149243', '#2eae4e', '#5ec555', '#8edb5d', '#bef264']),
  skin('bubblegum', 'Bubblegum', 55, ['#f472b6', '#de79c9', '#c880dd', '#b287f0', '#9d8ffa', '#8996fa', '#749efa', '#60a5fa']),
  skin('candy', 'Candy', 60, ['#f472b6', '#c084fc', '#60a5fa', '#34d399', '#fbbf24', '#fb7185', '#a78bfa', '#38bdf8']),
  skin('pastel', 'Pastel', 60, ['#fda4af', '#fdba74', '#fde68a', '#bbf7d0', '#bae6fd', '#ddd6fe', '#fbcfe8', '#99f6e4']),
  skin('toxic', 'Toxic', 60, ['#1a2e05', '#385b0a', '#57880f', '#75b514', '#95d127', '#b8db48', '#dbe669', '#fef08a']),
  skin('twilight', 'Twilight', 65, ['#1e1b4b', '#4c1a50', '#791955', '#a7185a', '#c72958', '#d84c4f', '#ea6f45', '#fb923c']),
  skin('coralreef', 'Coral reef', 70, ['#0e7490', '#178f9d', '#20abab', '#29c6b8', '#4bcdbd', '#86bfb8', '#c2b2b4', '#fda4af']),
  skin('honeycomb', 'Honeycomb', 75, ['#78350f', '#9c530e', '#bf710d', '#e38f0c', '#f6aa26', '#f9c25c', '#fbdb91', '#fef3c7']),
  skin('neon', 'Neon', 80, ['#ff3d71', '#ff9f1c', '#f5ff3d', '#2bff88', '#22d3ee', '#8b5cf6', '#ff4dd2', '#00ffd0']),
  skin('mono', 'Mono', 80, ['#18181b', '#27272a', '#3f3f46', '#52525b', '#71717a', '#a1a1aa', '#d4d4d8', '#e4e4e7']),
  skin('mulberry', 'Mulberry', 80, ['#3b0764', '#580d79', '#76138f', '#9319a4', '#ae30b4', '#c758bf', '#e080c9', '#f9a8d4']),
  skin('tundra', 'Tundra', 85, ['#1e293b', '#323e52', '#465469', '#5a6980', '#768599', '#9aa6b6', '#bec7d3', '#e2e8f0']),
  skin('citrus', 'Citrus', 95, ['#15803d', '#528f2e', '#8f9d1f', '#ccac10', '#ecaa0a', '#f0980e', '#f58512', '#f97316']),
  skin('ember', 'Ember', 100, ['#450a0a', '#7f1d1d', '#991b1b', '#dc2626', '#ef4444', '#f97316', '#fb923c', '#fdba74']),
  skin('stormcloud', 'Storm cloud', 100, ['#0f172a', '#1f293c', '#2f3a4e', '#3f4c60', '#526074', '#68768b', '#7e8da1', '#94a3b8']),
  skin('peacock', 'Peacock', 110, ['#1e3a8a', '#185395', '#116ca1', '#0b85ac', '#0e9aae', '#1bada7', '#27c0a0', '#34d399']),
  skin('aurora', 'Aurora', 120, ['#065f46', '#059669', '#10b981', '#14b8a6', '#06b6d4', '#6366f1', '#8b5cf6', '#c026d3']),
  skin('wildfire', 'Wildfire', 120, ['#7f1d1d', '#9e2e18', '#bc3f13', '#db500e', '#ec690d', '#f18a10', '#f5ab12', '#facc15']),
  skin('moonstone', 'Moonstone', 125, ['#312e81', '#4849a3', '#5f64c5', '#767fe7', '#8f99f9', '#aab3fb', '#c5cdfd', '#e0e7ff']),
  skin('sandstone', 'Sandstone', 135, ['#78350f', '#92542c', '#ad7448', '#c79365', '#daae7f', '#e6c597', '#f2dcaf', '#fef3c7']),
  skin('bamboo', 'Bamboo', 150, ['#14532d', '#2b6a24', '#42811b', '#599812', '#78b028', '#9fc95e', '#c5e395', '#ecfccb']),
  skin('velvet', 'Velvet', 160, ['#4a044e', '#6b0a52', '#8c0f57', '#ad155b', '#c72563', '#d83e6e', '#ea587a', '#fb7185']),
  skin('deepsea', 'Deep sea', 175, ['#020617', '#02223e', '#033f66', '#035b8d', '#107ba8', '#2aa0b7', '#44c5c5', '#5eead4']),
  skin('sherbet', 'Sherbet', 185, ['#fb923c', '#f9895f', '#f78082', '#f577a5', '#ed75c0', '#de7ad4', '#cf7fe8', '#c084fc']),
  skin('gold', 'Gold', 200, ['#78350f', '#92400e', '#b45309', '#d97706', '#f59e0b', '#fbbf24', '#fcd34d', '#fde68a']),
  skin('spearmint', 'Spearmint', 200, ['#064e3b', '#096d4f', '#0c8b63', '#0faa77', '#30c391', '#70d6b2', '#b0ead3', '#f0fdf4']),
  skin('ultraviolet', 'Ultraviolet', 220, ['#1e1b4b', '#392479', '#542da8', '#6f36d6', '#8b43ef', '#aa55f2', '#c967f6', '#e879f9']),
  skin('rosegold', 'Rose gold', 235, ['#9f1239', '#b92d4f', '#d44864', '#ee637a', '#fb808a', '#fc9d95', '#fdba9f', '#fed7aa']),
  skin('oceanbreeze', 'Ocean breeze', 255, ['#0c4a6e', '#196b95', '#258cbd', '#32ade4', '#4dc6f7', '#77d8f5', '#a2e9f3', '#ccfbf1']),
  skin('blackberry', 'Blackberry', 275, ['#1e1b4b', '#341d66', '#4a1e80', '#60209b', '#7836b4', '#9160cc', '#ab8be5', '#c4b5fd']),
  skin('autumn', 'Autumn', 295, ['#451a03', '#692506', '#8c3008', '#b03b0b', '#ca530f', '#da7716', '#eb9b1d', '#fbbf24']),
  skin('meadow', 'Meadow', 320, ['#166534', '#3e8a34', '#67af35', '#8fd435', '#b0e949', '#caee72', '#e4f49a', '#fef9c3']),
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
  burst('maroonsparkle', 'Maroon sparkle', 40, 'sparkle', ['#ecdddd', '#b27777', '#7f1d1d']),
  burst('wineconfetti', 'Wine confetti', 45, 'confetti', ['#ea3e6e', '#eadc3e', '#3eea53', '#3eb2ea', '#983eea']),
  burst('raspberrystars', 'Raspberry stars', 50, 'stars', ['#fadfeb', '#e97dad', '#db2777']),
  burst('berryring', 'Berry ring', 55, 'ring', ['#f5dce7', '#d8749e', '#be185d']),
  burst('stars', 'Stars', 60, 'stars', ['#fde047', '#facc15', '#ffffff']),
  burst('flamingobubbles', 'Flamingo bubbles', 65, 'bubbles', ['#feeaed', '#fdaab6', '#fb7185']),
  burst('ring', 'Shockwave', 70, 'ring', ['#ffffff', '#93c5fd']),
  burst('blushembers', 'Blush embers', 70, 'embers', ['#fef2f9', '#fbcbe5', '#f9a8d4']),
  burst('bubbles', 'Bubbles', 80, 'bubbles', ['#bae6fd', '#e0f2fe', '#ffffff']),
  burst('salmonpetals', 'Salmon petals', 80, 'petals', ['#feeaea', '#fbaaaa', '#f87171']),
  burst('tangerinesparkle', 'Tangerine sparkle', 90, 'sparkle', ['#feeadc', '#fbab73', '#f97316']),
  burst('embers', 'Embers', 100, 'embers', ['#fb923c', '#f97316', '#fde047']),
  burst('rustconfetti', 'Rust confetti', 105, 'confetti', ['#ea703e', '#95ea3e', '#3eeab5', '#3e51ea', '#ea3eda']),
  burst('copperstars', 'Copper stars', 115, 'stars', ['#f4e5da', '#d2986b', '#b45309']),
  burst('petals', 'Petals', 120, 'petals', ['#f9a8d4', '#fbcfe8', '#fda4af']),
  burst('amberring', 'Amber ring', 130, 'ring', ['#fef0da', '#f9c56d', '#f59e0b']),
  burst('honeybubbles', 'Honey bubbles', 145, 'bubbles', ['#f9ebda', '#e8ad6a', '#d97706']),
  burst('sunflowerembers', 'Sunflower embers', 165, 'embers', ['#fcf4da', '#f2d16b', '#eab308']),
  burst('butterpetals', 'Butter petals', 185, 'petals', ['#fffbed', '#fef0b9', '#fde68a']),
  burst('saffronsparkle', 'Saffron sparkle', 210, 'sparkle', ['#fef5de', '#fdd97c', '#fbbf24']),
  burst('oliveconfetti', 'Olive confetti', 235, 'confetti', ['#a3ea3e', '#3eeaa7', '#3e5eea', '#ea3ee7', '#ea633e']),
  burst('chartreusestars', 'Chartreuse stars', 265, 'stars', ['#f1fbe1', '#c8f086', '#a3e635']),
  burst('applering', 'Apple ring', 300, 'ring', ['#edf7dc', '#b5e073', '#84cc16'])
];

export const ITEMS = [...SKINS, ...FINISHES, ...BURSTS, ...WORLDS];

const priceFor = base => Math.max(100, Math.round((base * base) / 200) * 5);

for (const item of ITEMS) if (item.price > 0) item.price = priceFor(item.price);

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