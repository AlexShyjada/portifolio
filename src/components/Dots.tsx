'use client';

import { useEffect, useRef } from 'react';
import { prefersCalm } from '@/lib/hooks';

/** Retícula ordenada 8x8: o limite de cada célula, de 0 a 1. */
export const grid = (() => {
  let m = [[0]];
  while (m.length < 8) {
    const n = m.length, old = m;
    m = Array.from({ length: 2 * n }, (_, y) => Array.from({ length: 2 * n }, (_, x) => 4 * old[y % n][x % n] + [[0, 2], [3, 1]][+(y >= n)][+(x >= n)]));
  }
  return m.map((l) => l.map((v) => (v + 0.5) / 64));
})();

const LOOP = 7000, STEP = 110; // um ciclo, em passos curtos, como nas animações em 8 bits
const { sin } = Math, TAU = 2 * Math.PI;

/** Pontinhos que se movem como água, entre o botão do início e a lista de benefícios, para nunca passar atrás de texto. */
export function Dots() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!, hero = canvas.parentElement!;
    const pen = canvas.getContext('2d'), cells = document.createElement('canvas'), ink = cells.getContext('2d');
    const top = hero.querySelector('.pill'), end = hero.querySelector('.benefits'), strip = hero.querySelector('.marquee');
    if (!pen || !ink || !top || !end) return;
    let cell = 6, cols = 0, rows = 0, from = 0, height = 1, rise = 240, start = 0, band = [0, 0], fade = 40, image: ImageData | null = null, mask: CanvasPattern | null = null;
    let timer = 0, visible = false;

    const draw = (t: number) => {
      if (!image) return;
      const px = image.data, a = t * TAU, last = rows * cell;
      px.fill(0);
      for (let j = 0; j < rows; j++) {
        const own = j * cell, y = from + own, v = y / height;
        const base = 0.95 * Math.max(0, Math.min(1, (y - start) / rise, (last - own) / 72));
        if (!base) continue;
        const [r, g, b] = v < 0.62 ? [79, 179, 207] : v < 0.82 ? [166, 224, 228] : [207, 236, 245], ny = y / 90;
        for (let i = 0; i < cols; i++) {
          const x = i * cell / 220;
          const wx = x + 0.7 * sin(ny * 0.6 + a) + 0.35 * sin(ny * 1.3 - a), wy = ny + 0.8 * sin(x * 0.5 - a) + 0.3 * sin(x * 1.7 + a * 2);
          const f = 0.5 + 0.25 * sin(wx * 1.1 + wy * 0.9 + a) + 0.17 * sin(wx * 2.3 - wy * 0.7 - a * 2) + 0.13 * sin(wy * 2.1 + wx * 0.4 + a);
          // Nas bordas, as telas da faixa somem no fundo: ali não há pontos, para a sombra ficar limpa.
          const side = Math.min(i, cols - 1 - i) * cell, away = Math.max(band[0] - y, y - band[1], 0);
          const clear = Math.max(0, Math.min(1, Math.max((side - fade) / (fade / 2), (away - cell) / 56)));
          const q = clear * base * Math.max(0, (f - 0.28) * 1.7);
          if (q <= grid[j & 7][i & 7]) continue;
          const o = 4 * (j * cols + i);
          px[o] = r; px[o + 1] = g; px[o + 2] = b; px[o + 3] = 255 * Math.min(1, 0.28 + 0.6 * q);
        }
      }
      ink.putImageData(image, 0, 0);
      const { width: w, height: h } = canvas;
      pen.globalCompositeOperation = 'copy'; pen.imageSmoothingEnabled = false; pen.drawImage(cells, 0, 0, w, h);
      pen.globalCompositeOperation = 'destination-in'; pen.fillStyle = mask!; pen.fillRect(0, 0, w, h);
    };
    const now = () => (performance.now() % LOOP) / LOOP;

    const measure = () => {
      const box = hero.getBoundingClientRect(), wide = innerWidth > 800, dpr = Math.min(devicePixelRatio || 1, 3);
      const size = Math.round((wide ? 6 : 5) * dpr), dot = Math.round((wide ? 3 : 2.5) * dpr); // em pixels da tela, para o ponto sair nítido
      cell = size / dpr; rise = wide ? 240 : 200; height = box.height;
      start = top.getBoundingClientRect().bottom - box.top - 10;
      const s = strip?.getBoundingClientRect(); band = s ? [s.top - box.top, s.bottom - box.top] : [0, 0]; fade = innerWidth >= 810 ? 140 : 40;
      from = Math.floor(start / cell) * cell;
      cols = Math.ceil(box.width / cell); rows = Math.max(1, Math.floor((end.getBoundingClientRect().top - box.top - 16 - from) / cell));
      cells.width = cols; cells.height = rows; image = ink.createImageData(cols, rows);
      canvas.width = cols * size; canvas.height = rows * size;
      canvas.style.cssText = `top:${from}px;width:${cols * cell}px;height:${rows * cell}px`;
      const tile = document.createElement('canvas'); tile.width = tile.height = size;
      tile.getContext('2d')!.fillRect(0, 0, dot, dot); mask = pen.createPattern(tile, 'repeat');
      draw(prefersCalm() ? 0 : now()); canvas.dataset.on = '';
    };
    const run = () => {
      clearInterval(timer);
      if (visible && !document.hidden && !prefersCalm()) timer = window.setInterval(() => { if (!strip?.classList.contains('is-paused')) draw(now()); }, STEP);
    };
    const size = new ResizeObserver(measure), seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
    size.observe(hero); seen.observe(canvas); document.addEventListener('visibilitychange', run);
    return () => { clearInterval(timer); size.disconnect(); seen.disconnect(); document.removeEventListener('visibilitychange', run); };
  }, []);
  return <canvas className="hero__dots" ref={ref} aria-hidden="true" />;
}
