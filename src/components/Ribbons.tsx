'use client';

import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const phrase = 'RANCHO · MANUTENÇÃO · SALVATAGEM · TRIPULAÇÃO • SEU SETOR DE COMPRAS NA COSTA BAIANA • ';

/** Onda com meio período `half`, em volta de `y`; `dip` positivo começa descendo. */
const wave = (from: number, half: number, y: number, dip: number) => {
  let d = `M${from} ${y}`;
  for (let i = 0; i < 7; i++) {
    const x = from + i * half;
    const c = y + (i % 2 ? -dip : dip);
    d += ` C${x + half / 3} ${c} ${x + (2 * half) / 3} ${c} ${x + half} ${y}`;
  }
  return d;
};

const sizes = [
  { id: 'd', box: '875 -5 1000 215', from: -550, half: 550, dip: 42.67 },
  { id: 'm', box: '0 -4.3 557 193', from: -350, half: 350, dip: 34.67 },
];

/** As duas faixas onduladas do site da Bahia Vessel, com o texto correndo. Só se movem quando estão na tela. */
export function Ribbons({ photo, alt }: { photo: string; alt: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(false);
  const at = useRef(0);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    o.observe(root.current!);
    return () => o.disconnect();
  }, []);
  useEffect(() => {
    if (paused || !seen || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const paths = [...root.current!.querySelectorAll('textPath')].filter((p) => p.getClientRects().length);
    let last = 0;
    let frame = requestAnimationFrame(function move(now) {
      if (last) at.current += Math.min(now - last, 100) / 1000;
      last = now;
      for (const p of paths) {
        // Lida a cada quadro, porque a largura muda quando a fonte carrega.
        const loop = (p as SVGTextPathElement).getSubStringLength(0, phrase.length);
        if (loop) p.setAttribute('startOffset', String(-((at.current * Number(p.getAttribute('data-speed'))) % loop)));
      }
      frame = requestAnimationFrame(move);
    });
    return () => cancelAnimationFrame(frame);
  }, [paused, seen]);
  return (
    <div className="ribbons" ref={root}>
      <div role="img" aria-label={alt}>
        <img src={photo} alt="" width={1595} height={235} loading="lazy" />
        {sizes.map((s) => (
          <svg key={s.id} className={`ribbons__${s.id}`} viewBox={s.box} aria-hidden="true">
            {[{ c: '#0c224d', y: 120, dip: s.dip, v: 24 }, { c: '#82262d', y: 132, dip: -s.dip, v: 40 }].map((r, i) => (
              <g key={r.c}>
                <path id={`faixa-${s.id}${i}`} d={wave(s.from, s.half, r.y, r.dip)} fill="none" stroke={r.c} strokeWidth="48.7" />
                <text><textPath href={`#faixa-${s.id}${i}`} data-speed={r.v}>{phrase.repeat(6)}</textPath></text>
              </g>
            ))}
          </svg>
        ))}
      </div>
      <button type="button" className="mural__toggle" onClick={() => setPaused(!paused)} aria-label={paused ? 'Retomar o movimento das faixas' : 'Pausar o movimento das faixas'}>
        {paused ? <Play size={20} aria-hidden="true" /> : <Pause size={20} aria-hidden="true" />}
      </button>
    </div>
  );
}
