import test from 'node:test';
import assert from 'node:assert/strict';
import { clamp01, noiseFor, smoothstep, toSeconds } from './fadeContent';

test('toSeconds converts values > 10 from milliseconds to seconds', () => {
  assert.equal(toSeconds(1.2), 1.2);
  assert.equal(toSeconds(10), 10);
  assert.equal(toSeconds(800), 0.8);
});

test('clamp01 and smoothstep bound values smoothly between 0 and 1', () => {
  assert.equal(clamp01(-0.2), 0);
  assert.equal(clamp01(1.4), 1);
  assert.equal(clamp01(0.45), 0.45);
  assert.equal(smoothstep(0, 1, 0), 0);
  assert.equal(smoothstep(0, 1, 0.5), 0.5);
  assert.equal(smoothstep(0, 1, 1), 1);
});

test('noiseFor returns bounded turbulence config for mist, pixel, and dissolve', () => {
  const mist = noiseFor('mist', 400);
  assert.equal(mist.octaves, 3);
  assert.equal(mist.blur, 10);
  assert.ok(mist.frequency >= 0.004 && mist.frequency <= 0.02);

  const pixel = noiseFor('pixel', 512);
  assert.equal(pixel.block % 2, 0);
  assert.ok(pixel.block >= 6 && pixel.block <= 24);

  const dissolve = noiseFor('dissolve', 300);
  assert.equal(dissolve.frequency, 0.6);
  assert.equal(dissolve.block, 0);
});
