import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampThreshold,
  computeScrollEnd,
  computeScrollStart,
  resolveWipeMask,
} from './animatedContent';

test('clampThreshold bounds values between 0 and 1 and handles non-finite inputs', () => {
  assert.equal(clampThreshold(0.1), 0.1);
  assert.equal(clampThreshold(-0.5), 0);
  assert.equal(clampThreshold(1.8), 1);
  assert.equal(clampThreshold(Number.NaN), 0.1);
});

test('computeScrollStart and computeScrollEnd map threshold to viewport percentages', () => {
  assert.equal(computeScrollStart(0.1), 'top 90%');
  assert.equal(computeScrollStart(0), 'top 100%');
  assert.equal(computeScrollStart(1), 'top 0%');

  assert.equal(computeScrollEnd(0.1), 'top 45%');
  assert.equal(computeScrollEnd(0.8), 'top 5%');
});

test('resolveWipeMask returns undefined for none and gradient mask strings for directional wipes', () => {
  assert.equal(resolveWipeMask('none'), undefined);
  assert.ok(resolveWipeMask('up')?.includes('linear-gradient(to top'));
  assert.ok(resolveWipeMask('center')?.includes('radial-gradient'));
});
