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
  const [active, setActive] = useState<string>();

  // Só os comentários da página aberta. O site diz quais são quando carrega.
  const [here, setHere] = useState<string[]>();
  const shown = notes.filter((n) => here?.includes(n.id));
  const hasNotes = notes.length > 0 && (!here || shown.length > 0);
  const page = shown[0]?.pagina;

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
      const ids: string[] = e.data.ids ?? [];
      setHere(ids);
      // Seção sem comentário: vale o comentário mais próximo antes dela.
      const known = ids.slice(0, ids.indexOf(e.data.id) + 1).filter((i) => notes.some((n) => n.id === i));
      setActive(known.at(-1) ?? ids.find((i) => notes.some((n) => n.id === i)));
    };
    addEventListener('message', listen);
    return () => removeEventListener('message', listen);
  }, [open, close, notes]);

  useEffect(() => {
    const el = list.current?.querySelector<HTMLElement>('[aria-current]');
    if (el) list.current!.scrollTo({ top: el.offsetTop - 48, behavior: prefersCalm() ? 'instant' : 'smooth' });
  }, [active, open, panel, page]);

  const show = () => { history.pushState(null, '', hash); setOpen(true); };
  const closed = () => {
    setOpen(false); setReady(false); setHere(undefined); setActive(undefined);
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
              {hasNotes && <button type="button" className="viewer__toggle" aria-pressed={panel} onClick={() => setPanel(!panel)}><MessageSquareText size={16} aria-hidden="true" />Comentários</button>}
              <a href={src} target="_blank" rel="noreferrer" aria-label="Abrir em nova aba" title="Abrir em nova aba"><ExternalLink size={16} aria-hidden="true" /></a>
              <button type="button" className="viewer__close" aria-label="Fechar" onClick={close}><X size={20} aria-hidden="true" /></button>
            </div>
          </div>
          <div className={cx('viewer__body', panel && hasNotes && 'has-notes')}>
            <div className="viewer__stage">
              {!ready && <p role="status">Carregando o site…</p>}
              <iframe ref={frame} src={src} title={`Site do projeto ${name}`} onLoad={() => setReady(true)} className={cx(ready && 'is-ready')} />
            </div>
            <aside className="viewer__notes" aria-label="Comentários de estratégia">
              <h2>Por que cada seção está aqui</h2>
              <div className="viewer__list" ref={list}>
                {page && <h3>{page}</h3>}
                <ol key={page}>
                  {shown.map((n) => (
                    <li key={n.id}>
                      <button type="button" aria-current={n.id === active || undefined} onClick={() => goTo(n.id)}>
                        <strong>{n.titulo}</strong><span>{n.texto}</span>{n.criterio && <small>{n.criterio}</small>}
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          </div>
        </dialog>
      )}
    </>
  );
}
