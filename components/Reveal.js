'use client';
import { useLayoutEffect } from 'react';
import { usePathname } from 'next/navigation';

// Fades elements marked data-reveal into view as they scroll on screen.
// Visitors who prefer reduced motion, or have no JavaScript, simply see everything.
export default function Reveal() {
  const path = usePathname();
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    const items = [...document.querySelectorAll('[data-reveal]:not(.in)')];
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    for (const el of items) {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('in', 'seen'); // already on screen: no animation
      else io.observe(el);
    }
    root.classList.add('reveal-ready');
    return () => io.disconnect();
  }, [path]);
  return null;
}
