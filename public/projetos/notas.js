// Liga o site aos comentários do portfólio. Fora do portfólio, não faz nada.
(() => {
  if (window.parent === window) return;
  const send = (m) => window.parent.postMessage(m, '*');
  let last;
  const read = () => {
    const all = [...document.querySelectorAll('[data-nota]')].filter((s) => s.getClientRects().length);
    // Quais comentários existem nesta página. Vazio: a página não tem nenhum.
    const ids = [...new Set(all.map((s) => s.dataset.nota))];
    if (!all.length) { if (last !== '') send({ tipo: 'secao', id: (last = ''), ids }); return; }
    const line = innerHeight * 0.4;
    const end = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const now = end ? all.at(-1) : all.filter((s) => s.getBoundingClientRect().top <= line).at(-1) || all[0];
    const key = now.dataset.nota + '|' + ids;
    if (key !== last) { last = key; send({ tipo: 'secao', id: now.dataset.nota, ids }); }
  };
  addEventListener('scroll', read, { passive: true });
  addEventListener('resize', read);
  addEventListener('click', () => setTimeout(read, 50));
  addEventListener('hashchange', () => setTimeout(read, 50));
  addEventListener('keydown', (e) => e.key === 'Escape' && !e.defaultPrevented && send({ tipo: 'fechar' }));
  addEventListener('message', (e) => {
    if (e.source !== window.parent || e.data?.tipo !== 'ir') return;
    const el = document.querySelector(`[data-nota="${CSS.escape(e.data.id)}"]`);
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    last = undefined;
    el?.scrollIntoView({ behavior: calm ? 'instant' : 'smooth', block: 'start' });
    setTimeout(read, 1600);
  });
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', read); else read();
})();
