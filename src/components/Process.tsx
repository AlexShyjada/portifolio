'use client';

import { ChevronDown } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { steps } from '@/data/site';
import { prefersCalm } from '@/lib/hooks';
import { ProcessArt } from './ProcessArt';
import { Words } from './Words';
import { ContactButton, cx, Eyebrow, Section } from './ui';

/** Como é um projeto freelance: quatro etapas que passam sozinhas, uma aberta por vez. */
export function Process() {
  const [at, setAt] = useState(0);
  const [auto, setAuto] = useState(false);
  const [near, setNear] = useState(false);
  const list = useRef<HTMLOListElement>(null);
  const from = useRef<number>(undefined);

  /** Ao tocar, a etapa aberta fica inteira na tela, com a imagem dela. */
  const reveal = (i: number, was: number) => {
    // A altura ainda está mudando: conta onde a etapa vai parar. Todos os painéis têm a mesma altura.
    const step = list.current!.children[i], head = step.querySelector('.step__head')!.getBoundingClientRect();
    const panel = step.querySelector<HTMLElement>('.step__body')!.offsetHeight;
    const top = head.top - (was < i ? list.current!.children[was].querySelector('.step__panel')!.getBoundingClientRect().height : 0);
    const bottom = top + head.height + panel;
    const roof = document.querySelector('.header')!.getBoundingClientRect().bottom + 16;
    const by = top < roof ? top - roof : Math.min(top - roof, Math.max(0, bottom + 16 - innerHeight));
    if (by) scrollBy({ top: by, behavior: prefersCalm() ? 'instant' : 'smooth' });
  };

  useEffect(() => {
    setAuto(!prefersCalm());
    // Só conta o tempo com as etapas à vista.
    const o = new IntersectionObserver(([e]) => setNear(e.intersectionRatio > 0.6), { threshold: [0.6, 0.65] });
    o.observe(list.current!);
    // A altura do conteúdo, em pixels, para o painel crescer até ela.
    const body = list.current!.querySelector<HTMLElement>('.step__body')!;
    const size = new ResizeObserver(() => list.current!.style.setProperty('--painel', `${body.offsetHeight}px`));
    size.observe(body);
    return () => { o.disconnect(); size.disconnect(); };
  }, []);

  useLayoutEffect(() => {
    if (from.current !== undefined) reveal(at, from.current);
    from.current = undefined;
  }, [at]);

  return (
    <Section id="processo" className="process" labelledby="processo-t">
      <div className="process__grid">
        <div className="head">
          <Eyebrow>Projetos freelance</Eyebrow>
          <h2 id="processo-t" data-in="" data-kind="title"><Words>Como é fazer <span className="soft">um projeto comigo.</span></Words></h2>
        </div>
        <button type="button" className="motion-toggle" aria-pressed={!auto} onClick={() => setAuto(!auto)}>Pausar a passagem das etapas</button>
        <div className="process__media" data-in="" data-kind="pixel">
          {steps.map((s, i) => <ProcessArt key={s.label} step={i + 1} on={i === at} />)}
        </div>
        <ol className={cx('stages', auto && near && 'is-running')} ref={list}>
          {steps.map((s, i) => (
            <li key={s.label} data-in="" className={cx('step', i === at && 'is-open')}>
              <h3 className="step__head">
                <button type="button" id={`etapa-${i + 1}`} aria-expanded={i === at} aria-controls={`etapa-${i + 1}-texto`} onClick={() => { setAuto(false); if (i !== at) from.current = at; setAt(i); }}>
                  <b aria-hidden="true">0{i + 1}</b>{s.label}<ChevronDown size={20} aria-hidden="true" />
                </button>
              </h3>
              <div className="step__panel" id={`etapa-${i + 1}-texto`} role="region" aria-labelledby={`etapa-${i + 1}`}>
                <div className="step__body">
                  <div className="step__art" data-in={i ? undefined : ''} data-kind="pixel"><ProcessArt step={i + 1} on={i === at} /></div>
                  {steps.map((t) => (
                    <div key={t.label} className="step__text" aria-hidden={t !== s || undefined}>
                      <p>{t.text}</p>
                      <p className="step__result">Você recebe {t.result}</p>
                    </div>
                  ))}
                </div>
              </div>
              {auto && i === at && <span className="bar" aria-hidden="true"><i onAnimationEnd={() => setAt((at + 1) % steps.length)} /></span>}
            </li>
          ))}
        </ol>
        <ContactButton rise text="Falar sobre um projeto" />
      </div>
    </Section>
  );
}
