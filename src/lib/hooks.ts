'use client';

import { useEffect, useRef, useState } from 'react';

export const prefersCalm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Fica verdadeiro na primeira vez que o elemento aparece na tela. */
export function useSeen<T extends Element>(margin = '0px 0px -12% 0px') {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: margin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [margin]);
  return { ref, seen };
}
