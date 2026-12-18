import test from 'node:test';
import assert from 'node:assert/strict';
import { controls, DEFAULT_KEYS } from '../assets/js/core/controls.js';

test('keys start on the defaults', () => {
  assert.deepEqual(controls.keys('drop'), DEFAULT_KEYS.drop);
  assert.equal(controls.actionForKey('Space'), 'drop');
  assert.equal(controls.actionForKey('KeyP'), 'pause');
});

test('binding a key moves it from any other action', () => {
  assert.equal(controls.setKey('pause', 2, 'Space'), true);
  assert.equal(controls.actionForKey('Space'), 'pause');
  assert.equal(controls.keys('drop')[0], '');
});

test('reserved and invalid keys are refused', () => {
  assert.equal(controls.setKey('drop', 0, 'Tab'), false);
  assert.equal(controls.setKey('drop', 0, 'bad key!'), false);
  assert.equal(controls.setKey('nope', 0, 'KeyZ'), false);
});