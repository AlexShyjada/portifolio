import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { contacts } from '@/data/site';
import { brandPaths, type BrandName } from '@/lib/brand-icons';

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

export function Brand({ name, size = 16, color = false }: { name: BrandName; size?: number; color?: boolean }) {
  const [hex, d] = brandPaths[name];
  return <svg viewBox="0 0 24 24" width={size} height={size} fill={color ? hex : 'currentColor'} aria-hidden="true"><path d={d} /></svg>;
}

export function ContactIcon({ icon, size = 16 }: { icon: BrandName | 'mail'; size?: number }) {
  return icon === 'mail' ? <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg> : <Brand name={icon} size={size} />;
}

export function Roll({ text }: { text: ReactNode }) {
  return <span className="roll"><span className="roll__in"><span>{text}</span><span aria-hidden="true">{text}</span></span></span>;
}

export function Eyebrow({ children, small }: { children: ReactNode; small?: boolean }) {
  return <p data-in="" className={cx('eyebrow', small && 'eyebrow--s')}><i aria-hidden="true" /><span>{children}</span></p>;
}

export function Avatar({ size = 48 }: { size?: number }) {
  return <img className="avatar" src="/fotos/alex-avatar.webp" alt="" width={size} height={size} style={{ width: size, height: size }} />;
}

/** Endereços de fora abrem em outra aba. */
export const link = (href: string) => (href.startsWith('http') ? { href, target: '_blank', rel: 'noreferrer' } : { href });

export function PillCta({ text, href = contacts[0].href }: { text: string; href?: string }) {
  return <a className="pill" {...link(href)}><Avatar /><Roll text={text} /><ArrowRight size={16} aria-hidden="true" /></a>;
}

/** Par do PillCta para baixar um arquivo; `kind` diz o formato. */
export function PillDownload({ text, kind, href }: { text: string; kind: string; href: string }) {
  return <a className="pill pill--line" href={href} download=""><span className="pill__kind">{kind}</span><Roll text={text} /><svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M19 12l-7 7-7-7" /></svg></a>;
}

export function ContactButton({ text, light, rise }: { text: string; light?: boolean; rise?: boolean }) {
  return <a data-in={rise ? '' : undefined} className={cx('btn', light && 'btn--light')} {...link(contacts[0].href)}><ContactIcon icon={contacts[0].icon} /><Roll text={text} /></a>;
}

type SectionProps = {
  id?: string;
  className?: string;
  tone?: 'light' | 'dark';
  /** Tom do fim da seção, quando o degradê termina em outra luminosidade. */
  toneEnd?: 'light' | 'dark';
  labelledby?: string;
  as?: 'section' | 'footer';
  /** Camada atrás de todo o conteúdo. */
  backdrop?: ReactNode;
  children: ReactNode;
};
export function Section({ id, className, tone = 'light', toneEnd, labelledby, as: Tag = 'section', backdrop, children }: SectionProps) {
  return (
    <Tag id={id} className={cx('section', `on-${tone}`, className)} data-tone={tone} data-tone-end={toneEnd} aria-labelledby={labelledby}>
      {backdrop}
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
