import { CalendarCheck, Palette, SquarePen } from 'lucide-react';
import { benefits } from '@/data/site';
import { Dots } from './Dots';
import { Marquee } from './Marquee';
import { Words } from './Words';
import { PillCta, Section } from './ui';

const icons = { time: CalendarCheck, brand: Palette, edit: SquarePen };

export function Hero() {
  return (
    <Section id="topo" className="hero" tone="dark" labelledby="hero-t" backdrop={<Dots />}>
      <div className="hero__head">
        <p className="status"><i aria-hidden="true" />Product Designer em Salvador, Bahia</p>
        <h1 id="hero-t"><Words><span className="tint">Transformo regras de negócio complexas</span> em produtos fáceis de usar.</Words></h1>
        <p className="hero__lead">
          Há seis anos cuido do produto de ponta a ponta: pesquisa com usuários, interfaces e design system.
        </p>
        <PillCta text="Ver projetos" href="#projetos" />
      </div>
      <Marquee />
      <ul className="benefits">
        {benefits.map((b) => { const Icon = icons[b.icon]; return <li key={b.icon} data-in=""><span className="chip"><Icon size={24} strokeWidth={1.75} aria-hidden="true" /></span>{b.text}</li>; })}
      </ul>
    </Section>
  );
}
