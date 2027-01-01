'use client';
import { useEffect, useRef, useState } from 'react';

/** Código do Hotjar (Contentsquare). Só carrega em alexshyjada.com e só para quem aceitou. */
const HOTJAR = '50f1fe32dc970';
const KEY = 'cookies';
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const save = (v: string) => { try { localStorage.setItem(KEY, v); } catch { /* sem armazenamento, pergunta de novo na próxima página */ } };

function start() {
  if (!/(^|\.)alexshyjada\.com$/.test(location.hostname) || document.querySelector('[data-hotjar]')) return;
  const s = document.createElement('script');
  s.src = `https://t.contentsquare.net/uxa/${HOTJAR}.js`; s.async = true; s.dataset.hotjar = '';
  document.head.append(s);
}

/** Apaga os cookies já criados, para quem muda de ideia. */
function forget() {
  for (const c of document.cookie.split('; ')) {
    const name = c.split('=')[0];
    if (/^(_cs_|_hj)/.test(name)) for (const d of ['', `; domain=${location.hostname}`, '; domain=.alexshyjada.com']) document.cookie = `${name}=; path=/; max-age=0${d}`;
  }
}

export function Cookies() {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLElement>(null);
  useEffect(() => {
    const show = () => { setOpen(true); requestAnimationFrame(() => box.current?.querySelector('button')?.focus()); };
    addEventListener('cookies', show);
    const saved = read();
    if (saved === 'sim') start(); else if (saved) forget(); // de novo, porque o Hotjar pode recriar cookies ao sair da página
    const t = saved ? 0 : window.setTimeout(() => setOpen(true), 2500);
    return () => { removeEventListener('cookies', show); clearTimeout(t); };
  }, []);
  if (!open) return null;
  const answer = (yes: boolean) => {
    const before = read();
    save(yes ? 'sim' : 'nao'); setOpen(false);
    if (yes) start();
    else if (before === 'sim') { forget(); location.reload(); }
  };
  return (
    <section ref={box} className="cookies" aria-label="Aviso de cookies">
      <p>Este site usa cookies. <a href="/cookies/">Política de cookies</a></p>
      <button type="button" className="cookies__no" onClick={() => answer(false)}>Recusar</button>
      <button type="button" className="cookies__yes" onClick={() => answer(true)}>Aceitar</button>
    </section>
  );
}

/** Na política, reabre o aviso para quem quer mudar a escolha. */
export function CookiesButton() {
  return <button type="button" className="btn" onClick={() => dispatchEvent(new Event('cookies'))}>Mudar minha escolha</button>;
}
