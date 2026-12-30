'use client';

import { ChevronLeft, ChevronRight, Maximize2, Minus, Plus, X } from 'lucide-react';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { cx } from './ui';

export type ZoomShot = { src: string; w: number; h: number; alt: string };
type Point = { x: number; y: number };

const FIRST = 3;

/** Imagem em tela cheia: pinça, dois toques ou botões ampliam; arrastar move; arrastar para baixo fecha. */
function Viewer({ shots, close }: { shots: ZoomShot[]; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const [at, setAt] = useState(0);
  const [level, setLevel] = useState(1);
  const [used, setUsed] = useState(false);
  const v = useRef({ s: 1, x: 0, y: 0 });
  const g = useRef({ fingers: new Map<number, Point>(), start: { x: 0, y: 0 }, moved: false, pinched: false, tap: { t: 0, x: 0, y: 0 } });
  const shot = shots[at];

  const fit = () => {
    const { clientWidth: W, clientHeight: H } = stage.current!;
    const k = Math.min(image.current!.clientWidth / shot.w, image.current!.clientHeight / shot.h);
    return { W, H, w: shot.w * k, h: shot.h * k, max: Math.min(6, Math.max(FIRST, 1.4 / k)) };
  };
  const paint = (smooth: boolean) => {
    const { s, x, y } = v.current;
    image.current!.style.transition = smooth ? '' : 'none';
    image.current!.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
  };
  const place = (s: number, x: number, y: number, smooth = false) => {
    const f = fit();
    const scale = Math.min(f.max, Math.max(1, s));
    const room = (size: number, box: number) => Math.max(0, (size * scale - box) / 2);
    const keep = (n: number, r: number) => Math.min(r, Math.max(-r, n));
    v.current = { s: scale, x: keep(x, room(f.w, f.W)), y: keep(y, room(f.h, f.H)) };
    setLevel(scale);
    if (scale > 1) setUsed(true);
    paint(smooth);
  };
  /** Amplia sem tirar do lugar o ponto `p`, medido a partir do centro da tela. */
  const zoomTo = (s: number, p: Point = { x: 0, y: 0 }, smooth = true) => {
    const { s: old, x, y } = v.current;
    const next = Math.min(fit().max, Math.max(1, s));
    place(next, p.x - ((p.x - x) * next) / old, p.y - ((p.y - y) * next) / old, smooth);
  };
  const go = (step: number) => setAt((i) => Math.min(shots.length - 1, Math.max(0, i + step)));

  useEffect(() => { dialog.current!.showModal(); }, []);
  useEffect(() => {
    const reset = () => { g.current.fingers.clear(); place(1, 0, 0); };
    reset();
    addEventListener('resize', reset);
    return () => removeEventListener('resize', reset);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [at]);

  const local = (e: PointerEvent): Point => {
    const r = stage.current!.getBoundingClientRect();
    return { x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top - r.height / 2 };
  };
  const down = (e: PointerEvent) => {
    const { fingers } = g.current;
    stage.current!.setPointerCapture(e.pointerId);
    const p = local(e);
    if (!fingers.size) Object.assign(g.current, { start: p, moved: false, pinched: false });
    fingers.set(e.pointerId, p);
    if (fingers.size > 1) g.current.pinched = true;
  };
  const move = (e: PointerEvent) => {
    const { fingers, start, pinched } = g.current;
    const before = fingers.get(e.pointerId);
    if (!before) return;
    const p = local(e);
    if (Math.hypot(p.x - start.x, p.y - start.y) > 8) g.current.moved = true;
    const other = [...fingers].find(([id]) => id !== e.pointerId)?.[1];
    fingers.set(e.pointerId, p);
    const { s, x, y } = v.current;
    if (other) {
      const mid = (a: Point) => ({ x: (a.x + other.x) / 2, y: (a.y + other.y) / 2 });
      const [m0, m1] = [mid(before), mid(p)];
      const next = Math.min(fit().max, Math.max(1, (s * Math.hypot(p.x - other.x, p.y - other.y)) / Math.max(1, Math.hypot(before.x - other.x, before.y - other.y))));
      place(next, m1.x - ((m0.x - x) * next) / s, m1.y - ((m0.y - y) * next) / s);
    } else if (s > 1) place(s, x + p.x - before.x, y + p.y - before.y);
    else if (g.current.moved && !pinched) {
      const [dx, dy] = [p.x - start.x, p.y - start.y];
      const side = Math.abs(dx) > Math.abs(dy);
      v.current = { s: 1, x: side && shots.length > 1 ? dx : 0, y: side ? 0 : Math.max(0, dy) };
      paint(false);
    }
  };
  const up = (e: PointerEvent) => {
    const { fingers, moved, pinched, tap } = g.current;
    if (!fingers.delete(e.pointerId) || fingers.size) return;
    const { s, x, y } = v.current;
    if (e.type === 'pointercancel') { if (s === 1) place(1, 0, 0, true); return; }
    if (!moved && !pinched) {
      const p = local(e);
      const twice = e.timeStamp - tap.t < 320 && Math.hypot(p.x - tap.x, p.y - tap.y) < 40;
      g.current.tap = twice ? { t: 0, x: 0, y: 0 } : { t: e.timeStamp, ...p };
      if (twice) zoomTo(s > 1 ? 1 : FIRST, p);
    } else if (s === 1 && !pinched) {
      if (y > 90) dialog.current!.close();
      else if (Math.abs(x) > 60 && shots[at - Math.sign(x)]) go(-Math.sign(x));
      else place(1, 0, 0, true);
    }
  };

  const half = shot.src.replace(/\.webp$/, '-m.webp');
  return (
    <dialog className="zoom" ref={dialog} onClose={close} aria-label="Imagem ampliada" onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}>
      <div className="zoom__stage" ref={stage} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <img key={shot.src} ref={image} src={shot.src} alt={shot.alt} draggable={false} style={{ backgroundImage: `url("${half}")` }} />
      </div>
      <button type="button" className="zoom__btn zoom__close" aria-label="Fechar" onClick={() => dialog.current!.close()}><X size={24} aria-hidden="true" /></button>
      <p className={cx('zoom__hint', used && 'is-gone')} aria-hidden="true">Toque duas vezes ou use dois dedos para ampliar</p>
      <div className="zoom__bar">
        {shots.length > 1 && <button type="button" className="zoom__btn" aria-label="Imagem anterior" aria-disabled={!at} onClick={() => go(-1)}><ChevronLeft size={24} aria-hidden="true" /></button>}
        <button type="button" className="zoom__btn" aria-label="Reduzir" aria-disabled={level <= 1} onClick={() => zoomTo(v.current.s / 1.6)}><Minus size={24} aria-hidden="true" /></button>
        <button type="button" className="zoom__btn" aria-label="Ampliar" onClick={() => zoomTo(v.current.s * 1.6)}><Plus size={24} aria-hidden="true" /></button>
        {shots.length > 1 && <button type="button" className="zoom__btn" aria-label="Próxima imagem" aria-disabled={at === shots.length - 1} onClick={() => go(1)}><ChevronRight size={24} aria-hidden="true" /></button>}
        {shots.length > 1 && <span className="sr" role="status">Imagem {at + 1} de {shots.length}</span>}
      </div>
    </dialog>
  );
}

/** Botão invisível por cima da imagem, só no celular e em telas de toque (study.css). Fica dentro de um bloco com `position: relative`. */
export function Zoom({ shots, label = 'Ampliar imagem' }: { shots: ZoomShot[]; label?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="zoom-open" aria-label={label} aria-haspopup="dialog" onClick={() => setOpen(true)}><span><Maximize2 size={18} aria-hidden="true" /></span></button>
      {open && <Viewer shots={shots} close={() => setOpen(false)} />}
    </>
  );
}
