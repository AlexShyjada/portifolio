const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

/* Cabeçalho: tom conforme a seção atrás dele, e altura menor ao rolar */
const header = document.querySelector<HTMLElement>('[data-header]')!;
const sections = $$('[data-tone]').filter((e) => e !== header);
const lit = document.querySelector<HTMLElement>('[data-lit]');
const words = lit ? $$('.w', lit) : [];

function onScroll() {
  header.classList.toggle('is-compact', scrollY > 40);
  const y = header.offsetHeight / 2;
  for (const s of sections) {
    const r = s.getBoundingClientRect();
    if (r.top <= y && r.bottom > y) {
      const nearEnd = s.dataset.toneEnd && (y - r.top) / r.height > 0.86;
      header.dataset.tone = nearEnd ? s.dataset.toneEnd! : s.dataset.tone!;
      break;
    }
  }
  if (lit) {
    const r = lit.getBoundingClientRect();
    const p = calm ? 1 : clamp((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.3), 0, 1);
    words.forEach((w, i) => w.classList.toggle('on', i < p * words.length));
  }
}
let queued = false;
const queue = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { queued = false; onScroll(); });
};
addEventListener('scroll', queue, { passive: true });
addEventListener('resize', queue);
onScroll();

/* Menu no celular */
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]')!;
const menu = document.getElementById('menu')!;
const setMenu = (open: boolean) => { menu.hidden = !open; toggle.setAttribute('aria-expanded', String(open)); header.classList.toggle('is-open', open); };
toggle.addEventListener('click', () => setMenu(Boolean(menu.hidden)));
menu.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) setMenu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); toggle.focus(); } });

/* Entrada dos blocos e contagem dos números */
function count(el: HTMLElement) {
  const end = Number(el.dataset.count);
  const digits = Number(el.dataset.decimals);
  const t0 = performance.now();
  const tick = (t: number) => {
    const p = clamp((t - t0) / 1400, 0, 1);
    el.textContent = (end * (1 - (1 - p) ** 3)).toLocaleString('pt-BR', { minimumFractionDigits: digits, maximumFractionDigits: digits });
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
const seen = new IntersectionObserver((entries) => {
  for (const { isIntersecting, target } of entries) {
    if (!isIntersecting) continue;
    seen.unobserve(target);
    target.classList.add('is-in');
    if (!calm) $$('[data-count]', target).forEach(count);
  }
}, { rootMargin: '0px 0px -10% 0px' });
$$('[data-reveal]').forEach((el) => {
  const i = [...el.parentElement!.children].filter((c) => c.hasAttribute('data-reveal')).indexOf(el);
  el.style.setProperty('--delay', `${i * 0.1}s`);
  seen.observe(el);
});

/* Palavra digitada */
const typer = document.querySelector<HTMLElement>('[data-typer]');
if (typer && !calm) {
  const list: string[] = JSON.parse(typer.dataset.typer!);
  let word = 0, len = list[0].length, dir = -1, loops = 0;
  typer.classList.add('is-typing');
  const step = () => {
    len += dir;
    typer.textContent = list[word].slice(0, len) || '\u200b';
    let wait = dir < 0 ? 35 : 70;
    if (len === 0) { dir = 1; word = (word + 1) % list.length; if (word === 0) loops++; }
    // Para depois de duas voltas, para não disputar atenção com a leitura.
    if (len === list[word].length && dir > 0) { if (loops >= 2) { typer.classList.remove('is-typing'); return; } dir = -1; wait = 1800; }
    setTimeout(step, wait);
  };
  setTimeout(step, 1800);
}

/* Troca automática (serviços e processo) */
$$('[data-autoplay]').forEach((root) => {
  const tabs = $$<HTMLButtonElement>('[data-tab]', root);
  const slides = $$('[data-slide]', root);
  const panels = $$('[data-panel]', root);
  const bars = $$('[data-bar]', root);
  const isTabs = tabs[0].getAttribute('role') === 'tab';
  let now = 0;
  const show = (i: number) => {
    now = (i + tabs.length) % tabs.length;
    [slides, panels].forEach((l) => l.forEach((el, n) => el.classList.toggle('is-active', n === now)));
    tabs.forEach((t, n) => {
      t.setAttribute(isTabs ? 'aria-selected' : 'aria-expanded', String(n === now));
      if (isTabs) t.tabIndex = n === now ? 0 : -1;
    });
    bars.forEach((b) => b.classList.remove('is-running'));
    const bar = bars[now] ?? bars[0];
    void bar.offsetWidth; // reinicia a animação
    bar.classList.add('is-running');
  };
  const pause = root.querySelector<HTMLButtonElement>('[data-pause]')!;
  const setPaused = (on: boolean) => {
    root.classList.toggle('is-paused', on);
    pause.setAttribute('aria-label', on ? 'Retomar troca automática' : 'Pausar troca automática');
  };
  bars.forEach((b) => b.addEventListener('animationend', () => show(now + 1)));
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => { show(i); setPaused(true); });
    if (isTabs) t.addEventListener('keydown', (e) => {
      const to = ({ ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 } as Record<string, number>)[e.key];
      if (to === undefined) return;
      e.preventDefault();
      show(to); setPaused(true); tabs[now].focus();
    });
  });
  pause.addEventListener('click', () => setPaused(!root.classList.contains('is-paused')));
  new IntersectionObserver(([e]) => root.classList.toggle('is-idle', !e.isIntersecting), { threshold: 0.25 }).observe(root);
  root.classList.add('is-idle');
  show(0);
});

