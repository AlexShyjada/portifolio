'use client';

import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { createPortal, flushSync } from 'react-dom';
import { coverSized } from '@/lib/imagem';
import { prefersCalm } from '@/lib/hooks';
import { grid } from '@/lib/dither';
import { Roll } from './ui';
import { StudyHero, type HeroData } from './StudyHero';

type M3 = number[];
export type StudyCover = { src: string; /** Leva a captura do carrossel (1920 x 1080) até a tela do notebook na capa (2400 x 1350): matriz 3 x 3, por linhas. */ screen: M3; /** Quanto da captura fica fora da tela do notebook: laterais e base, em px. */ crop?: [number, number] };
type Props = { href: string; name: string; cover?: StudyCover; hero?: HeroData };
type Box = { left: number; top: number; width: number };
const TIME = 480;
type P = [number, number];
export const OVER = 'entry-stage';
const [CW, CH, SW, SH] = [2400, 1350, 1920, 1080];
export const load = (src: string) => { const { sizes, srcSet } = coverSized(src); return Object.assign(new Image(), { sizes, srcset: srcSet, src }); };
/** No celular a capa fica abaixo da dobra e não há aonde levá-la: a página inteira desliza, e volta pelo mesmo lado. */
export const slides = (top = 0) => innerWidth < 640 || top > innerHeight - 120;
export const SLIDE = { duration: 340, easing: 'cubic-bezier(0.2, 0, 0, 1)', fill: 'both' } as const;
const warm = (src?: string) => { if (src && !prefersCalm()) load(src); };

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mix = (a: P, b: P, t: number): P => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
/** Sai com calma e pousa devagar. */
const ease = (t: number) => 1 - (1 - t) ** 4 * (1 + 4 * t);
const put = (m: M3, [x, y]: P): P => { const w = m[6] * x + m[7] * y + m[8]; return [(m[0] * x + m[1] * y + m[2]) / w, (m[3] * x + m[4] * y + m[5]) / w]; };

/** matrix3d que leva o retângulo da captura aos quatro cantos dados. */
function toQuad([[x0, y0], [x1, y1], [x2, y2], [x3, y3]]: P[]) {
  const [dx1, dx2, dx3] = [x1 - x2, x3 - x2, x0 - x1 + x2 - x3];
  const [dy1, dy2, dy3] = [y1 - y2, y3 - y2, y0 - y1 + y2 - y3];
  const d = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / d;
  const h = (dx1 * dy3 - dx3 * dy1) / d;
  return `matrix3d(${[(x1 - x0 + g * x1) / SW, (y1 - y0 + g * y1) / SW, 0, g / SW, (x3 - x0 + h * x3) / SH, (y3 - y0 + h * y3) / SH, 0, h / SH, 0, 0, 1, 0, x0, y0, 0, 1].map((n) => n.toFixed(9)).join()})`;
}

/** Os pontinhos do início por cima da capa: no meio do caminho ela se desfaz em pontos e, ao pousar, se forma de novo. */
function dust(stage: HTMLElement, W: number, H: number) {
  const canvas = document.createElement('canvas'), size = 4, pen = canvas.getContext('2d');
  const [cols, rows] = [Math.ceil(W / size), Math.ceil(H / size)];
  canvas.width = cols; canvas.height = rows; canvas.className = 'entry-stage__dust';
  canvas.style.cssText = `width:${cols * size}px;height:${rows * size}px`;
  stage.append(canvas);
  if (!pen) return () => {};
  const image = pen.createImageData(cols, rows), px = new Uint32Array(image.data.buffer);
  // Uma onda suave, para os pontos não surgirem todos ao mesmo tempo.
  const wave = new Float32Array(cols * rows);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) wave[j * cols + i] = 0.9 + 0.35 * Math.sin(i * 0.021 + j * 0.013) + 0.2 * Math.sin(j * 0.047 - i * 0.017);
  return (p: number) => {
    const much = Math.min(1, Math.sin(Math.PI * p) * 1.15);
    for (let j = 0, n = 0; j < rows; j++) { const row = grid[j & 7]; for (let i = 0; i < cols; i++, n++) px[n] = much * Math.min(0.94, wave[n]) > row[i & 7] ? 0xff0b0909 : 0; }
    pen.putImageData(image, 0, 0);
  };
}

