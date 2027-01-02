import { about, person } from '@/data/site';

/** Faixa contínua de fotos. Para com o cursor em cima ou com o foco do teclado; a segunda cópia só existe para a volta não ter emenda. */
export function Moments() {
  const row = (copy: boolean) => (
    <ul className="moments__row" aria-hidden={copy || undefined}>
      {about.moments.map((m) => <li key={m.src}><img src={m.src} alt={copy ? '' : m.alt} width={660} height={880} loading="lazy" decoding="async" draggable={false} /></li>)}
    </ul>
  );
  return <div className="moments" role="region" aria-label={`Momentos de ${person.name}`} tabIndex={0} data-in=""><div className="moments__track">{row(false)}{row(true)}</div></div>;
}
