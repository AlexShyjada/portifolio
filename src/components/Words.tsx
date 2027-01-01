import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react';

/** Separa um título em palavras, para elas surgirem uma a uma. O texto, os espaços e as quebras de linha ficam iguais. */
export function Words({ children }: { children: ReactNode }) {
  let n = 0;
  const split = (node: ReactNode): ReactNode => Children.map(node, (c) => {
    if (typeof c === 'string') return c.split(/(\s+)/).map((w, i) => (w.trim() ? <span className="w" key={i} style={{ '--n': n++ } as React.CSSProperties}>{w}</span> : w));
    if (!isValidElement(c) || typeof c.type !== 'string') return c;
    const { children: inner, className } = (c as ReactElement<{ children?: ReactNode; className?: string }>).props;
    return inner && className !== 'sr' ? cloneElement(c, undefined, split(inner)) : c;
  });
  return <>{split(children)}</>;
}