/** Nos dois sentidos, sai com calma e pousa devagar. */
function play(draw: (p: number) => void, back: boolean) {
  draw(back ? 1 : 0);
  return new Promise<void>((done) => {
    let first = 0;
    const step = (now: number) => {
      first ||= now;
      const t = Math.min(1, (now - first) / TIME);
      draw(back ? 1 - ease(t) : ease(t));
      if (t < 1) requestAnimationFrame(step); else done();
    };
    requestAnimationFrame(step);
  });
}

/**
 * A câmera se afasta da captura do carrossel e mostra que ela está na tela do notebook da capa.
 * É um movimento só: do cartão até o lugar da capa na página do estudo (`to`). Com `back`, faz o caminho inverso.
 * As duas imagens têm o mesmo conteúdo, então nada troca de lugar.
 * A rolagem nunca fica presa: a cena acompanha a página, e `moved` recebe quanto ela já rolou.
 */
export function pullBack(card: HTMLElement, cover: HTMLImageElement, { screen, crop: [side, base] = [240, 180] }: StudyCover, dest: Box, back = false, moved?: (y: number) => void) {
  const box = card.getBoundingClientRect();
  const shot = card.querySelector<HTMLImageElement>('.case__screen img');
  const W = document.documentElement.clientWidth;
  const H = innerHeight;
  const make = (name: string, parent: Element) => { const e = document.createElement('div'); e.className = name; parent.append(e); return e; };
  const stage = make(OVER, document.body);
  stage.setAttribute('aria-hidden', 'true');
  let [last, rolled] = [scrollY, 0];
  const follow = () => {
    if (!stage.isConnected) { removeEventListener('scroll', follow); return; }
    rolled += scrollY - last;
    last = scrollY;
    // O estudo abre no topo: antes dele não há para onde subir.
    if (!back) rolled = Math.max(0, rolled);
    stage.style.translate = `0 ${-rolled}px`;
    moved?.(rolled);
  };
  addEventListener('scroll', follow, { passive: true });
  Object.assign(stage.style, { width: `${W}px`, background: card.style.background });
  const world = make('entry-stage__world', stage);
  cover.alt = '';
  // Na grade, o cartão já mostra a capa: ela só cresce do recorte do cartão até o lugar dela.
  if (!shot) {
    world.append(cover);
    Object.assign(cover.style, { width: `${CW}px`, height: `${CH}px`, maxWidth: 'none' });
    // O cartão fica vazio enquanto a capa dele viaja.
    const own = card.querySelector('img')!;
    own.style.opacity = '0';
    const near = Math.max(box.width / CW, box.height / CH);
    const full = dest.width / CW, points = dust(stage, W, H);
    return play((p) => {
      points(p);
      const k = near * (full / near) ** p;
      const t = full === near ? p : (k - near) / (full - near);
      const [x, y] = mix([box.left + (box.width - CW * near) / 2, box.top + (box.height - CH * near) / 2], [dest.left, dest.top], t);
      world.style.transform = `matrix(${k}, 0, 0, ${k}, ${x}, ${y})`;
      stage.style.clipPath = `inset(${lerp(box.top, dest.top, t)}px ${W - lerp(box.right, dest.left + dest.width, t)}px ${H - lerp(box.bottom, dest.top + CH * full, t)}px ${lerp(box.left, dest.left, t)}px round ${lerp(16, 12, t)}px)`;
    }, back).then(() => { if (back) own.style.opacity = ''; });
  }
  const at = shot.getBoundingClientRect();
  const copy = new Image(SW, SH);
  copy.src = shot.currentSrc || shot.src;
  copy.alt = '';
  world.append(cover, copy);

  const corners: P[] = [[0, 0], [SW, 0], [SW, SH], [0, SH]];
  const page = ([x, y]: P): P => [at.left + (x * at.width) / SW, at.top + (y * at.height) / SH];
  const [l, r]: P[] = [[240, 450], [1680, 450]];
  const [ql, qr] = [put(screen, l), put(screen, r)];
  const mid = mix(ql, qr, 0.5);
  const full = dest.width / CW;
  const near = ((1440 * at.width) / SW) / Math.hypot(qr[0] - ql[0], qr[1] - ql[1]);
  const from = mix(page(l), page(r), 0.5);
  const to: P = [dest.left + mid[0] * full, dest.top + mid[1] * full];
  // Posição do cartão dentro da cena, no começo do movimento.
  const start = corners.map((c): P => { const [x, y] = page(c); return [(x - from[0]) / near + mid[0], (y - from[1]) / near + mid[1]]; });
  const end = corners.map((c) => put(screen, c));

  const part = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));
  const tag = card.querySelector('.tag')?.cloneNode(true) as HTMLElement | undefined;
  if (tag) {
    const t = card.querySelector('.tag')!.getBoundingClientRect();
    Object.assign(tag.style, { left: `${t.left}px`, top: `${t.top}px`, right: 'auto' });
    stage.append(tag);
  }
  /** Um quadro, de 0 (cartão) a 1 (capa). Cena e recorte mudam juntos, para um nunca ficar atrás do outro. */
  const draw = (p: number) => {
    const k = near * (full / near) ** p;
    const [x, y] = mix(from, to, p);
    const [left, top] = [x - mid[0] * k, y - mid[1] * k];
    world.style.transform = `matrix(${k}, 0, 0, ${k}, ${left}, ${top})`;
    cover.style.opacity = `${part(p, 0, 0.3)}`;
    copy.style.transform = toQuad(start.map((c, i) => mix(c, end[i], p)));
    // Perto do fim, a captura já está encaixada: some por cima da mesma imagem.
    copy.style.opacity = `${1 - part(p, 0.92, 0.99)}`;
    const q = part(p, 0, 0.8);
    copy.style.clipPath = `inset(0 ${side * q}px ${base * q}px ${side * q}px round ${lerp(24, 12, q)}px)`;
    if (tag) tag.style.opacity = `${1 - part(p, 0, 0.06)}`;
    // O recorte vai do cartão às bordas da capa, sem passar das bordas da cena.
    const hold = Math.min(1, p / 0.25);
    const edge = (own: number, last: number, scene: number) => { const v = lerp(own, last, p); return v + Math.max(0, scene - v) * hold; };
    stage.style.clipPath = `inset(${edge(box.top, dest.top, top)}px ${edge(W - box.right, W - dest.left - dest.width, W - left - CW * k)}px ${edge(H - box.bottom, H - dest.top - CH * full, H - top - CH * k)}px ${edge(box.left, dest.left, left)}px round ${lerp(8, 12, p)}px)`;
  };
  return play(draw, back);
}

