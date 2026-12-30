import { ArrowUp } from 'lucide-react';
import { contacts, nav, person } from '@/data/site';
import { ContactIcon, Eyebrow, link, Roll, Section } from './ui';
import { Wordmark } from './Wordmark';

export function Footer({ base = '' }: { base?: string }) {
  return (
    <Section as="footer" id="contato" className="footer" tone="dark">
      <div className="footer__contact"><Eyebrow small>Contato</Eyebrow>
        <ul>{contacts.map((c) => <li key={c.label}><a {...link(c.href)}><ContactIcon icon={c.icon} size={20} /><Roll text={c.label} /></a></li>)}</ul>
      </div>
      <nav className="footer__nav" aria-label="Rodapé"><Eyebrow small>Navegação</Eyebrow><ul>{nav.filter((l) => l.href !== '#contato').map((l) => <li key={l.href}><a href={base + l.href}><Roll text={l.label} /></a></li>)}</ul></nav>
      <div className="footer__mark"><Wordmark /></div>
      <p className="footer__copy">© {person.name}</p>
      <a className="footer__top" href="#topo"><ArrowUp size={16} aria-hidden="true" />Voltar ao topo</a>
    </Section>
  );
}
