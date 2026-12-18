export interface NavbarScrollOptions {
  liftThreshold?: number;
  dockThreshold?: number;
}

/**
 * Computes whether the floating navbar should be in its lifted state,
 * using hysteresis so small scroll oscillations near the threshold do not flicker.
 */
export function shouldLiftNavbar(
  scrollY: number,
  currentlyLifted: boolean,
  options: NavbarScrollOptions = {}
): boolean {
  const liftThreshold = options.liftThreshold ?? 24;
  const dockThreshold = options.dockThreshold ?? 12;

  if (!Number.isFinite(scrollY) || scrollY <= 0) {
    return false;
  }

  if (currentlyLifted) {
    return scrollY > dockThreshold;
  }

  return scrollY > liftThreshold;
}
