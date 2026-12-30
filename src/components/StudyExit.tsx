'use client';

import { useEffect } from 'react';
import { prefersCalm } from '@/lib/hooks';
import { load, OVER, pullBack, type StudyCover } from './StudyLink';
import { cx } from './ui';

const KEY = 'saida';
const wait = (ms: number) => new Promise<void>((r) => { setTimeout(r, ms); });

/** O estudo de onde a pessoa acabou de sair, se saiu agora por um link da página. */
export function arriving(): string | undefined {
  try {
    const s = JSON.parse(sessionStorage.getItem(KEY)!);
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    return s && Date.now() - s.t < 8000 && nav?.type !== 'back_forward' ? s.id : undefined;
  } catch { return undefined; }
}

/** No início: a capa vai do lugar onde estava no estudo até o cartão do carrossel, e a página aparece em volta. Em outra seção, a cortina só clareia. */
export async function arrive(track: HTMLElement, project?: { name: string; cover?: StudyCover }) {
  const curtain = document.getElementById('chegada');
  if (!curtain?.className.includes('is-on')) return;
  try { sessionStorage.removeItem(KEY); } catch { /* sem armazenamento */ }
  const clear = () => { curtain.classList.remove('is-on', 'arrival--paper'); curtain.replaceChildren(); };
  // Vai direto à seção, sem rolagem suave por trás da cortina. O carrossel se acerta nos primeiros quadros.
  const root = document.documentElement;
  root.style.scrollBehavior = 'auto';
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  await wait(80);
  root.style.scrollBehavior = '';
  const fade = () => curtain.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, easing: 'ease-out', fill: 'forwards' });
  const held = curtain.querySelector('img');
  const cards = [...track.children].filter((c) => c.getAttribute('aria-label') === project?.name) as HTMLElement[];
  const card = cards.find((c) => { const r = c.getBoundingClientRect(); return r.left > -r.width / 2 && r.left < innerWidth / 2 && r.top > -r.height / 4 && r.top < innerHeight - r.height / 2; });
  if (held && location.hash === '#projetos' && card && project?.cover) {
    const shot = card.querySelector('img')!;
    shot.loading = 'eager';
    const cover = load(project.cover.src);
    const ready = await Promise.race([Promise.all([cover.decode(), shot.decode()]).then(() => true, () => false), wait(1200).then(() => false)]);
    if (ready) {
      const { left, top, width } = held.getBoundingClientRect();
      const done = pullBack(card, cover, project.cover.screen, { left, top, width }, true);
      held.remove();
      const veil = fade();
      await done.catch(() => {});
      document.querySelector(`.${OVER}`)?.remove();
      clear();
      veil.cancel();
      return;
    }
  }
  const veil = fade();
  await veil.finished.catch(() => {});
  clear();
  veil.cancel();
}

/** No estudo: ao clicar em um link para o início, tudo em volta da capa se apaga e ela fica parada, pronta para voltar ao cartão. Se ela já saiu da tela, a página só clareia. */
export function StudyExit({ id }: { id: string }) {
  useEffect(() => {
    const clear = () => document.querySelectorAll(`.${OVER}`).forEach((e) => e.remove());
    const leave = async (e: MouseEvent) => {
      const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href]');
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || prefersCalm()) return;
      if (a.origin !== location.origin || a.pathname === location.pathname || !/\/(index\.html)?$/.test(a.pathname) || a.pathname.includes('/estudos/') || a.hash.startsWith('#projeto-')) return;
      const cover = document.querySelector<HTMLImageElement>('.study__cover');
      if (!cover?.naturalWidth) return;
      e.preventDefault();
      if (document.querySelector(`.${OVER}`)) return;
      const url = a.href;
      const { left, top, width, bottom } = cover.getBoundingClientRect();
      const held = Math.min(bottom, innerHeight) - Math.max(top, 0) > 80;
      const stage = document.createElement('div');
      stage.className = cx(OVER, 'arrival is-on', !held && 'arrival--paper');
      stage.setAttribute('aria-hidden', 'true');
      let img: HTMLImageElement | undefined;
      if (held) {
        img = new Image();
        img.alt = '';
        img.src = cover.currentSrc;
        Object.assign(img.style, { left: `${left}px`, top: `${top}px`, width: `${width}px` });
        await img.decode().catch(() => {});
      }
      document.body.append(stage);
      if (img) { const top2 = document.createElement('div'); top2.className = `${OVER} arrival arrival--held is-on`; top2.append(img); document.body.append(top2); }
      await stage.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out', fill: 'both' }).finished.catch(() => {});
      // Garante que o último quadro foi pintado antes de trocar de página.
      await new Promise((ok) => { requestAnimationFrame(() => requestAnimationFrame(ok)); });
      try { sessionStorage.setItem(KEY, JSON.stringify({ id, capa: held ? cover.currentSrc : '', left, top, width, t: Date.now() })); } catch { /* sem armazenamento, o início abre sem a chegada */ }
      setTimeout(clear, 6000);
      location.assign(url);
    };
    const warm = () => { if (!document.querySelector('link[rel="prefetch"][data-home]')) { const l = Object.assign(document.createElement('link'), { rel: 'prefetch', href: document.querySelector<HTMLAnchorElement>('.study__back')!.href.split('#')[0] }); l.dataset.home = ''; document.head.append(l); } };
    const idle = setTimeout(warm, 3000);
    document.addEventListener('click', leave);
    addEventListener('pageshow', clear);
    return () => { clearTimeout(idle); document.removeEventListener('click', leave); removeEventListener('pageshow', clear); };
  }, [id]);
  return null;
}
