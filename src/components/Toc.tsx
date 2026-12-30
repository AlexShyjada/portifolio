'use client';

import { useEffect, useState } from 'react';

/** Índice do estudo de caso. Marca a seção que está na tela. */
export function Toc({ items }: { items: { id: string; title: string }[] }) {
  const [at, setAt] = useState(items[0].id);
  useEffect(() => {
    const seen = new IntersectionObserver((all) => { for (const e of all) if (e.isIntersecting) setAt(e.target.id); }, { rootMargin: '-25% 0px -70%' });
    for (const i of items) seen.observe(document.getElementById(i.id)!);
    return () => seen.disconnect();
  }, [items]);
  return (
    <nav className="toc" aria-label="Neste estudo">
      <ol>{items.map((i) => <li key={i.id}><a href={`#${i.id}`} aria-current={i.id === at ? 'location' : undefined}>{i.title}</a></li>)}</ol>
    </nav>
  );
}