/* Faixa de telas */
$$('[data-marquee]').forEach((m) => {
  const b = m.querySelector<HTMLButtonElement>('[data-pause]')!;
  b.addEventListener('click', () => {
    const on = m.classList.toggle('is-paused');
    b.setAttribute('aria-label', on ? 'Retomar animação das telas' : 'Pausar animação das telas');
  });
});

/* Carrossel de projetos */
$$('[data-carousel]').forEach((root) => {
  const track = root.querySelector<HTMLElement>('[data-track]')!;
  const items = [...track.children] as HTMLElement[];
  const prev = root.querySelector('[data-prev]')!, next = root.querySelector('[data-next]')!;
  let now = 0;
  const step = () => items[1].offsetLeft - items[0].offsetLeft;
  const update = () => {
    now = clamp(Math.round(track.scrollLeft / step()), 0, items.length - 1);
    items.forEach((el, i) => el.classList.toggle('is-active', i === now));
    prev.setAttribute('aria-disabled', String(now === 0));
    next.setAttribute('aria-disabled', String(now === items.length - 1));
  };
  const go = (i: number) => track.scrollTo({ left: clamp(i, 0, items.length - 1) * step(), behavior: calm ? 'auto' : 'smooth' });
  prev.addEventListener('click', () => go(now - 1));
  next.addEventListener('click', () => go(now + 1));
  track.addEventListener('scroll', update, { passive: true });
  update();
});

/* Fotos */
$$('[data-photos]').forEach((root) => {
  const track = root.querySelector<HTMLElement>('[data-track]')!;
  const dots = $$('.photos__dots button', root);
  dots.forEach((d, i) => d.addEventListener('click', () => track.scrollTo({ left: i * track.clientWidth, behavior: calm ? 'auto' : 'smooth' })));
  track.addEventListener('scroll', () => {
    const now = Math.round(track.scrollLeft / track.clientWidth);
    dots.forEach((d, i) => (i === now ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')));
  }, { passive: true });
});

/* Depoimentos: abre um por vez */
$$('[data-quotes]').forEach((root) => {
  const items = $$('.quote', root);
  items.forEach((item) => item.querySelector('button')!.addEventListener('click', () => {
    items.forEach((o) => {
      o.classList.toggle('is-open', o === item);
      o.querySelector('button')!.setAttribute('aria-expanded', String(o === item));
    });
    const quote = item.querySelector<HTMLElement>('blockquote')!;
    quote.tabIndex = -1;
    quote.focus({ preventScroll: true });
  }));
});
