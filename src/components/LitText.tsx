'use client';

import { Fragment, useEffect, useRef } from 'react';

export type LitLine = { text: string; icons?: React.ReactNode[] };

/** As palavras acendem uma a uma conforme a rolagem. */
export function LitText({ id, lines }: { id: string; lines: LitLine[] }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const words = [...ref.current!.querySelectorAll('.w')];
    let queued = false;
    const read = () => {
      queued = false;
      const r = ref.current!.getBoundingClientRect();
      const p = (innerHeight * 0.8 - r.top) / (r.height + innerHeight * 0.15);
      words.forEach((w, i) => w.classList.toggle('on', i < p * words.length));
    };
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(read); } };
    read();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => { removeEventListener('scroll', queue); removeEventListener('resize', queue); };
  }, []);
  return (
    <h2 id={id} className="lit" ref={ref}>
      {lines.map(({ text, icons }, n) => (
        <span className={n === lines.length - 1 ? 'lit__line lit__line--strong' : 'lit__line'} key={text}>
          {text.split(' ').map((w, i) => <Fragment key={i}><span className="w">{w}</span>{' '}</Fragment>)}
          {icons && <span className="lit__icons w" aria-hidden="true">{icons.map((icon, i) => <i key={i}>{icon}</i>)}</span>}
        </span>
      ))}
    </h2>
  );
}
