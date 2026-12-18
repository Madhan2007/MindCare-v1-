export type WipeDirection = 'none' | 'up' | 'down' | 'left' | 'right' | 'center';

export const WIPES: Record<Exclude<WipeDirection, 'none'>, string> = {
  up: 'linear-gradient(to top, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))',
  down: 'linear-gradient(to bottom, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))',
  left: 'linear-gradient(to left, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))',
  right: 'linear-gradient(to right, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))',
  center:
    'radial-gradient(farthest-corner at 50% 50%, #000 calc(var(--ac-wipe) * 140% - 40%), transparent calc(var(--ac-wipe) * 140%))',
};

export function clampThreshold(threshold: number): number {
  if (!Number.isFinite(threshold)) return 0.1;
  return Math.min(1, Math.max(0, threshold));
}

export function computeScrollStart(threshold: number): string {
  const pct = (1 - clampThreshold(threshold)) * 100;
  return `top ${Number(pct.toFixed(4))}%`;
}

export function computeScrollEnd(threshold: number): string {
  const pct = Math.max((1 - clampThreshold(threshold)) * 100 - 45, 5);
  return `top ${Number(pct.toFixed(4))}%`;
}

export function resolveWipeMask(wipe: WipeDirection): string | undefined {
  if (wipe === 'none') return undefined;
  return WIPES[wipe];
}
