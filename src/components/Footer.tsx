import { ArrowUp, Mail } from 'lucide-react';
import { legal, nav, person, social } from '@/data/site';
import { Brand, Eyebrow, MaybeLink, Roll, Section } from './ui';
import { Wordmark } from './Wordmark';

export function Footer() {
  return (
    <Section as="footer" id="contato" className="footer" tone="dark">
      <div className="footer__contact"><Eyebrow small>Contato</Eyebrow>
        <ul>
          <li><MaybeLink href={person.whatsapp.href}><Brand name="whatsapp" size={20} /><Roll text={person.whatsapp.label} /></MaybeLink></li>
          <li><MaybeLink href={person.email.href}><Mail size={20} strokeWidth={1.75} aria-hidden="true" /><Roll text={person.email.label} /></MaybeLink></li>
        </ul>
      </div>
      <nav className="footer__nav" aria-label="Rodapé"><Eyebrow small>Navegação</Eyebrow><ul>{nav.map((l) => <li key={l.href}><a href={l.href}><Roll text={l.label} /></a></li>)}</ul></nav>
      <div className="footer__social"><Eyebrow small>Redes sociais</Eyebrow><ul>{social.map((s) => <li key={s.label}><MaybeLink href={s.href} label={s.label}><Brand name={s.icon} size={20} /><span aria-hidden="true">{s.label}</span></MaybeLink></li>)}</ul></div>
      <div className="footer__mark"><Wordmark /></div>
      <p className="footer__copy">© {person.name}</p>
      <ul className="footer__legal">{legal.map((l) => <li key={l.label}><MaybeLink href={l.href}>{l.label}</MaybeLink></li>)}</ul>
      <a className="footer__top" href="#topo"><ArrowUp size={16} aria-hidden="true" />Voltar ao topo</a>
    </Section>
  );
}
