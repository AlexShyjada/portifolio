import { Marquee } from './Marquee';
import { contacts } from '@/data/site';
import { Words } from './Words';
import { ContactButton, ContactIcon, Eyebrow, link, Roll, Section } from './ui';

const profiles = ['mail', 'linkedin', 'instagram', 'behance', 'dribbble'];

export function Final() {
  return (
    <Section className="final" tone="dark" labelledby="final-t">
      <div className="final__grid">
        <div className="head"><Eyebrow>Contato</Eyebrow><h2 id="final-t" data-in="" data-kind="title"><Words><span className="tint">Procura Product Designer para o seu time ou projeto?</span> Vamos conversar.</Words></h2></div>
        <div className="final__cta" data-in=""><ContactButton light text="Entrar em contato" /></div>
        <ul className="final__list" aria-label="E-mail e perfis" data-in="">{contacts.filter((c) => profiles.includes(c.icon)).map((c) => <li key={c.label}><a {...link(c.href)}><ContactIcon icon={c.icon} size={20} /><Roll text={c.label} /></a></li>)}</ul>
      </div>
      <Marquee reverse />
    </Section>
  );
}
