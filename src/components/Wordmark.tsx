import { person } from '@/data/site';

/** PROVISÓRIO: troque pelo SVG do seu logotipo, na proporção 177 por 16. */
export function Wordmark() {
  return <svg className="wordmark" viewBox="0 0 177 16" aria-hidden="true"><text x="0" y="15.4" textLength="177" lengthAdjust="spacingAndGlyphs">{person.name.toUpperCase()}</text></svg>;
}
