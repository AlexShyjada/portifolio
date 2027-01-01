import { grid } from '@/components/Dots';

const DOT = 4, TILE = 8 * DOT, WIDE = 256;
const strips = new Map<number, Promise<string>>();
const wait = (ms: number) => new Promise<void>((r) => { setTimeout(r, ms); });

/**
 * Máscara em pontinhos: cheia em cima, uma faixa que se desfaz em pontos e vazia embaixo.
 * Ela desce sempre de 32 em 32 px, o tamanho do padrão: cada ponto acende no lugar, sem escorregar.
 */
function strip(h: number, band: number) {
  const key = h * 1e4 + band;
  let made = strips.get(key);
  if (!made) strips.set(key, made = new Promise((done, fail) => {
    const canvas = document.createElement('canvas'), pen = canvas.getContext('2d')!;
    const cols = WIDE / DOT, rows = band / DOT;
    canvas.width = WIDE; canvas.height = h + band;
    pen.fillRect(0, 0, WIDE, h);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      // Uma onda suave na borda, que se repete a cada 256 px.
      const wave = 0.12 * Math.sin((i / cols) * 2 * Math.PI) + 0.06 * Math.sin((i / cols) * 6 * Math.PI + 1);
      const edge = Math.sin(Math.PI * (j / rows));
      if (1 - j / rows + wave * edge > grid[j & 7][i & 7]) pen.fillRect(i * DOT, h + j * DOT, DOT, DOT);
    }
    canvas.toBlob((b) => (b ? done(URL.createObjectURL(b)) : fail(new Error('máscara'))));
  }));
  return made;
}

/** As imagens que a pessoa vai ver dentro do elemento, já prontas para desenhar. Rede lenta: espera no máximo 2,5 s. */
function ready(el: HTMLElement) {
  const seen = [...el.querySelectorAll('img')].filter((i) => { const r = i.getBoundingClientRect(); return r.width && r.right > 0 && r.left < innerWidth && getComputedStyle(i.parentElement!).opacity !== '0'; });
  return Promise.race([wait(2500), Promise.allSettled(seen.map((i) => { i.loading = 'eager'; return i.decode(); }))]);
}

/** Revela o elemento em pontinhos, de cima para baixo, depois que as imagens dele carregam. */
export async function reveal(el: HTMLElement, delay = 0) {
  const style = el.style;
  style.opacity = '0';
  try {
    const h = Math.ceil(el.offsetHeight / TILE) * TILE, band = Math.max(5, Math.round(h * 0.6 / TILE)) * TILE;
    const [mask] = await Promise.all([strip(h, band), ready(el), wait(delay)]);
    if (!CSS.supports('mask-position', '0 0')) return;
    Object.assign(style, { maskImage: `url(${mask})`, maskRepeat: 'repeat-x', maskSize: `${WIDE}px ${h + band}px` });
    const run = el.animate([{ maskPosition: `0 ${-h - band}px` }, { maskPosition: '0 0' }], { duration: Math.min(1100, 620 + h * 0.5), easing: `steps(${(h + band) / TILE}, end)`, fill: 'backwards' });
    style.opacity = '';
    await run.finished;
  } catch { /* sem máscara, a imagem só aparece */ } finally {
    for (const p of ['opacity', 'mask-image', 'mask-repeat', 'mask-size']) style.removeProperty(p);
  }
}