/**
 * Ao clicar, a abertura do estudo é montada por cima do início: o fundo escurece, os textos entram e a capa vai do cartão ao lugar dela.
 * Só depois a página troca, já igual ao último quadro, e o tempo de carregar não aparece.
 */
export function StudyLink({ href, name, cover, hero }: Props) {
  const [open, setOpen] = useState(false);
  const home = useRef<number>(undefined);
  // Ao voltar pelo navegador, a página pode reaparecer como estava: tira a passagem.
  useEffect(() => {
    const clear = (e: PageTransitionEvent) => {
      // Na primeira abertura não há o que limpar, e a capa que volta do estudo (StudyExit) já pode estar em movimento.
      if (!e.persisted) return;
      document.querySelectorAll(`.${OVER}`).forEach((e) => e.remove());
      document.querySelectorAll<HTMLElement>('.work__cover img').forEach((i) => { i.style.opacity = ''; });
      setOpen(false);
      // Se a pessoa rolou durante a passagem, o início volta para onde estava no clique.
      if (home.current !== undefined) scrollTo({ top: home.current, behavior: 'instant' });
      home.current = undefined;
    };
    addEventListener('pageshow', clear);
    return () => removeEventListener('pageshow', clear);
  }, []);

  const warmUp = () => {
    warm(cover?.src);
    if (prefersCalm() || document.querySelector(`link[rel="prefetch"][href="${href}"]`)) return;
    document.head.append(Object.assign(document.createElement('link'), { rel: 'prefetch', href }));
  };

  const enter = async (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !cover || !hero || prefersCalm()) return;
    const cards = [...document.querySelectorAll<HTMLElement>(`[data-card="${name}"]`)];
    const seen = (c: HTMLElement) => { const r = c.getBoundingClientRect(); return Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)); };
    const card = cards.sort((a, b) => seen(b) - seen(a))[0];
    // Para deslizar, o cartão não precisa estar na tela: em celular baixo, ele já saiu quando o botão aparece.
    if (!card || (!seen(card) && !slides())) return;
    e.preventDefault();
    if (document.querySelector(`.${OVER}`)) return;
    const url = e.currentTarget.href;
    const img = load(cover.src);
    // Rede lenta: não segura o clique, segue sem a passagem.
    const ready = slides() || await Promise.race([img.decode().then(() => true, () => false), new Promise<boolean>((r) => { setTimeout(r, 400, false); })]);
    if (ready) {
      flushSync(() => setOpen(true));
      const place = document.querySelector('.study-preview .study__cover')!;
      // A capa parada é medida sem a animação de entrada, que só vale para os textos.
      const { left, top, width } = place.getBoundingClientRect();
      const preview = document.querySelector('.study-preview')!;
      const slide = slides(top) || !seen(card);
      // O cabeçalho escurece junto com a passagem; no celular, ele vem com a página que entra.
      if (!slide) dispatchEvent(new Event('passagem'));
      home.current = scrollY;
      const keep = (y: number) => { preview.scrollTop = y; try { sessionStorage.setItem('rolagem', String(y)); } catch { /* sem armazenamento, o estudo abre no topo */ } };
      keep(0);
      if (slide) {
        // A rolagem continua solta: o que a pessoa rolar durante a passagem vale para o estudo.
        const from = scrollY;
        const head = document.querySelector('.header')!.cloneNode(true) as HTMLElement;
        head.querySelector('dialog')?.remove();
        head.className = 'header on-dark';
        preview.append(head);
        const follow = () => { if (preview.isConnected) { const y = Math.max(0, scrollY - from); keep(y); head.style.top = `${y}px`; } else removeEventListener('scroll', follow); };
        addEventListener('scroll', follow, { passive: true });
        preview.classList.add('study-preview--slide');
        await preview.animate([{ transform: 'translateX(100%)' }, { transform: 'none' }], SLIDE).finished.catch(() => {});
      } else await Promise.all([pullBack(card, img, cover, { left, top, width }, false, keep), new Promise((r) => { setTimeout(r, TIME + 20); })]).catch(() => {});
      try { sessionStorage.setItem('entrada', String(Date.now())); } catch { /* sem armazenamento, o estudo usa a entrada do link direto */ }
      setTimeout(() => { document.querySelector(`.${OVER}`)?.remove(); card.querySelector('img')!.style.opacity = ''; setOpen(false); }, 6000);
    }
    location.assign(url);
  };

  return (
    <>
      <a className="btn btn--line" href={href} onClick={enter} onPointerEnter={warmUp} onFocus={warmUp}><Roll text="Ver estudo de caso" /><span className="sr"> {name}</span><ArrowRight size={16} aria-hidden="true" /></a>
      {open && hero && createPortal(<div className="study-preview" inert aria-hidden="true"><StudyHero study={hero} preview /><div className="study-preview__rest" /></div>, document.body)}
    </>
  );
}
