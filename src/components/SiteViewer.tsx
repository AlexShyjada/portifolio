'use client';

import { ArrowLeft, ExternalLink, MessageSquareText, Monitor, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { SiteNote } from '@/data/site';
import { prefersCalm } from '@/lib/hooks';
import { cx } from './ui';

/**
 * Site do projeto à esquerda e comentários de estratégia à direita.
 * Só existe a partir de 1024 px. Em telas menores, o projeto mostra capturas de tela.
 * O site avisa qual seção está visível por meio de public/projetos/notas.js.
 */
export function SiteViewer({ id, name, src, notes = [] }: { id: string; name: string; src: string; notes?: SiteNote[] }) {
  const hash = `#projeto-${id}`;
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const target = useRef<{ id: string; until: number } | null>(null);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [panel, setPanel] = useState(true);
  const [active, setActive] = useState(notes[0]?.id);

  const pages = [...new Set(notes.map((n) => n.pagina))];

  const close = useCallback(() => dialog.current?.close(), []);

  // O endereço muda para #projeto-…, então a tela pode ser compartilhada e o Voltar do navegador a fecha.
  useEffect(() => {
    const wide = matchMedia('(min-width: 1024px)');
    const sync = () => {
      if (location.hash !== hash || !wide.matches) return dialog.current?.close();
      setOpen(true);
    };
    sync();
    addEventListener('popstate', sync);
    wide.addEventListener('change', sync);
    return () => { removeEventListener('popstate', sync); wide.removeEventListener('change', sync); };
  }, [hash]);

  useEffect(() => {
    if (!open) return;
    dialog.current!.showModal();
    const listen = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow) return;
      if (e.data?.tipo === 'fechar') close();
      if (e.data?.tipo !== 'secao') return;
      // Durante a rolagem pedida por um clique, ignora as seções do caminho.
      if (target.current && target.current.id !== e.data.id && Date.now() < target.current.until) return;
      target.current = null;
      setActive(e.data.id);
    };
    addEventListener('message', listen);
    return () => removeEventListener('message', listen);
  }, [open, close]);

  useEffect(() => {
    const el = list.current?.querySelector<HTMLElement>('[aria-current]');
    if (el) list.current!.scrollTo({ top: el.offsetTop - 48, behavior: prefersCalm() ? 'instant' : 'smooth' });
  }, [active, open, panel]);

  const show = () => { history.pushState(null, '', hash); setOpen(true); };
  const closed = () => {
    setOpen(false); setReady(false); setActive(notes[0]?.id);
    // Sem history.back(): as páginas abertas dentro do site também entram no histórico.
    if (location.hash === hash) history.replaceState(null, '', location.pathname);
  };
  const goTo = (note: string) => {
    target.current = { id: note, until: Date.now() + 1500 };
    setActive(note);
    frame.current?.contentWindow?.postMessage({ tipo: 'ir', id: note }, '*');
  };

  return (
    <>
      <button type="button" className="btn viewer__open" aria-haspopup="dialog" onClick={show}>
        <Monitor size={16} aria-hidden="true" />Navegar no site<span className="sr"> {name}</span>
      </button>
      {open && (
        <dialog ref={dialog} className="viewer" aria-label={`Site do projeto ${name}`} onClose={closed}>
          <div className="viewer__bar">
            <button type="button" className="viewer__back" onClick={close}><ArrowLeft size={20} aria-hidden="true" />Voltar ao portfólio</button>
            <p>{name}</p>
            <div>
              {notes.length > 0 && <button type="button" className="viewer__toggle" aria-pressed={panel} onClick={() => setPanel(!panel)}><MessageSquareText size={16} aria-hidden="true" />Comentários</button>}
              <a href={src} target="_blank" rel="noreferrer" aria-label="Abrir em nova aba" title="Abrir em nova aba"><ExternalLink size={16} aria-hidden="true" /></a>
              <button type="button" className="viewer__close" aria-label="Fechar" onClick={close}><X size={20} aria-hidden="true" /></button>
            </div>
          </div>
          <div className={cx('viewer__body', panel && notes.length > 0 && 'has-notes')}>
            <div className="viewer__stage">
              {!ready && <p role="status">Carregando o site…</p>}
              <iframe ref={frame} src={src} title={`Site do projeto ${name}`} onLoad={() => setReady(true)} className={cx(ready && 'is-ready')} />
            </div>
            <aside className="viewer__notes" aria-label="Comentários de estratégia">
              <h2>Por que cada seção está aqui</h2>
              <div className="viewer__list" ref={list}>
                {pages.map((page) => (
                  <section key={page} aria-label={page}>
                    <h3>{page}</h3>
                    <ol>
                      {notes.filter((n) => n.pagina === page).map((n) => (
                        <li key={n.id}>
                          <button type="button" aria-current={n.id === active || undefined} onClick={() => goTo(n.id)}>
                            <strong>{n.titulo}</strong><span>{n.texto}</span>{n.criterio && <small>{n.criterio}</small>}
                          </button>
                        </li>
                      ))}
                    </ol>
                  </section>
                ))}
              </div>
            </aside>
          </div>
        </dialog>
      )}
    </>
  );
}
