'use client';

import { ArrowRight, Plus } from 'lucide-react';
import { useState } from 'react';
import { contactHref, faq } from '@/data/site';
import { TypedText } from './TypedText';
import { Avatar, cx, Eyebrow, Section } from './ui';

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <Section className="faq" labelledby="faq-t">
      <div className="faq__grid">
        <div className="head faq__head"><Eyebrow>Dúvidas frequentes</Eyebrow><h2 id="faq-t">Antes de começar,<br /><span className="soft">o que você quer saber?</span></h2></div>
        <div className="faq__side">
          <div className="faq__list">
            {faq.map((f, i) => (
              <div key={f.q} className={cx('qa', i === open && 'is-open')}>
                <h3><button type="button" aria-expanded={i === open} aria-controls={`faq${i}`} onClick={() => setOpen(i === open ? -1 : i)}>{f.q}<i aria-hidden="true"><Plus size={20} /></i></button></h3>
                <div className="qa__body" id={`faq${i}`} inert={i !== open}><div><div className="chat typed" data-in={i === open ? '' : undefined}><Avatar /><div className="bubble"><TypedText paragraphs={[f.a]} /></div></div></div></div>
              </div>
            ))}
          </div>
          <a className="faq__cta" href={contactHref}><span><b>Ainda ficou com alguma dúvida?</b> Fale comigo.</span><i><ArrowRight size={20} aria-hidden="true" /></i></a>
        </div>
      </div>
    </Section>
  );
}
