import { ArrowUp } from 'lucide-react';
import { contacts, nav, person } from '@/data/site';
import { ContactIcon, Eyebrow, link, Roll, Section } from './ui';
import { MarkDots } from './MarkDots';

export function Footer({ base = '' }: { base?: string }) {
  return (
    <Section as="footer" id="contato" className="footer" tone="dark">
      <div className="footer__contact"><Eyebrow small>Contato</Eyebrow>
        <ul>{contacts.map((c) => <li key={c.label}><a {...link(c.href)}><ContactIcon icon={c.icon} size={20} /><Roll text={c.label} /></a></li>)}</ul>
      </div>
      <nav className="footer__nav" aria-label="Rodapé"><Eyebrow small>Navegação</Eyebrow><ul>{nav.filter((l) => l.href !== '#contato').map((l) => <li key={l.href}><a href={base + l.href}><Roll text={l.label} /></a></li>)}</ul></nav>
      <MarkDots />
      <p className="footer__copy"><span>© {new Date().getFullYear()} {person.name}. Todos os direitos reservados. Proibida a cópia de qualquer conteúdo sem autorização.</span>{person.cnpj && <span>CNPJ {person.cnpj}</span>}<a href="/cookies/">Política de cookies</a></p>
      <a className="footer__top" href="#topo"><ArrowUp size={16} aria-hidden="true" />Voltar ao topo</a>
    </Section>
  );
}
