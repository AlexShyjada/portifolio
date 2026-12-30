import { Monitor } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Block, Pic, Study as Data } from '@/data/estudos/tipos';
import { sized } from '@/lib/imagem';
import { Minis } from './Minis';
import { CoverVideo, Motion } from './Motion';
import { Mural } from './Mural';
import { Ribbons } from './Ribbons';
import { StudyHero } from './StudyHero';
import { StudyExit } from './StudyExit';
import { StudyEntry } from './StudyEntry';
import { Toc } from './Toc';
import { cx, link, Section } from './ui';
import { Zoom } from './Zoom';

/** **negrito** e [link](endereço). */
const rich = (text: string): ReactNode[] => text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((s, i) => {
  if (s.startsWith('**')) return <strong key={i}>{s.slice(2, -2)}</strong>;
  const m = s.match(/^\[(.+)\]\((.+)\)$/);
  return m ? <a key={i} {...link(m[2])}>{m[1]}</a> : s;
});

const cell = (text: string) => {
  const hex = text.match(/#[0-9A-F]{6}/)?.[0];
  return hex ? <span className="swatch"><i style={{ background: hex }} aria-hidden="true" />{text}</span> : text;
};

function Picture({ p, className }: { p: Pic; className?: string }) {
  const img = <img className={cx('study__image', className)} {...sized(p.src, p.w, '(min-width: 1000px) calc(100vw - 500px), 92vw')} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" />;
  const zoom = <Zoom shots={[{ src: p.src, w: p.w, h: p.h, alt: p.alt }]} />;
  return p.motion ? <Motion src={p.motion}>{img}{zoom}</Motion> : <div className="motion">{img}{zoom}</div>;
}

const pictures = (s: Data) => [s.cover.src, s.highlight?.src, ...s.sections.flatMap((x) => x.blocks.flatMap((b) => (b.t === 'mural' ? b.shots.map((i) => i.src) : 'src' in b ? [b.src] : [])))];

function Piece({ b }: { b: Block }) {
  switch (b.t) {
    case 'h3': return <h3>{b.text}</h3>;
    case 'p': return <p>{rich(b.text)}</p>;
    case 'criterio': return <p className="study__criterion">{b.text}</p>;
    case 'ul': return <ul className="bullets">{b.items.map((i) => <li key={i}>{rich(i)}</li>)}</ul>;
    case 'ol': return <ol className="steps">{b.items.map((i) => <li key={i}><div>{rich(i)}</div></li>)}</ol>;
    case 'imagem': return <Picture p={b} />;
    case 'mural': return <Mural shots={b.shots} bg={b.bg} alt={b.alt} />;
    case 'faixas': return <Ribbons photo={b.src} alt={b.alt} />;
    case 'numeros': return <ul className="stats">{b.items.map((i) => <li key={i.valor}><strong>{i.valor}</strong><p>{rich(i.texto)}</p></li>)}</ul>;
    case 'tabela': return (
      <table role="table">
        <caption className="sr">{b.legenda}</caption>
        <thead role="rowgroup"><tr role="row">{b.head.map((h) => <th key={h} role="columnheader" scope="col">{h}</th>)}</tr></thead>
        <tbody role="rowgroup">{b.rows.map((r) => <tr key={r[0]} role="row"><th role="rowheader" scope="row">{cell(r[0])}</th>{r.slice(1).map((c, i) => <td key={i} role="cell" data-label={b.head[i + 1]}>{c}</td>)}</tr>)}</tbody>
      </table>
    );
  }
}

export function Study({ study: s, navigable }: { study: Data; navigable: boolean }) {
  return (
    <>
      <Minis srcs={pictures(s)} />
      <StudyExit id={s.id} />
      <StudyHero study={s}>
        <StudyEntry />
        {s.cover.video && <CoverVideo {...s.cover.video} />}
        <Zoom shots={[{ src: s.cover.src, w: s.cover.w, h: s.cover.h, alt: s.cover.alt }]} />
      </StudyHero>
      <Section className="study">
        <div className="study__grid">
          <Toc items={s.sections.map(({ id, title }) => ({ id, title }))} />
          <div className="study__body">
            {s.highlight && <Picture p={s.highlight} className="study__highlight" />}
            {s.sections.map((x) => (
              <section key={x.id} id={x.id} aria-labelledby={`${x.id}-t`}>
                <h2 id={`${x.id}-t`}>{x.title}</h2>
                {x.blocks.map((b, i) => <Piece key={i} b={b} />)}
              </section>
            ))}
            <div className="study__end">
              {navigable && <a className="btn study__open" href={`/#projeto-${s.id}`}><Monitor size={16} aria-hidden="true" />Navegar no site</a>}
              <a className="btn btn--line" href="/#projetos">Ver outros projetos</a>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
