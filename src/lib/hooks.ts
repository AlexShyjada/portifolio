'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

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

/** Troca automática: a barra animada em CSS marca o tempo e avisa quando acaba. */
export function useAutoplay<T extends Element>(count: number) {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const next = useCallback(() => setActive((i) => (i + 1) % count), [count]);
  const select = useCallback((i: number) => setActive((i + count) % count), [count]);
  return { ref, active, paused, setPaused, running: visible && !paused, next, select };
}
