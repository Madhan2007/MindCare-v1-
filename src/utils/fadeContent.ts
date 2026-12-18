export type FadeEffect = 'fade' | 'focus' | 'develop' | 'dissolve' | 'mist' | 'pixel';

export const NOISE_EFFECTS: readonly FadeEffect[] = ['dissolve', 'mist', 'pixel'];

export const FADE_CURVE_LEVELS = Array.from(
  { length: 33 },
  (_, i) => 1 / (1 + Math.exp(-10.8 * (i / 32 - 0.5)))
);

export function toSeconds(value: number): number {
  return typeof value === 'number' && value > 10 ? value / 1000 : value;
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(Math.max(value, 0), 1);
}

export function smoothstep(from: number, to: number, value: number): number {
  if (to === from) return value >= to ? 1 : 0;
  const t = clamp01((value - from) / (to - from));
  return t * t * (3 - 2 * t);
}

export interface NoiseConfig {
  frequency: number;
  octaves: number;
  edge: number;
  blur: number;
  block: number;
}

export function noiseFor(kind: FadeEffect, size: number): NoiseConfig {
  const safeSize = Math.max(size, 1);
  if (kind === 'mist') {
    return {
      frequency: Math.min(Math.max(4 / safeSize, 0.004), 0.02),
      octaves: 3,
      edge: 0.35,
      blur: 10,
      block: 0,
    };
  }
  if (kind === 'pixel') {
    const block = 2 * Math.round(Math.min(Math.max(safeSize / 32, 6), 24) / 2);
    return { frequency: 0.5 / block, octaves: 1, edge: 0.06, blur: 0, block };
  }
  return { frequency: 0.6, octaves: 1, edge: 0.15, blur: 0, block: 0 };
}
