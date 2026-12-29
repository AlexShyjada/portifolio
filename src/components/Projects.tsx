'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { cases } from '@/data/site';
import { Screen } from './Screen';
import { SiteViewer } from './SiteViewer';
import { cx, Eyebrow, Section } from './ui';

export function Projects() {
  const track = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const step = () => { const [a, b] = track.current!.children as unknown as HTMLElement[]; return b.offsetLeft - a.offsetLeft; };
  const go = (i: number) => track.current!.scrollTo({ left: i * step(), behavior: 'smooth' });
  return (
    <Section id="projetos" className="projects" labelledby="projetos-t">
      <div className="head">
        <Eyebrow>Projetos</Eyebrow>
        <h2 id="projetos-t">Cada público tem uma pressa. <span className="soft">Cada tela tem uma prioridade.</span></h2>
        <p className="lead">Conheça alguns projetos para universidades, cassinos e times de produto.</p>
      </div>
      <div className="carousel" role="group" aria-roledescription="carrossel" aria-label="Projetos">
        <ul className="carousel__track" ref={track} tabIndex={0} aria-label="Projetos, role para o lado"
          onScroll={(e) => setAt(Math.min(cases.length - 1, Math.round(e.currentTarget.scrollLeft / step())))}>
          {cases.map((c, i) => (
            <li key={c.name} style={{ background: c.bg }} className={cx(c.kind && `case--${c.kind}`, i === at && 'is-active')} aria-label={c.name}>
              <span className="tag">{c.tag}</span>
              <div className="case__screen">{c.image ? <img src={c.image} alt={`Tela do projeto ${c.name}`} loading="lazy" /> : c.kind && <Screen kind={c.kind} />}</div>
            </li>
          ))}
        </ul>
        <div className="carousel__foot">
          <div className="carousel__captions">
            {cases.map((c, i) => (
              <div key={c.name} className={cx('caption', i === at && 'is-active')}>
                <h3>{c.name}</h3>
                <p>{c.summary}</p>
                <ul className="bullets">{c.points.map((p) => <li key={p}>{p}</li>)}</ul>
                {c.shots && <ul className="shots" tabIndex={0} aria-label={`Telas do projeto ${c.name}, role para o lado`}>{c.shots.map((s) => <li key={s.src}><img src={s.src} alt={s.alt} width={390} height={640} loading="lazy" /></li>)}</ul>}
                {c.site && <SiteViewer id={c.id} name={c.name} src={c.site} notes={c.notes} />}
              </div>
            ))}
          </div>
          <div className="carousel__nav">
            <button type="button" className="square" aria-label="Projeto anterior" aria-disabled={at === 0} onClick={() => go(Math.max(0, at - 1))}><ChevronLeft size={20} aria-hidden="true" /></button>
            <button type="button" className="square" aria-label="Próximo projeto" aria-disabled={at === cases.length - 1} onClick={() => go(Math.min(cases.length - 1, at + 1))}><ChevronRight size={20} aria-hidden="true" /></button>
          </div>
        </div>
      </div>
    </Section>
  );
}
