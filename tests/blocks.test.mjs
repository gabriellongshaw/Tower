import test from 'node:test';
import assert from 'node:assert/strict';
import { speedFor, BASE_W, PERFECT } from '../assets/js/components/rules.js';
import { withAlpha } from '../assets/js/components/blocks.js';
import { blockColor } from '../assets/js/core/cosmetics.js';

test('blocks speed up with height but stay capped', () => {
  assert.ok(speedFor(10) > speedFor(0));
  assert.equal(speedFor(500), 300);
});

test('the base block is wide enough to be fair', () => {
  assert.ok(BASE_W > 100);
  assert.ok(PERFECT >= 2);
});

test('withAlpha handles hex and hsl colours', () => {
  assert.equal(withAlpha('#ffffff', 0.5), '#ffffff80');
  assert.equal(withAlpha('hsl(10, 78%, 58%)', 0.5), 'hsla(10, 78%, 58%, 0.5)');
});

test('block colours cycle through a palette and rainbow', () => {
  assert.equal(blockColor({ blocks: ['#111111', '#222222'] }, 3), '#222222');
  assert.ok(blockColor({ rainbow: true }, 2, 1).startsWith('hsl('));
});