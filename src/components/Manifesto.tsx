import { ArrowRight, BookOpen, GraduationCap, Spade, Wallet } from 'lucide-react';
import { contactHref, standards } from '@/data/site';
import { LitText } from './LitText';
import { Slider } from './Slider';
import { TypedText } from './TypedText';
import { Avatar, Eyebrow, Roll, Section } from './ui';

const lines = [
  { text: 'Ninguém abre um sistema para admirar a tela.' },
  { text: 'O aluno quer saber a nota.', icons: [<GraduationCap key="a" size={20} />] },
  { text: 'O jogador quer saber o saldo.' },
  { text: 'Os dois têm pressa.' },
  { text: 'Os dois querem uma resposta.', icons: [<BookOpen key="b" size={18} />, <Wallet key="c" size={18} />, <Spade key="d" size={18} />] },
  { text: 'O seu produto está preparado para responder na primeira visita?' },
];

const reply = [
  'Uma universidade e um cassino on-line parecem mundos distantes, mas os dois lidam com regras densas, dinheiro, prazos e gente com pouco tempo. Meu trabalho é colocar a informação certa na frente e explicar a regra antes da decisão.',
];

export function Manifesto() {
  return (
    <Section className="manifesto" tone="dark" toneEnd="light" labelledby="manifesto-t">
      <div className="manifesto__head">
        <Eyebrow>O que as pessoas vieram fazer</Eyebrow>
        <div>
          <LitText id="manifesto-t" lines={lines} />
          <div className="chat typed" data-reveal>
            <Avatar size={56} />
            <div className="bubble">
              <TypedText paragraphs={reply} />
              <a className="chat__cta" href={contactHref}><Roll text="Vamos conversar?" /><ArrowRight size={18} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </div>
      <Slider className="standards" label="Diretrizes que sigo" count={standards.length}>
        {standards.map((s, i) => (
          <li key={s.label} data-reveal style={{ '--i': i } as React.CSSProperties}>
            <h3>{s.label}</h3>
            <p className="figure"><span data-count={s.value} data-decimals={s.decimals}>{s.value.toLocaleString('pt-BR', { minimumFractionDigits: s.decimals })}</span>{s.unit}</p>
            <p>{s.text}</p>
            <small>{s.source}</small>
          </li>
        ))}
      </Slider>
    </Section>
  );
}
