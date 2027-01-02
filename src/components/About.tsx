import { about, jobs, person } from '@/data/site';
import { CardDots } from './CardDots';
import { Gallery } from './Gallery';
import { Moments } from './Moments';
import { Sea } from './Sea';
import { Words } from './Words';
import { Eyebrow, PillCta, PillDownload, Section } from './ui';

export function About() {
  return (
    <Section id="sobre" className="about" tone="dark" labelledby="sobre-t">
      <div className="about__grid">
        {about.photos.length > 0 ? <Gallery /> : <Sea />}
        <div className="head">
          <Eyebrow>Sobre mim</Eyebrow>
          <h2 id="sobre-t" data-in="" data-kind="title"><Words>Prazer, {person.name}. <span className="tint">Product Designer.</span></Words></h2>
        </div>
        <div className="about__text">
          <p data-in="">{about.intro}</p>
          <ul className="bullets">{about.facts.map((f) => <li key={f.title} data-in=""><b>{f.title}</b> {f.text}</li>)}</ul>
          <p className="about__end" data-in="">{about.closing}</p>
        </div>
      </div>
      <Moments />
      <div className="perks" id="experiencia" data-in="">
        <CardDots />
        <div className="perks__head">
          <h2 data-in="" data-kind="title"><Words>Experiência <span className="soft">profissional</span></Words></h2>
          <div className="perks__links"><PillCta text="Ver no LinkedIn" href={person.linkedin} /><PillDownload text="Baixar currículo" kind="PDF" href={person.curriculo} /></div>
        </div>
        <div className="trail">
          <ol className="trail__list">
            {jobs.map((j) => <li key={j.company}><p className="label">{j.period}</p><div><h3>{j.company}</h3><p className="trail__role">{j.role}</p><p>{j.text}</p></div></li>)}
          </ol>
        </div>
      </div>
    </Section>
  );
}
