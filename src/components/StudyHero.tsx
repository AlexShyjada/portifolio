import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Study } from '@/data/estudos/tipos';
import { coverSized } from '@/lib/imagem';
import { Eyebrow, link, Section } from './ui';

export type HeroData = Pick<Study, 'name' | 'lead' | 'facts' | 'site' | 'cover'>;

/** Abertura do estudo. O carrossel do início monta a mesma abertura por cima da página durante a passagem (StudyLink), sem `id`. */
export function StudyHero({ study: s, preview, children }: { study: HeroData; preview?: boolean; children?: ReactNode }) {
  return (
    <Section id={preview ? undefined : 'topo'} className="study-hero" tone="dark" labelledby={preview ? undefined : 'estudo-t'}>
      <a className="study__back" href="/#projetos"><ArrowLeft size={20} aria-hidden="true" />Todos os projetos</a>
      <div className="head">
        <Eyebrow>Estudo de caso</Eyebrow>
        <h1 id={preview ? undefined : 'estudo-t'}>{s.name}</h1>
        <p className="lead">{s.lead}</p>
      </div>
      <dl className="study__facts">
        {s.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
        {s.site && <div><dt>Site no ar</dt><dd><a {...link(s.site.href)}>{s.site.label}<ArrowUpRight size={16} aria-hidden="true" /></a></dd></div>}
      </dl>
      <div className="study__stage">
        <img className="study__cover" {...coverSized(s.cover.src)} alt={s.cover.alt} width={s.cover.w} height={s.cover.h} fetchPriority="high" decoding="sync" suppressHydrationWarning />
        {children}
      </div>
    </Section>
  );
}
