'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { cx } from './ui';

/** Lista que vira carrossel no celular, com setas e pontos. Em telas maiores é uma grade comum. */
export function Slider({ className, label, count, children }: { className: string; label: string; count: number; children: React.ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const [scrolls, setScrolls] = useState(false);
  useEffect(() => {
    const el = track.current!;
    const ro = new ResizeObserver(() => setScrolls(el.scrollWidth > el.clientWidth + 1));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const step = () => { const [a, b] = track.current!.children as unknown as HTMLElement[]; return b.offsetLeft - a.offsetLeft; };
  const go = (i: number) => track.current!.scrollTo({ left: i * step(), behavior: 'smooth' });
  return (
    <div className="slider">
      <ul className={className} ref={track} tabIndex={scrolls ? 0 : undefined} aria-label={label}
        onScroll={(e) => { const el = e.currentTarget; setAt(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 ? count - 1 : Math.round(el.scrollLeft / step())); }}>
        {children}
      </ul>
      <div className="slider__nav">
        <button type="button" className="square" aria-label="Anterior" disabled={at === 0} onClick={() => go(at - 1)}><ChevronLeft size={20} aria-hidden="true" /></button>
        <button type="button" className="square" aria-label="Próximo" disabled={at === count - 1} onClick={() => go(at + 1)}><ChevronRight size={20} aria-hidden="true" /></button>
        <span aria-hidden="true">{Array.from({ length: count }, (_, i) => <i key={i} className={cx(i === at && 'on')} />)}</span>
      </div>
    </div>
  );
}
