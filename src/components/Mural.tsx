'use client';

import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { sized } from '@/lib/imagem';
import { cx } from './ui';
import { Zoom } from './Zoom';

type Shot = { src: string; w: number; h: number };

/** Colunas de telas de celular que sobem e descem em velocidades diferentes. Só se movem quando estão na tela. */
export function Mural({ shots, bg, alt }: { shots: Shot[]; bg: string; alt: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    o.observe(root.current!);
    return () => o.disconnect();
  }, []);
  // Cada coluna começa em uma tela diferente.
  const columns = [0, 2, 4, 1].map((from) => shots.map((_, i) => shots[(from + i) % shots.length]));
  return (
    <div className={cx('mural', (paused || !seen) && 'is-paused')} style={{ background: bg }} ref={root}>
      <div className="mural__cols" role="img" aria-label={alt}>
        {columns.map((c, i) => (
          <div className="mural__col" key={i}>
            {[...c, ...c].map((s, k) => <img key={k} {...sized(s.src, s.w, '(min-width: 1400px) 286px, 200px')} alt="" decoding="async" width={s.w} height={s.h} loading="lazy" draggable={false} />)}
          </div>
        ))}
      </div>
      <Zoom label="Ampliar as telas" shots={shots.map((s, i) => ({ ...s, alt: `Tela ${i + 1} de ${shots.length}. ${alt}` }))} />
      <button type="button" className="mural__toggle" onClick={() => setPaused(!paused)} aria-label={paused ? 'Retomar o movimento das telas' : 'Pausar o movimento das telas'}>
        {paused ? <Play size={20} aria-hidden="true" /> : <Pause size={20} aria-hidden="true" />}
      </button>
    </div>
  );
}
