import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanRun, checkRun, maxScore } from '../api/game.js';

test('a run needs a score and perfects', () => {
  assert.deepEqual(cleanRun({ score: 30, perfects: 4 }), { score: 30, perfects: 4 });
  assert.equal(cleanRun({ score: 30 }), null);
  assert.equal(cleanRun({ score: -1, perfects: 0 }), null);
});

test('a fair run passes', () => {
  assert.equal(checkRun({ score: 60, perfects: 12 }, 60), null);
});

test('floors faster than a player can tap are refused', () => {
  assert.equal(checkRun({ score: 200, perfects: 0 }, 20), 'score-high');
  assert.ok(maxScore(60) > maxScore(30));
});

test('perfects cannot outnumber floors', () => {
  assert.equal(checkRun({ score: 10, perfects: 11 }, 60), 'perfects');
});

test('runs that are too short are refused', () => {
  assert.equal(checkRun({ score: 0, perfects: 0 }, 1), 'too-short');
});