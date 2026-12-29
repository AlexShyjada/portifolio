import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { contactHref, person } from '@/data/site';
import { brandPaths, type BrandName } from '@/lib/brand-icons';

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

export function Brand({ name, size = 16, color = false }: { name: BrandName; size?: number; color?: boolean }) {
  const [hex, d] = brandPaths[name];
  return <svg viewBox="0 0 24 24" width={size} height={size} fill={color ? hex : 'currentColor'} aria-hidden="true"><path d={d} /></svg>;
}

export function Roll({ text }: { text: ReactNode }) {
  return <span className="roll"><span className="roll__in"><span>{text}</span><span aria-hidden="true">{text}</span></span></span>;
}

export function Eyebrow({ children, small }: { children: ReactNode; small?: boolean }) {
  return <p className={cx('eyebrow', small && 'eyebrow--s')}><i aria-hidden="true" /><span>{children}</span></p>;
}

export function Avatar({ size = 48 }: { size?: number }) {
  const initials = person.name.split(' ').map((n) => n[0]).join('');
  return <span className="avatar" style={{ width: size, height: size }} aria-hidden="true">{initials}</span>;
}

export function PillCta({ text }: { text: string }) {
  return <a className="pill" href={contactHref}><Avatar /><Roll text={text} /><ArrowRight size={16} aria-hidden="true" /></a>;
}

export function WhatsButton({ text, light }: { text: string; light?: boolean }) {
  return <a className={cx('btn', light && 'btn--light')} href={contactHref}><Brand name="whatsapp" /><Roll text={text} /></a>;
}

/** Link quando há endereço, texto quando ainda não há. */
export function MaybeLink({ href, className, label, children }: { href: string; className?: string; label?: string; children: ReactNode }) {
  return href ? <a className={className} href={href} aria-label={label}>{children}</a> : <span className={className}>{label && <span className="sr">{label}</span>}{children}</span>;
}

type SectionProps = {
  id?: string;
  className?: string;
  tone?: 'light' | 'dark';
  /** Tom do fim da seção, quando o degradê termina em outra luminosidade. */
  toneEnd?: 'light' | 'dark';
  labelledby?: string;
  as?: 'section' | 'footer';
  children: ReactNode;
};
export function Section({ id, className, tone = 'light', toneEnd, labelledby, as: Tag = 'section', children }: SectionProps) {
  return (
    <Tag id={id} className={cx('section', `on-${tone}`, className)} data-tone={tone} data-tone-end={toneEnd} aria-labelledby={labelledby}>
      <div className="container">
        <div className={cx('frame', toneEnd && 'frame--fade')}>
          <i className="joint joint--l" aria-hidden="true" /><i className="joint joint--r" aria-hidden="true" />
          <i className={cx('joint joint--end joint--l', toneEnd && `joint--${toneEnd}`)} aria-hidden="true" /><i className={cx('joint joint--end joint--r', toneEnd && `joint--${toneEnd}`)} aria-hidden="true" />
          <div className="content">{children}</div>
        </div>
      </div>
    </Tag>
  );
}
