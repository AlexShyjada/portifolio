import { about, jobs, person, volunteering } from '@/data/site';
import { Gallery } from './Gallery';
import { Moments } from './Moments';
import { Sea } from './Sea';
import { Slider } from './Slider';
import { Words } from './Words';
import { Eyebrow, PillCta, Section } from './ui';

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
        <h2 data-in="" data-kind="title"><Words>Experiência <span className="soft">profissional</span></Words></h2>
        <div className="perks__side">
          <Slider className="perks__list" label="Experiência" count={jobs.length}>
            {jobs.map((j) => <li key={j.company}><p className="label">{j.period}</p><h3>{j.company}</h3><p><b>{j.role}.</b> {j.text}</p></li>)}
          </Slider>
          <div className="perks__wide grad-1 on-dark">
            <p className="label tint">Voluntariado</p>
            <div><p>{volunteering}</p><PillCta text="Ver no LinkedIn" href={person.linkedin} /></div>
          </div>
        </div>
      </div>
    </Section>
  );
}
