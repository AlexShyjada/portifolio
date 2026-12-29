'use client';

import { useEffect, useState } from 'react';
import { audiences, clients } from '@/data/site';
import { prefersCalm, useSeen } from '@/lib/hooks';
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

export function Clients() {
  const half = clients.length / 2;
  const [flipped, setFlipped] = useState(false);
  const { ref, seen } = useSeen<HTMLDivElement>();
  useEffect(() => {
    if (!seen || prefersCalm()) return;
    const t = setInterval(() => setFlipped((f) => !f), 4000);
    return () => clearInterval(t);
  }, [seen]);
  return (
    <Section className="clients" labelledby="clientes-t">
      <div className="head">
        <Eyebrow>Clientes</Eyebrow>
        <h2 id="clientes-t">Interfaces desenhadas<br />para <span className="sr">{audiences.join(', ')}</span><Typer /></h2>
      </div>
      <div className="tray clients__box" ref={ref}>
        <ul className={cx('clients__grid', flipped && 'is-flipped')}>
          {clients.slice(0, half).map((c, i) => (
            <li key={c} style={{ '--i': i } as React.CSSProperties}><span className="flip"><span>{c}</span><span>{clients[i + half]}</span></span></li>
          ))}
        </ul>
        <div className="clients__cta grad-1 on-dark">
          <p><span className="tint">O próximo projeto desta lista</span> pode ser o da sua empresa.</p>
          <PillCta text="Vamos conversar" />
        </div>
      </div>
    </Section>
  );
}
