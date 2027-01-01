'use client';

import { useEffect } from 'react';
import { prefersCalm } from '@/lib/hooks';
import { reveal } from '@/lib/pixels';

/** Antes da primeira pintura: o que tem `data-in` começa escondido. Se o código da página não chegar, tudo aparece sozinho. */
const code = `(function(){try{var n=performance.getEntriesByType('navigation')[0],h=document.documentElement;
if(location.hash||sessionStorage.getItem('saida')||n&&n.type==='back_forward'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
h.classList.add('entrando');setTimeout(function(){h.classList.remove('entrando')},4000)}catch(e){}})()`;

const easing = 'cubic-bezier(0.22, 1, 0.36, 1)';
const [GAP, WORD] = [70, 45];
type Item = HTMLElement;
const show = (e: Element, from: string, duration: number, delay: number) => e.animate([{ opacity: 0, translate: from }, { opacity: 1, translate: '0 0' }], { duration, delay, easing, fill: 'backwards' });

/** Cada tipo de entrada: título (palavra por palavra), imagens (em pontinhos, uma tela atrás da outra na faixa) e o resto (sobe um pouco). */
function enter(el: Item, delay: number) {
  const kind = el.dataset.kind;
  el.dataset.in = 'go';
  const done = () => { el.dataset.in = 'done'; };
  if (kind === 'title') {
    const words = [...el.querySelectorAll('.w, .typer')];
    const all = words.map((w, i) => show(w, '0 0.5em', 700, delay + i * WORD));
    Promise.allSettled(all.map((a) => a.finished)).then(done);
  } else if (kind === 'ticker') {
    const near = [...el.querySelectorAll('.marquee__item')].filter((i) => { const r = i.getBoundingClientRect(); return r.right > 0 && r.left < innerWidth + 80; });
    near.sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left).forEach((i, n) => { void reveal(i as Item, delay + n * 110); });
    done();
  } else if (kind === 'pixel') void reveal(el, delay).then(done);
  else show(el, '0 24px', 800, delay).finished.then(done, done);
}

/** As partes da página surgem conforme a rolagem chega nelas, uma vez só. Nada muda de tamanho nem de lugar. */
export function Appear() {
  useEffect(() => {
    const root = document.documentElement;
    const fresh = root.classList.contains('entrando');
    const items = [...document.querySelectorAll<Item>('[data-in]')];
    let io: IntersectionObserver | undefined;
    const start = () => {
      if (prefersCalm()) { root.classList.remove('entrando'); return; }
      const late = performance.now() < 1500 ? 500 : 0;
      let first = true;
      io = new IntersectionObserver((list) => {
        const now = list.filter((e) => e.isIntersecting && (e.target as Item).dataset.in === 'wait').sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);
        let n = 0;
        for (const { target, boundingClientRect: r } of now) {
          const el = target as Item;
          io!.unobserve(el);
          // O que já passou da tela não precisa de animação.
          if (r.bottom < 0) el.dataset.in = 'done'; else enter(el, (first ? late : 0) + Math.min(n++, 6) * GAP);
        }
        first = false;
      }, { rootMargin: '100000px 0px -48px 0px' });
      for (const el of items) {
        // Fora da primeira abertura, só espera o que ainda está abaixo da tela: o que a pessoa já vê não pisca.
        if (!fresh && el.getBoundingClientRect().top < innerHeight) continue;
        el.dataset.in = 'wait';
        io.observe(el);
      }
      root.classList.remove('entrando');
    };
    // Na volta de um estudo ou em um link direto para uma seção, a página primeiro chega ao lugar.
    const timer = fresh ? 0 : window.setTimeout(start, 1200);
    if (fresh) start();
    return () => { clearTimeout(timer); io?.disconnect(); for (const el of items) el.dataset.in = ''; };
  }, []);
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
