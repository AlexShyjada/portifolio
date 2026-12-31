'use client';

import { useEffect, useRef } from 'react';
import { steps } from '@/data/site';
import { prefersCalm } from '@/lib/hooks';
import { ProcessArt } from './ProcessArt';
import { ContactButton, cx, Eyebrow, Section } from './ui';

/** Como é um projeto freelance: cartões que param na tela e são cobertos pelo seguinte. */
export function Process() {
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    if (prefersCalm()) return;
    const cards = [...list.current!.children] as HTMLElement[];
    // A sombra é um elemento só: mudar a opacidade dela não recalcula o resto do cartão.
    const shades = cards.map((c) => c.querySelector<HTMLElement>('.step__shade')!);
    let queued = false;
    const read = () => {
      queued = false;
      const tops = cards.map((c) => c.getBoundingClientRect());
      cards.forEach((c, i) => {
        const next = tops[i + 1];
        const covered = next ? Math.min(1, Math.max(0, (tops[i].bottom - next.top) / tops[i].height)) : 0;
        shades[i].style.opacity = (covered * 0.3).toFixed(3);
      });
    };
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(read); } };
    read();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => { removeEventListener('scroll', queue); removeEventListener('resize', queue); };
  }, []);

  return (
    <Section id="processo" className="process" labelledby="processo-t">
      <div className="process__head">
        <div className="head">
          <Eyebrow>Projetos freelance</Eyebrow>
          <h2 id="processo-t">Como é fazer <span className="soft">um projeto comigo.</span></h2>
          <p className="lead">Também faço projetos freelance de sites, sistemas e marcas. São quatro etapas. Depois da conversa, você acompanha aqui uma mesma página, a da Bahia Vessel, até o site no ar.</p>
        </div>
        <ContactButton text="Falar sobre um projeto" />
      </div>
      <ol className="stages" ref={list}>
        {steps.map((s, i) => (
          <li key={s.label} className="step">
            <div className="step__in">
              <div className="step__media">
                <ProcessArt step={i + 1} />
              </div>
              <div className="step__text">
                <p className="step__line" aria-hidden="true">{steps.map((x, n) => <i key={x.label} className={cx(n <= i && 'on')} />)}</p>
                <p className="pixel"><span className="sr">Etapa </span>{i + 1}. {s.label}</p>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <p className="step__result"><b>O que você recebe</b>{s.result}</p>
              </div>
              <i className="step__shade" aria-hidden="true" />
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
