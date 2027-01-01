'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { cases } from '@/data/site';
import { prefersCalm } from '@/lib/hooks';
import { sized } from '@/lib/imagem';
import { SiteViewer } from './SiteViewer';
import { arrive, arriving } from './StudyExit';
import type { HeroData } from './StudyHero';
import { StudyLink } from './StudyLink';
import { Words } from './Words';
import { cx, Eyebrow, Section } from './ui';

const count = cases.length;
const RIDE = 560;
const wrap = (i: number) => ((i % count) + count) % count;

/**
 * No celular, carrossel sem fim: os projetos aparecem três vezes seguidas e a posição volta para a série do meio sempre que a rolagem para.
 * Assim, qualquer projeto chega ao começo da faixa em telas de qualquer largura, e depois do último vem o primeiro.
 */
export function Projects({ heroes }: { heroes: Record<string, HeroData> }) {
  const track = useRef<HTMLUListElement>(null);
  const aim = useRef(count);
  const moving = useRef(false);
  const [at, setAt] = useState(0);
  const step = () => { const [a, b] = track.current!.children as unknown as HTMLElement[]; return b.offsetLeft - a.offsetLeft; };
  const jump = (sets: number) => { track.current!.scrollLeft += sets * count * step(); aim.current += sets * count; };
  const ride = useRef(0);
  const halt = () => { cancelAnimationFrame(ride.current); track.current!.style.scrollSnapType = ''; };
  /** Leva a faixa até o projeto: sai com calma e pousa devagar, no mesmo ritmo em qualquer aparelho. */
  const slide = () => {
    const el = track.current!;
    halt();
    moving.current = true;
    const [from, to] = [el.scrollLeft, aim.current * step()];
    if (prefersCalm()) { el.scrollTo({ left: to, behavior: 'instant' }); return; }
    el.style.scrollSnapType = 'none';
    let first = 0;
    const draw = (now: number) => {
      first ||= now;
      const t = Math.min(1, (now - first) / RIDE);
      el.scrollLeft = from + (to - from) * (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
      if (t < 1) ride.current = requestAnimationFrame(draw); else halt();
    };
    ride.current = requestAnimationFrame(draw);
  };
  const go = (by: number) => {
    if (aim.current + by < count - 1) jump(1);
    if (aim.current + by > 2 * count) jump(-1);
    aim.current += by;
    slide();
  };

  useEffect(() => {
    const el = track.current!;
    let timer = 0;
    // De volta de um estudo, a faixa já começa no projeto dele.
    const from = arriving();
    let shown = Math.max(0, cases.findIndex((c) => c.id === from));
    let width = 0;
    const settle = () => {
      // Se a animação dos botões parou no meio, termina o caminho.
      if (moving.current && Math.abs(el.scrollLeft - aim.current * step()) > 2) return slide();
      moving.current = false;
      aim.current = Math.round(el.scrollLeft / step());
      if (aim.current < count) jump(1);
      else if (aim.current >= 2 * count) jump(-1);
    };
    const scrolled = () => {
      if (!width || el.clientWidth !== width) return;
      shown = wrap(Math.round(el.scrollLeft / step()));
      setAt(shown);
      clearTimeout(timer);
      timer = window.setTimeout(settle, 160);
    };
    // Na entrada e quando a largura muda, mantém o mesmo projeto no começo da faixa.
    const size = new ResizeObserver(() => { width = el.clientWidth; if (!width) return; aim.current = count + shown; el.scrollLeft = aim.current * step(); });
    size.observe(el);
    const taken = () => { moving.current = false; halt(); };
    const hands = ['pointerdown', 'touchstart', 'wheel', 'keydown'] as const;
    arrive(cases.find((c) => c.id === from));
    for (const h of hands) el.addEventListener(h, taken, { passive: true });
    el.addEventListener('scroll', scrolled, { passive: true });
    return () => { size.disconnect(); halt(); clearTimeout(timer); el.removeEventListener('scroll', scrolled); for (const h of hands) el.removeEventListener(h, taken); };
  }, []);

  return (
    <Section id="projetos" className="projects" labelledby="projetos-t">
      <div className="head">
        <Eyebrow>Projetos</Eyebrow>
        <h2 id="projetos-t" data-in="" data-kind="title"><Words>Projetos que <span className="soft">já desenvolvi</span></Words></h2>
      </div>
      <div className="carousel" role="group" aria-roledescription="carrossel" aria-label="Projetos">
        <ul className="carousel__track" data-in="" data-kind="pixel" ref={track} tabIndex={0} aria-label="Projetos, role para o lado">
          {[...cases, ...cases, ...cases].map((c, i) => (
            <li key={i} style={{ background: c.bg }} className={cx(i % count === at && 'is-active')} aria-label={c.name} data-card={c.name} aria-hidden={Math.floor(i / count) !== 1 || undefined}>
              <span className="tag">{c.tag}</span>
              <div className="case__screen"><img {...sized(c.image, 1920, '(min-width: 1000px) 782px, 92vw')} alt={`Tela do projeto ${c.name}`} loading="lazy" decoding="async" /></div>
            </li>
          ))}
        </ul>
        <div className="carousel__foot" data-in="">
          <div className="carousel__captions">
            {cases.map((c, i) => (
              <div key={c.name} className={cx('caption', i === at && 'is-active')}>
                <h3>{c.name}</h3>
                <p>{c.summary}</p>
                {c.shots && !c.study && <ul className="shots" tabIndex={0} aria-label={`Telas do projeto ${c.name}, role para o lado`}>{c.shots.map((s) => <li key={s.src}><img src={s.src} alt={s.alt} width={390} height={640} loading="lazy" /></li>)}</ul>}
                <div className="caption__links">
                  {c.study && <StudyLink href={c.study} name={c.name} cover={c.cover} hero={heroes[c.id]} />}
                </div>
              </div>
            ))}
          </div>
          <div className="carousel__nav">
            <button type="button" className="square" aria-label="Projeto anterior" onClick={() => go(-1)}><ChevronLeft size={20} aria-hidden="true" /></button>
            <button type="button" className="square" aria-label="Próximo projeto" onClick={() => go(1)}><ChevronRight size={20} aria-hidden="true" /></button>
          </div>
        </div>
      </div>
      <Grid heroes={heroes} />
    </Section>
  );
}

/** No tablet e no computador, todos os projetos à vista, com a capa do estudo. O primeiro ocupa a largura toda. */
function Grid({ heroes }: { heroes: Record<string, HeroData> }) {
  return (
    <ul className="work">
      {cases.map((c, i) => (
        <li key={c.id}>
          <div className="work__cover" data-in="" data-kind="pixel" data-card={c.name}>
            <img {...(c.cover ? sized(c.cover.src, 2400, i ? '(min-width: 1200px) 740px, 50vw' : '(min-width: 1200px) 1510px, 100vw') : sized(c.image, 1920, '(min-width: 1200px) 740px, 50vw'))} alt={`Tela do projeto ${c.name}`} loading="lazy" decoding="async" />
          </div>
          <div className="work__name" data-in=""><h3>{c.name}</h3><span>{c.tag}</span></div>
          <p className="work__text" data-in="">{c.summary}</p>
          <div className="work__links" data-in="">
            {c.study && <StudyLink href={c.study} name={c.name} cover={c.cover} hero={heroes[c.id]} />}
            {c.site && <SiteViewer id={c.id} name={c.name} src={c.site} notes={c.notes} />}
          </div>
        </li>
      ))}
    </ul>
  );
}
