'use client';

import { useEffect, useRef, useState } from 'react';
import { about, person } from '@/data/site';
import { sized } from '@/lib/imagem';
import { cx } from './ui';

export function Gallery() {
  const { photos } = about;
  const [at, setAt] = useState(0);
  const start = useRef(0);
  const go = (i: number) => setAt((i + photos.length) % photos.length);
  useEffect(() => {
    const el = document.getElementById('gallery');
    const key = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') setAt((i) => (i + 1) % photos.length); if (e.key === 'ArrowLeft') setAt((i) => (i - 1 + photos.length) % photos.length); };
    el?.addEventListener('keydown', key);
    return () => el?.removeEventListener('keydown', key);
  }, [photos.length]);
  return (
    <div className="gallery" id="gallery" data-in="" data-kind="pixel" role="group" aria-label={`Fotos de ${person.name}`}
      onPointerDown={(e) => { start.current = e.clientX; }}
      onPointerUp={(e) => { const d = e.clientX - start.current; if (Math.abs(d) > 40) go(at + (d < 0 ? 1 : -1)); }}>
      {photos.map((p, i) => (
        <div key={i} className={cx('gallery__photo', i === at && 'is-active')} aria-hidden={i !== at}>
          {p.src ? <img {...sized(p.src, 1400, '(min-width: 1200px) 715px, 90vw')} alt={p.caption} loading="lazy" decoding="async" draggable={false} /> : <span className="label">[ Foto {i + 1} ]</span>}
        </div>
      ))}
      {photos.length > 1 && <><span className="tag" key={at}>{photos[at].caption}</span>
      <div className="gallery__dots">{photos.map((_, i) => <button key={i} type="button" aria-label={`Ver foto ${i + 1}`} aria-current={i === at || undefined} onClick={() => setAt(i)} />)}</div></>}
    </div>
  );
}
