'use client';

import { useRef } from 'react';
import { cases } from '@/data/site';
import { sized } from '@/lib/imagem';
import { cx } from './ui';

const screens = cases.flatMap((c) => c.desk ?? []);

/** Faixa contínua de telas. O cursor vira um rótulo, e o botão de pausa aparece ao navegar por teclado. */
export function Marquee({ reverse }: { reverse?: boolean }) {
  const pill = useRef<HTMLSpanElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !pill.current || !root.current) return;
    const r = root.current.getBoundingClientRect();
    pill.current.style.translate = `${e.clientX - r.left}px ${e.clientY - r.top}px`;
  };
  return (
    <div className={cx('marquee', reverse && 'marquee--reverse')} ref={root} data-in="" data-kind="ticker" onPointerMove={move}>
      <button type="button" className="motion-toggle" onClick={() => root.current!.classList.toggle('is-paused')}>Pausar ou retomar a faixa de telas</button>
      <a className="marquee__link" href="#projetos" aria-label="Ver projetos">
        <span className="marquee__track">
          {[...screens, ...screens].map((src, i) => <span className="marquee__item" key={i}><img {...sized(src, 1000, '(min-width: 1200px) 500px, (min-width: 810px) 400px, 264px')} alt="" width={1000} height={1186} decoding="async" /></span>)}
        </span>
      </a>
      <span className="marquee__cursor" ref={pill} aria-hidden="true">Ver projetos</span>
    </div>
  );
}
