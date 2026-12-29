'use client';

import { ChevronDown, Globe, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { contactHref, nav, person, social } from '@/data/site';
import { Brand, cx, MaybeLink, Roll } from './ui';
import { Wordmark } from './Wordmark';

function Language() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !root.current?.contains(e.target as Node)) setOpen(false);
    };
    addEventListener('pointerdown', close);
    addEventListener('keydown', close);
    return () => { removeEventListener('pointerdown', close); removeEventListener('keydown', close); };
  }, [open]);
  return (
    <div className={cx('lang', open && 'is-open')} ref={root}>
      <button type="button" aria-label="Idioma" aria-expanded={open} onClick={() => setOpen(!open)}><Globe size={18} strokeWidth={1.75} aria-hidden="true" /><ChevronDown size={12} aria-hidden="true" /></button>
      <ul hidden={!open}>
        <li aria-current="true">Português</li>
        <li className="is-off">English<small>em breve</small></li>
      </ul>
    </div>
  );
}

export function Header() {
  const ref = useRef<HTMLElement>(null);
  const [tone, setTone] = useState('dark');
  const [compact, setCompact] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let queued = false;
    const read = () => {
      queued = false;
      setCompact(scrollY > 40);
      const y = ref.current!.offsetHeight / 2;
      for (const s of document.querySelectorAll<HTMLElement>('.section')) {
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
    return () => { removeEventListener('scroll', queue); removeEventListener('resize', queue); };
  }, []);

  const close = () => menu.current?.close();
  return (
    <header className={cx('header', `on-${tone}`, compact && 'is-compact')} ref={ref}>
      <div className="container header__row">
        <a className="header__logo" href="#topo" aria-label={`${person.name}, início`}><Wordmark /></a>
        <nav className="header__nav" aria-label="Principal">{nav.map((l) => <a key={l.href} href={l.href}><Roll text={l.label} /></a>)}</nav>
        <div className="header__end">
          <Language />
          <a className="header__cta" href={contactHref}><Brand name="whatsapp" /><Roll text="Entrar em contato" /></a>
          <button className="header__menu" type="button" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}><i aria-hidden="true" />Menu</button>
        </div>
      </div>
      <dialog className="menu on-dark" ref={menu} aria-label="Menu" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
        <div>
          <p className="menu__top">Menu<button type="button" aria-label="Fechar menu" onClick={close}><X size={18} aria-hidden="true" /></button></p>
          <nav aria-label="Menu">{nav.map((l, i) => <a key={l.href} href={l.href} onClick={close}><span aria-hidden="true">0{i + 1}</span>{l.label}</a>)}</nav>
          <p className="menu__status"><i aria-hidden="true" />Disponível para novos projetos</p>
          <p className="menu__social">{social.slice(0, 3).map((s) => <MaybeLink key={s.label} href={s.href}>{s.label}</MaybeLink>)}</p>
        </div>
      </dialog>
    </header>
  );
}
