'use client';

import { ArrowLeft, ExternalLink, Monitor, Smartphone, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { cx } from './ui';

/** Janela para navegar em um site sem sair do portfólio. O site só carrega depois do clique. */
export function SiteViewer({ name, src }: { name: string; src: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!open) return;
    dialog.current!.showModal();
    // O botão Voltar do navegador fecha a janela em vez de sair do portfólio.
    history.pushState({ viewer: true }, '');
    const back = () => dialog.current?.close();
    addEventListener('popstate', back);
    return () => removeEventListener('popstate', back);
  }, [open]);

  const close = () => dialog.current!.close();
  const closed = () => { setOpen(false); setReady(false); setPhone(false); if (history.state?.viewer) history.back(); };
  const loaded = (e: React.SyntheticEvent<HTMLIFrameElement>) => {
    setReady(true);
    // Esc também funciona com o foco dentro do site, quando ele está no mesmo domínio.
    try { e.currentTarget.contentWindow!.addEventListener('keydown', (k) => k.key === 'Escape' && close()); } catch { /* outro domínio */ }
  };

  return (
    <>
      <button type="button" className="btn viewer__open" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        <Monitor size={16} aria-hidden="true" />Navegar no site<span className="sr"> {name}</span>
      </button>
      {open && (
        <dialog ref={dialog} className="viewer" aria-label={`Site do projeto ${name}`} onClose={closed}>
          <div className="viewer__bar">
            <button type="button" className="viewer__back" onClick={close}><ArrowLeft size={20} aria-hidden="true" />Voltar</button>
            <p>{name}</p>
            <div className="viewer__sizes" role="group" aria-label="Tamanho da tela">
              <button type="button" aria-pressed={!phone} onClick={() => setPhone(false)}><Monitor size={16} aria-hidden="true" />Desktop</button>
              <button type="button" aria-pressed={phone} onClick={() => setPhone(true)}><Smartphone size={16} aria-hidden="true" />Celular</button>
            </div>
            <a href={src} target="_blank" rel="noreferrer" aria-label="Abrir em nova aba"><ExternalLink size={16} aria-hidden="true" /><span>Abrir em nova aba</span></a>
            <button type="button" className="viewer__close" aria-label="Fechar" onClick={close}><X size={20} aria-hidden="true" /></button>
          </div>
          <div className={cx('viewer__stage', phone && 'is-phone')}>
            {!ready && <p role="status">Carregando o site…</p>}
            <iframe src={src} title={`Site do projeto ${name}`} onLoad={loaded} className={cx(ready && 'is-ready')} />
          </div>
        </dialog>
      )}
    </>
  );
}
