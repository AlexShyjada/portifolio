'use client';

import { Plus } from 'lucide-react';
import { Fragment, useState } from 'react';
import { testimonials } from '@/data/site';
import { cx, Eyebrow, Section } from './ui';

export function Testimonials() {
  const [open, setOpen] = useState(0);
  return (
    <Section id="depoimentos" className="testimonials" tone="dark" labelledby="depoimentos-t">
      <div className="head head--center">
        <Eyebrow>Depoimentos</Eyebrow>
        <h2 id="depoimentos-t"><span className="soft">Um bom projeto começa com confiança</span> e continua depois da entrega.</h2>
      </div>
      <ul className="quotes">
        {testimonials.map((t, i) => (
          <li key={t.company} className={cx('quote', i === open && 'is-open')} onClick={() => setOpen(i)}>
            <p className="quote__logo">{t.company}</p>
            <blockquote id={`q${i}`} inert={i !== open}><p>{`“${t.quote}”`.split(' ').map((w, n) => <Fragment key={n}><span className="up" style={{ '--i': n } as React.CSSProperties}>{w}</span>{' '}</Fragment>)}</p></blockquote>
            <div className="quote__foot">
              <button type="button" aria-expanded={i === open} aria-controls={`q${i}`} aria-label={`Ler depoimento de ${t.company}`}><Plus size={20} aria-hidden="true" /></button>
              <div className="quote__who"><span className="quote__photo" aria-hidden="true">{t.company.split(' ').pop()}</span><p><b>{t.person}</b>{t.role}</p></div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
