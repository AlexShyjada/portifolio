'use client';

import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { prefersCalm } from '@/lib/hooks';
import { cx } from './ui';

const Toggle = ({ paused, flip }: { paused: boolean; flip: () => void }) => (
  <button type="button" className="mural__toggle" onClick={flip} aria-label={paused ? 'Retomar o movimento' : 'Pausar o movimento'}>
    {paused ? <Play size={20} aria-hidden="true" /> : <Pause size={20} aria-hidden="true" />}
  </button>
);

/** A imagem parada fica embaixo; a cena em movimento só é baixada quando ela chega perto da tela, e aparece por cima quando está pronta. */
export function Motion({ src, children }: { src: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (prefersCalm()) return;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); o.disconnect(); } }, { rootMargin: '300px' });
    o.observe(root.current!);
    return () => o.disconnect();
  }, []);
  useEffect(() => { frame.current?.contentWindow?.postMessage({ pausar: paused }, '*'); }, [paused, ready]);
  return (
    <div className={cx('motion', ready && 'is-ready')} ref={root}>
      {children}
      {near && <iframe ref={frame} src={src} title="" aria-hidden="true" tabIndex={-1} onLoad={() => setReady(true)} />}
      {ready && <Toggle paused={paused} flip={() => setPaused(!paused)} />}
    </div>
  );
}

/** Capa em vídeo: espera a página carregar e a entrada terminar. Sem o vídeo, fica a imagem. */
export function CoverVideo({ src, small }: { src: string; small: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [from, setFrom] = useState('');
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (prefersCalm()) return;
    let timer = 0;
    const start = () => { timer = window.setTimeout(() => setFrom(innerWidth < 1000 ? small : src), 2400); };
    if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true });
    return () => { clearTimeout(timer); removeEventListener('load', start); };
  }, [src, small]);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting && !paused) v.play().catch(() => {}); else v.pause(); });
    o.observe(v);
    return () => o.disconnect();
  }, [from, paused]);
  if (!from) return null;
  return (
    <div className={cx('motion__cover', ready && 'is-ready')}>
      <video ref={video} src={from} muted loop playsInline preload="auto" aria-hidden="true" onPlaying={() => setReady(true)} />
      {ready && <Toggle paused={paused} flip={() => setPaused(!paused)} />}
    </div>
  );
}
