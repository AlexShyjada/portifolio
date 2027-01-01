'use client';

import { useEffect, useRef } from 'react';
import { prefersCalm } from '@/lib/hooks';
import { Wordmark, wordmark } from './Wordmark';

const WIDE = 1291, TALL = 103.6, STROKE = 18; // medidas do logotipo, no vetor
/** Caracteres em pixels, de 3 x 5: # $ % & * + @ ! */
const glyphs = ['101111101111101', '011110010011110', '101001010100101', '010101010101011', '000101010101000', '000010111010000', '111101111100111', '010010010000010'];

/** Logotipo do rodapé formado por caracteres que trocam o tempo todo e se afastam do cursor. Por baixo fica a logo inteira, bem apagada, para ajudar a leitura. */
export function MarkDots() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!, box = canvas.parentElement!, pen = canvas.getContext('2d'), sheet = document.createElement('canvas'), ink = sheet.getContext('2d');
    if (!pen || !ink) return;
    const shape = new Path2D(wordmark), mouse = { x: 0, y: 0, tx: 0, ty: 0, on: 0, goal: 0 };
    let cells: { x: number; y: number; a: number; g: number }[] = [];
    let u = 1, dpr = 1, pad = 0, reach = 40, timer = 0, frame = 0, visible = false;

    const draw = () => {
      pen.clearRect(0, 0, canvas.width, canvas.height);
      for (const c of cells) {
        let { x, y } = c, near = 0;
        if (mouse.on > 0.01) {
          const dx = x - mouse.x, dy = y - mouse.y, d = Math.hypot(dx, dy) || 1;
          if (d < reach) { near = (1 - d / reach) * mouse.on; x += Math.round(dx / d * near * reach * 0.5); y += Math.round(dy / d * near * reach * 0.5); }
        }
        pen.globalAlpha = c.a;
        pen.drawImage(sheet, c.g * 3 * u, near > 0.12 ? 5 * u : 0, 3 * u, 5 * u, x + pad, y + pad, 3 * u, 5 * u);
      }
    };
    const swap = () => { for (const c of cells) if (Math.random() < 0.16) c.g = Math.random() * glyphs.length | 0; if (!frame) draw(); };
    const chase = () => {
      mouse.x += (mouse.tx - mouse.x) * 0.25; mouse.y += (mouse.ty - mouse.y) * 0.25; mouse.on += (mouse.goal - mouse.on) * 0.14;
      frame = mouse.on > 0.01 || mouse.goal ? requestAnimationFrame(chase) : 0;
      if (!frame) mouse.on = 0;
      box.style.setProperty('--x', `${mouse.x / dpr}px`); box.style.setProperty('--y', `${mouse.y / dpr}px`); box.style.setProperty('--r', `${reach * 0.9 * mouse.on / dpr}px`);
      draw();
    };
    const move = (e: PointerEvent) => {
      if (prefersCalm()) return;
      const r = box.getBoundingClientRect(); mouse.tx = (e.clientX - r.left) * dpr; mouse.ty = (e.clientY - r.top) * dpr;
      if (!mouse.goal && mouse.on < 0.05) { mouse.x = mouse.tx; mouse.y = mouse.ty; }
      mouse.goal = 1; if (!frame) frame = requestAnimationFrame(chase);
    };
    const leave = () => { mouse.goal = 0; };

    const measure = () => {
      const wide = box.clientWidth; dpr = Math.min(devicePixelRatio || 1, 3);
      if (!wide) return;
      const w = Math.round(wide * dpr), h = Math.ceil(w * TALL / WIDE), k = w / WIDE;
      u = Math.max(1, Math.round(k * STROKE / 16)); pad = Math.round(20 * dpr); reach = (wide > 800 ? 38 : 18) * dpr;
      canvas.width = w + 2 * pad; canvas.height = h + 2 * pad;
      canvas.style.cssText = `left:-20px;top:-20px;width:${canvas.width / dpr}px;height:${canvas.height / dpr}px`;
      sheet.width = glyphs.length * 3 * u; sheet.height = 10 * u;
      glyphs.forEach((g, n) => [...g].forEach((bit, i) => { if (bit === '1') for (const row of [0, 1]) { ink.fillStyle = row ? '#4fb3cf' : '#fff'; ink.fillRect((n * 3 + i % 3) * u, (Math.floor(i / 3) + 5 * row) * u, u, u); } }));
      // Quanto de cada célula a letra ocupa: nas bordas, o caractere aparece mais apagado.
      const plan = document.createElement('canvas'); plan.width = w; plan.height = h;
      const p = plan.getContext('2d', { willReadFrequently: true })!; p.setTransform(k, 0, 0, k, 0, 1.8 * k); p.fill(shape);
      const data = p.getImageData(0, 0, w, h).data, cw = 4 * u, ch = 6 * u; cells = [];
      for (let y = 0; y < h; y += ch) for (let x = 0; x < w; x += cw) {
        let sum = 0, n = 0;
        for (let j = y; j < Math.min(h, y + 5 * u); j++) for (let i = x; i < Math.min(w, x + 3 * u); i++) { sum += data[4 * (j * w + i) + 3]; n++; }
        const a = sum / n / 255; if (a > 0.2) cells.push({ x, y, a: Math.min(1, 0.15 + a), g: Math.random() * glyphs.length | 0 });
      }
      draw(); box.dataset.on = '';
    };
    const run = () => { clearInterval(timer); if (visible && !document.hidden && !prefersCalm()) timer = window.setInterval(swap, 110); };
    const resized = new ResizeObserver(measure), seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
    resized.observe(box); seen.observe(box); document.addEventListener('visibilitychange', run);
    box.addEventListener('pointermove', move); box.addEventListener('pointerleave', leave); box.addEventListener('pointercancel', leave);
    return () => {
      clearInterval(timer); cancelAnimationFrame(frame); resized.disconnect(); seen.disconnect(); document.removeEventListener('visibilitychange', run);
      box.removeEventListener('pointermove', move); box.removeEventListener('pointerleave', leave); box.removeEventListener('pointercancel', leave);
    };
  }, []);
  return <div className="footer__mark"><div className="footer__dots"><Wordmark /><canvas ref={ref} aria-hidden="true" /></div></div>;
}
