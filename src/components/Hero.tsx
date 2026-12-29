import { Palette, Route, SquarePen } from 'lucide-react';
import { benefits } from '@/data/site';
import { Marquee } from './Marquee';
import { Brand, PillCta, Section } from './ui';

const icons = { route: Route, palette: Palette, edit: SquarePen };

export function Hero() {
  return (
    <Section id="topo" className="hero" tone="dark" toneEnd="light" labelledby="hero-t">
      <div className="hero__head">
        <p className="status"><i aria-hidden="true" />Disponível para novos projetos</p>
        <h1 id="hero-t"><span className="tint">Organizo produtos complexos em interfaces claras,</span> da universidade ao cassino.</h1>
        <p className="hero__lead">
          Desenho interfaces seguindo as diretrizes de Apple, Google e Atlassian{' '}
          <span className="cluster" aria-hidden="true">{(['apple', 'material', 'atlassian'] as const).map((n) => <span key={n}><Brand name={n} size={14} color /></span>)}</span>{' '}
          para que alunos e jogadores entendam o que fazer na primeira visita.
        </p>
        <PillCta text="Iniciar conversa" />
      </div>
      <Marquee />
      <ul className="benefits">
        {benefits.map((b) => { const Icon = icons[b.icon]; return <li key={b.icon}><span className="chip"><Icon size={24} strokeWidth={1.75} aria-hidden="true" /></span>{b.text}</li>; })}
      </ul>
    </Section>
  );
}
