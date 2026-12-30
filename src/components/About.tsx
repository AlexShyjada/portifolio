import { about, jobs, person, volunteering } from '@/data/site';
import { Gallery } from './Gallery';
import { Sea } from './Sea';
import { Slider } from './Slider';
import { Eyebrow, PillCta, Section } from './ui';

export function About() {
  return (
    <Section id="sobre" className="about" tone="dark" toneEnd="light" labelledby="sobre-t">
      <div className="about__grid">
        {about.photos.length > 0 ? <Gallery /> : <Sea />}
        <div className="head">
          <Eyebrow>Sobre mim</Eyebrow>
          <h2 id="sobre-t">Prazer, {person.name}. <span className="tint">Product Designer, com foco em design systems e pesquisa com usuários.</span></h2>
        </div>
        <div className="about__text">
          <p>{about.intro}</p>
          <ul className="bullets">{about.facts.map((f) => <li key={f.title}><b>{f.title}</b> {f.text}</li>)}</ul>
          <p className="about__end">{about.closing}</p>
        </div>
      </div>
      <div className="perks" id="experiencia">
        <h2>Por onde<br /><span className="soft">já passei.</span></h2>
        <div className="perks__side">
          <Slider className="perks__list" label="Experiência" count={jobs.length}>
            {jobs.map((j) => <li key={j.company}><p className="pixel">{j.period}</p><h3>{j.company}</h3><p><b>{j.role}.</b> {j.text}</p></li>)}
          </Slider>
          <div className="perks__wide grad-1 on-dark">
            <p className="pixel tint">Voluntariado</p>
            <div><p>{volunteering}</p><PillCta text="Ver no LinkedIn" href={person.linkedin} /></div>
          </div>
        </div>
      </div>
    </Section>
  );
}
