import { useEffect } from 'react';

const SPOTLIGHT = '.spotlight';
const MAGNETIC = '[data-magnetic]';

function reducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Global cursor tracker for the `.spotlight` (border glow) and
 * `[data-magnetic]` (CTA pull) utility classes. Mount once near the
 * app root; any element carrying those classes picks it up.
 */
export function useMicroInteractions() {
  useEffect(() => {
    if (reducedMotion()) return;

    let currentMagnetic: HTMLElement | null = null;

    const clearMagnetic = (el: HTMLElement) => {
      el.style.setProperty('--mag-x', '0px');
      el.style.setProperty('--mag-y', '0px');
    };

    const onMove = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (!target || typeof target.closest !== 'function') return;

      const spot = target.closest<HTMLElement>(SPOTLIGHT);
      if (spot) {
        const rect = spot.getBoundingClientRect();
        spot.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
        spot.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
      }

      const mag = target.closest<HTMLElement>(MAGNETIC);
      if (mag !== currentMagnetic && currentMagnetic) clearMagnetic(currentMagnetic);
      currentMagnetic = mag;
      if (mag) {
        const rect = mag.getBoundingClientRect();
        mag.style.setProperty(
          '--mag-x',
          `${(e.clientX - (rect.left + rect.width / 2)) * 0.18}px`
        );
        mag.style.setProperty(
          '--mag-y',
          `${(e.clientY - (rect.top + rect.height / 2)) * 0.18}px`
        );
      }
    };

    const reset = () => {
      if (currentMagnetic) clearMagnetic(currentMagnetic);
      currentMagnetic = null;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', reset);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', reset);
    };
  }, []);
}
