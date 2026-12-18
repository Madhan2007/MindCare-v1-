import test from 'node:test';
import assert from 'node:assert/strict';
import { shouldLiftNavbar } from './navbarScroll';

test('navbar stays docked at scroll top and small offsets', () => {
  assert.equal(shouldLiftNavbar(0, false), false);
  assert.equal(shouldLiftNavbar(10, false), false);
  assert.equal(shouldLiftNavbar(24, false), false);
});

test('navbar lifts once scroll passes liftThreshold', () => {
  assert.equal(shouldLiftNavbar(25, false), true);
  assert.equal(shouldLiftNavbar(240, false), true);
});

test('navbar applies hysteresis so scrolling slightly above 24px stays lifted until <= 12px', () => {
  assert.equal(shouldLiftNavbar(20, true), true);
  assert.equal(shouldLiftNavbar(13, true), true);
  assert.equal(shouldLiftNavbar(12, true), false);
  assert.equal(shouldLiftNavbar(0, true), false);
});

test('navbar handles invalid or negative scroll positions safely', () => {
  assert.equal(shouldLiftNavbar(-5, true), false);
  assert.equal(shouldLiftNavbar(Number.NaN, true), false);
});
