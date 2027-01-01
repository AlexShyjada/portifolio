'use client';

import { useEffect, useRef, useState } from 'react';
import { audiences, clients } from '@/data/site';
import { prefersCalm, useSeen } from '@/lib/hooks';
import { Words } from './Words';
import { cx, Eyebrow, PillCta, Section } from './ui';

function Typer() {
  const [text, setText] = useState(audiences[0]);
  const { ref, seen } = useSeen<HTMLSpanElement>();
  useEffect(() => {
    if (!seen || prefersCalm()) return;
    let word = 0, size = audiences[0].length, erasing = true, timer = 0;
    const tick = () => {
      size += erasing ? -1 : 1;
      let wait = erasing ? 35 : 70;
      if (erasing && size === 0) { erasing = false; word = (word + 1) % audiences.length; wait = 300; }
      else if (!erasing && size === audiences[word].length) { erasing = true; wait = 1800; }
      setText(audiences[word].slice(0, size));
      timer = window.setTimeout(tick, wait);
    };
    timer = window.setTimeout(tick, 1800);
    return () => clearTimeout(timer);
  }, [seen]);
  return <span className="soft typer" aria-hidden="true" ref={ref}>{text}</span>;
}

const Mark = ({ c }: { c: (typeof clients)[number] }) => c.logo ? <img src={c.logo} alt={c.name} width={c.w} height={c.h} style={{ '--w': c.w } as React.CSSProperties} /> : <>{c.name}</>;

export function Clients() {
  const half = clients.length / 2;
  const [flipped, setFlipped] = useState(false);
  const flow = useRef<HTMLDivElement>(null);
  const { ref, seen } = useSeen<HTMLDivElement>();
  useEffect(() => {
    if (!seen || prefersCalm()) return;
    const t = setInterval(() => setFlipped((f) => !f), 4000);
    return () => clearInterval(t);
  }, [seen]);
  return (
    <Section className="clients" labelledby="clientes-t">
      <div className="head">
        <Eyebrow>Empresas e projetos</Eyebrow>
        <h2 id="clientes-t" data-in="" data-kind="title"><Words>Interfaces projetadas<br />para <span className="sr">{audiences.join(', ')}</span><Typer /></Words></h2>
      </div>
      <div className="tray clients__box" ref={ref} data-in="">
        <div className="clients__flow" ref={flow}>
          <button type="button" className="motion-toggle" onClick={() => flow.current!.classList.toggle('is-paused')}>Pausar ou retomar as logos</button>
          {[clients.slice(0, half), clients.slice(half)].map((row, r) => (
            <div key={r} className="clients__row">
              {[0, 1].map((copy) => <ul key={copy} aria-hidden={copy === 1 || undefined}>{row.map((c) => <li key={c.name}><Mark c={c} /></li>)}</ul>)}
            </div>
          ))}
        </div>
        <ul className={cx('clients__grid', flipped && 'is-flipped')}>
          {clients.slice(0, half).map((c, i) => (
            <li key={c.name} style={{ '--i': i } as React.CSSProperties}><span className="flip"><span><Mark c={c} /></span><span><Mark c={clients[i + half]} /></span></span></li>
          ))}
        </ul>
        <div className="clients__cta grad-1 on-dark">
          <p><span className="tint">O próximo nome desta lista pode ser o da sua empresa.</span> Me conte qual produto você quer melhorar.</p>
          <PillCta text="Vamos conversar" />
        </div>
      </div>
    </Section>
  );
}
