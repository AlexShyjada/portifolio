import { grid } from './dither';

const CELL = 6, DOT = 3, LOOP = 7000, STEP = 110; // os mesmos pontos e o mesmo ritmo do início (Dots.tsx)
const { sin, min, max } = Math, TAU = 2 * Math.PI;
const unit = (v: number) => max(0, min(1, v));

type Shape = (x: number, y: number) => number;
type Plan = { shape: Shape; /** Cor do meio e das bordas, em rgb. */ ink: [string, string] };

/** Pontos de 8 bits que se movem como água dentro de `canvas`. `plan` diz, a cada medida, onde eles ficam: 0 é vazio, 1 é cheio. */
function dots(canvas: HTMLCanvasElement, plan: () => Plan) {
  const box = canvas.parentElement!, pen = canvas.getContext('2d');
  if (!pen) return () => {};
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, dpr = 1, timer = 0, visible = false, now: Plan | null = null;

  const draw = (a: number) => {
    if (!now) return;
    pen.clearRect(0, 0, canvas.width, canvas.height);
    const s = Math.round(CELL * dpr), d = Math.round(DOT * dpr);
    for (let j = 0; j * s < canvas.height; j++) for (let i = 0; i * s < canvas.width; i++) {
      const x = (i * s) / dpr, y = (j * s) / dpr, base = now.shape(x, y);
      if (!base) continue;
      const nx = x / 220, ny = y / 90;
      const wx = nx + 0.7 * sin(ny * 0.6 + a) + 0.35 * sin(ny * 1.3 - a), wy = ny + 0.8 * sin(nx * 0.5 - a) + 0.3 * sin(nx * 1.7 + a * 2);
      const f = 0.5 + 0.25 * sin(wx * 1.1 + wy * 0.9 + a) + 0.17 * sin(wx * 2.3 - wy * 0.7 - a * 2) + 0.13 * sin(wy * 2.1 + wx * 0.4 + a);
      const q = base * max(0, 0.3 + (f - 0.28) * 1.5);
      if (q <= grid[j & 7][i & 7]) continue;
      pen.fillStyle = `rgb(${now.ink[+(base <= 0.62)]} / ${min(1, 0.4 + 0.6 * q)})`;
      pen.fillRect(i * s, j * s, d, d);
    }
  };
  const phase = () => ((performance.now() % LOOP) / LOOP) * TAU;
  const run = () => { clearInterval(timer); if (w && visible && !document.hidden && !calm()) timer = window.setInterval(() => draw(phase()), STEP); };
  const measure = () => {
    w = canvas.clientWidth; dpr = min(devicePixelRatio || 1, 3);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(canvas.clientHeight * dpr);
    now = w ? plan() : null;
    draw(calm() ? 0 : phase()); run();
  };
  const size = new ResizeObserver(measure), seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
  size.observe(box); seen.observe(box); document.addEventListener('visibilitychange', run);
  return () => { clearInterval(timer); size.disconnect(); seen.disconnect(); document.removeEventListener('visibilitychange', run); };
}

/** Cartão de experiência: com duas colunas, sobem do canto de baixo, sob os botões; com uma, descem do canto de cima, ao lado deles. Nunca passam atrás de texto. */
export function cardDots(canvas: HTMLCanvasElement) {
  const card = canvas.parentElement!;
  return dots(canvas, () => {
    const box = card.getBoundingClientRect(), l = card.querySelector('.perks__links')!.getBoundingClientRect(), t = card.querySelector('.trail')!.getBoundingClientRect();
    const { width: w, height: h } = box, top = l.bottom - box.top + 32, right = t.left - box.left - 32, left = l.right - box.left + 32, bottom = t.top - box.top - 16;
    return { ink: ['24 110 138', '79 179 207'], shape: t.left > l.right
      ? (x, y) => unit((y - top) / max(1, h - top)) ** 0.8 * unit((right - x) / (right * 0.7))
      : (x, y) => unit((x - left) / max(1, w - left)) ** 0.8 * unit((bottom - y) / (bottom * 0.7)) };
  });
}

/** Menu: entram pela direita, ao lado dos links, e somem antes do topo e dos contatos. */
export function menuDots(canvas: HTMLCanvasElement) {
  const menu = canvas.parentElement!;
  return dots(canvas, () => {
    const box = menu.getBoundingClientRect(), links = [...menu.querySelectorAll('nav a')], first = links[0].getBoundingClientRect(), end = menu.querySelector('.menu__status')!.getBoundingClientRect().top - box.top;
    const top = first.top - box.top - 24;
    const rows = links.map((a) => { const r = a.getBoundingClientRect(); return [r.bottom - box.top, r.right - box.left + 12]; });
    return { ink: ['166 224 228', '79 179 207'], shape: (x, y) => {
      const edge = (rows.find(([b]) => y < b) ?? rows[rows.length - 1])[1];
      return x < edge ? 0 : unit((x - box.width * 0.36) / (box.width * 0.64)) * unit((y - top) / 120) * unit((end - 8 - y) / 120);
    } };
  });
}
