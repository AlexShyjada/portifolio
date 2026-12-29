import { CircleCheck } from 'lucide-react';
import { AskCard } from './AskCard';
import { Marquee } from './Marquee';
import { Eyebrow, Section, WhatsButton } from './ui';

const promises = ['Uma primeira conversa sobre o seu objetivo.', 'Uma proposta com escopo e prazo por escrito.', 'Um design que o seu time consegue implementar.'];

export function Final() {
  return (
    <Section className="final" tone="dark" labelledby="final-t">
      <div className="final__grid">
        <div className="head"><Eyebrow>Vamos começar?</Eyebrow><h2 id="final-t"><span className="tint">Tem uma tela que ninguém entende?</span> Me mostre e eu digo por onde começaria.</h2></div>
        <div className="final__side">
          <ul>{promises.map((p) => <li key={p}><CircleCheck size={24} strokeWidth={1.75} aria-hidden="true" />{p}</li>)}</ul>
          <WhatsButton light text="Solicitar proposta" />
        </div>
      </div>
      <Marquee reverse />
      <AskCard />
    </Section>
  );
}
