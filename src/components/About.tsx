import { BadgeCheck, KeyRound, LifeBuoy, ListChecks, MessagesSquare } from 'lucide-react';
import { about, person, strengths } from '@/data/site';
import { Gallery } from './Gallery';
import { Slider } from './Slider';
import { Eyebrow, PillCta, Section } from './ui';

const icons = { messages: MessagesSquare, list: ListChecks, key: KeyRound, support: LifeBuoy };

export function About() {
  return (
    <Section id="sobre" className="about" tone="dark" toneEnd="light" labelledby="sobre-t">
      <div className="about__grid">
        <Gallery />
        <div className="head">
          <Eyebrow>Sobre mim</Eyebrow>
          <h2 id="sobre-t">Prazer, {person.name}. <span className="tint">Designer de UI e UX em educação e cassino.</span></h2>
        </div>
        <div className="about__text">
          <p>{about.intro}</p>
          <ul className="bullets">{about.facts.map((f) => <li key={f.title}><b>{f.title}</b> {f.text}</li>)}</ul>
          <dl>{about.numbers.map((n) => <div key={n.label[0]}><dt>{n.label[0]}<br />{n.label[1]}</dt><dd>+{n.value}</dd></div>)}</dl>
        </div>
      </div>
      <div className="perks">
        <h2>Como é<br /><span className="soft">trabalhar<br />comigo.</span></h2>
        <div className="perks__side">
          <Slider className="perks__list" label="Diferenciais" count={strengths.length}>
            {strengths.map((s) => { const Icon = icons[s.icon]; return <li key={s.title}><span className="chip"><Icon size={24} strokeWidth={1.75} aria-hidden="true" /></span><h3>{s.title}</h3><p>{s.text}</p></li>; })}
          </Slider>
          <div className="perks__wide grad-1 on-dark">
            <span className="chip"><BadgeCheck size={24} strokeWidth={1.75} aria-hidden="true" /></span>
            <div>
              <div><h3><span className="tint">Combinado</span> é combinado</h3><p>Escopo, prazo e número de revisões ficam por escrito antes de começar. Se algo mudar no caminho, conversamos sobre o impacto antes de mexer, e você decide com todas as informações na mão.</p></div>
              <PillCta text="Iniciar projeto" />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
