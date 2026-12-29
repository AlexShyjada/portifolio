'use client';

import { useEffect } from 'react';
import { prefersCalm } from '@/lib/hooks';

/** Marca com data-in os blocos [data-reveal] que entram na tela e conta os [data-count] dentro deles. */
export function Reveals() {
  useEffect(() => {
    const calm = prefersCalm();
    const count = (el: HTMLElement) => {
      const end = Number(el.dataset.count), digits = Number(el.dataset.decimals ?? 0), t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 1600);
        el.textContent = (end * (1 - (1 - p) ** 3)).toLocaleString('pt-BR', { minimumFractionDigits: digits, maximumFractionDigits: digits });
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        io.unobserve(target);
        target.setAttribute('data-in', '');
        if (!calm) target.querySelectorAll<HTMLElement>('[data-count]').forEach(count);
      }
    }, { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
