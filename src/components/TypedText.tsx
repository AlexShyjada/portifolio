import { Fragment } from 'react';

/** Texto que aparece palavra por palavra, depois de três pontinhos. A animação é toda em CSS. */
export function TypedText({ paragraphs }: { paragraphs: string[] }) {
  let n = 0;
  return (
    <>
      <span className="dots" aria-hidden="true"><i /><i /><i /></span>
      {paragraphs.map((p) => (
        <p key={p}>{p.split(' ').map((w, i) => <Fragment key={i}><span className="tw" style={{ '--i': n++ } as React.CSSProperties}>{w}</span>{' '}</Fragment>)}</p>
      ))}
    </>
  );
}
