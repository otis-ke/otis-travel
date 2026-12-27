import { useEffect } from 'react';

// Gives every drawn scene --p: 1 as it enters at the bottom, 0 in the middle, -1 as it leaves.
// The hero gets --h, its own journey from 0 to 1.
export default function useParallax(key) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let queued = false;
    const move = () => {
      queued = false;
      const high = window.innerHeight;
      document.querySelectorAll('[data-scene]').forEach((el) => {
        const b = el.getBoundingClientRect();
        if (b.bottom < -80 || b.top > high + 80) return;
        el.style.setProperty('--p', ((b.top + b.height / 2 - high / 2) / (high / 2 + b.height / 2)).toFixed(3));
      });
      const hero = document.querySelector('.hero');
      if (hero) hero.style.setProperty('--h', Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / (hero.offsetHeight - high))).toFixed(4));
    };
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(move); } };
    move();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => { window.removeEventListener('scroll', ask); window.removeEventListener('resize', ask); };
  }, [key]);
}
