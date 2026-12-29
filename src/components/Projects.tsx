'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { caseGroups, cases } from '@/data/site';
import { Screen } from './Screen';
import { cx, Eyebrow, Section } from './ui';

export function Projects() {
  const track = useRef<HTMLUListElement>(null);
  const [group, setGroup] = useState<(typeof caseGroups)[number]['id']>(caseGroups[0].id);
  const [at, setAt] = useState(0);
  const items = cases.filter((c) => c.group === group);
  const pick = (id: typeof group) => { track.current!.scrollTo({ left: 0, behavior: 'instant' }); setAt(0); setGroup(id); };
  const onKey = (e: React.KeyboardEvent) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const i = caseGroups.findIndex((g) => g.id === group);
    const { id } = caseGroups[(i + d + caseGroups.length) % caseGroups.length];
    pick(id);
    document.getElementById(`tab-${id}`)?.focus();
  };
  const step = () => { const [a, b] = track.current!.children as unknown as HTMLElement[]; return b.offsetLeft - a.offsetLeft; };
  const go = (i: number) => track.current!.scrollTo({ left: i * step(), behavior: 'smooth' });
  return (
    <Section id="projetos" className="projects" labelledby="projetos-t">
      <div className="head">
        <Eyebrow>Projetos</Eyebrow>
        <h2 id="projetos-t">Cada público tem uma pressa. <span className="soft">Cada tela tem uma prioridade.</span></h2>
        <p className="lead">Conheça alguns projetos para universidades, cassinos e times de produto.</p>
      </div>
      <div className="segments" role="tablist" aria-label="Tipo de projeto" onKeyDown={onKey}>
        {caseGroups.map((g) => <button key={g.id} type="button" role="tab" id={`tab-${g.id}`} aria-controls="painel-projetos" aria-selected={g.id === group} tabIndex={g.id === group ? 0 : -1} onClick={() => pick(g.id)}>{g.label}</button>)}
      </div>
      <div className="carousel" key={group} role="tabpanel" id="painel-projetos" aria-labelledby={`tab-${group}`}>
        <ul className="carousel__track" ref={track} tabIndex={0} aria-label="Projetos, role para o lado"
          onScroll={(e) => setAt(Math.min(items.length - 1, Math.round(e.currentTarget.scrollLeft / step())))}>
          {items.map((c, i) => (
            <li key={c.name} className={cx(`case--${c.kind}`, i === at && 'is-active')} aria-label={c.name}>
              <span className="tag">{c.tag}</span>
              {c.image ? <img src={c.image} alt={`Tela do projeto ${c.name}`} loading="lazy" /> : <div className="case__screen"><Screen kind={c.kind} /></div>}
            </li>
          ))}
        </ul>
        <div className="carousel__foot">
          <div className="carousel__captions">
            {items.map((c, i) => (
              <div key={c.name} className={cx('caption', i === at && 'is-active')}>
                <h3>{c.name}</h3>
                <p className="caption__context">{c.context}</p>
                <p>{c.summary}</p>
                <ul className="bullets">{c.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="carousel__nav">
            <button type="button" className="square" aria-label="Projeto anterior" aria-disabled={at === 0} onClick={() => go(Math.max(0, at - 1))}><ChevronLeft size={20} aria-hidden="true" /></button>
            <button type="button" className="square" aria-label="Próximo projeto" aria-disabled={at === items.length - 1} onClick={() => go(Math.min(items.length - 1, at + 1))}><ChevronRight size={20} aria-hidden="true" /></button>
          </div>
        </div>
      </div>
    </Section>
  );
}
