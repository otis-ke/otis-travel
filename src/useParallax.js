import { useEffect } from 'react';

// The opening pictures need to know how far down them you are: --h goes from 0 to 1.
export default function useParallax(key) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let queued = false;
    const move = () => {
      queued = false;
      const hero = document.querySelector('.hero');
      if (hero) hero.style.setProperty('--h', Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / (hero.offsetHeight - window.innerHeight))).toFixed(4));
    };
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(move); } };
    move();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => { window.removeEventListener('scroll', ask); window.removeEventListener('resize', ask); };
  }, [key]);
}
