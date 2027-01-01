'use client';

import { X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { contacts, nav, person } from '@/data/site';
import { ContactIcon, cx, link, Roll } from './ui';
import { Wordmark } from './Wordmark';

/** `base` leva os links de volta à página inicial quando o cabeçalho está em outra página. */
export function Header({ base = '' }: { base?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [tone, setTone] = useState('dark');
  const [compact, setCompact] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let queued = false;
    let held = false;
    const read = () => {
      queued = false;
      if (held) return;
      setCompact(scrollY > 40);
      const y = ref.current!.offsetHeight / 2;
      for (const s of document.querySelectorAll<HTMLElement>('.section')) {
        // A cópia de outra página, na passagem, não conta.
        if (s.closest('.arrival, .study-preview')) continue;
        const r = s.getBoundingClientRect();
        if (r.top <= y && r.bottom > y) {
          const end = s.dataset.toneEnd && (y - r.top) / r.height > 0.86;
          setTone((end ? s.dataset.toneEnd : s.dataset.tone)!);
          break;
        }
      }
    };
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(read); } };
    read();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    // Na passagem para um estudo, o cabeçalho já fica como na página que vem.
    const hold = () => { held = true; setTone('dark'); setCompact(false); };
    const free = () => { held = false; queue(); };
    addEventListener('passagem', hold);
    addEventListener('pageshow', free);
    return () => { removeEventListener('passagem', hold); removeEventListener('pageshow', free); removeEventListener('scroll', queue); removeEventListener('resize', queue); };
  }, []);

  const close = () => menu.current?.close();
  return (
    <header className={cx('header', `on-${tone}`, compact && 'is-compact')} ref={ref}>
      <div className="container header__row">
        <a className="header__logo" href={`${base}#topo`} aria-label={`${person.name}, início`}><Wordmark /></a>
        <nav className="header__nav" aria-label="Principal">{nav.map((l) => <a key={l.href} href={base + l.href}><Roll text={l.label} /></a>)}</nav>
        <div className="header__end">
          <a className="header__cta" {...link(contacts[0].href)}><ContactIcon icon={contacts[0].icon} /><Roll text="Entrar em contato" /></a>
          <button className="header__menu" type="button" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}><i aria-hidden="true" />Menu</button>
        </div>
      </div>
      <dialog className="menu on-dark" ref={menu} aria-label="Menu" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
        <div>
          <p className="menu__top">Menu<button type="button" aria-label="Fechar menu" onClick={close}><X size={18} aria-hidden="true" /></button></p>
          <nav aria-label="Menu">{nav.map((l, i) => <a key={l.href} href={base + l.href} onClick={close}><span aria-hidden="true">0{i + 1}</span>{l.label}</a>)}</nav>
          <p className="menu__status"><i aria-hidden="true" />Product Designer em Salvador, Bahia</p>
          <p className="menu__social">{contacts.map((c) => <a key={c.label} {...link(c.href)}>{c.label}</a>)}</p>
        </div>
      </dialog>
    </header>
  );
}
