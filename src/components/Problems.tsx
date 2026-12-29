import { Check, X } from 'lucide-react';
import { comparison, problems } from '@/data/site';
import { cx, Eyebrow, Section, WhatsButton } from './ui';

export function Problems() {
  return (
    <Section className="problems" labelledby="problema-t">
      <div className="head">
        <Eyebrow>Problema</Eyebrow>
        <h2 id="problema-t">Um produto confuso afasta <span className="soft">quem precisa dele.</span></h2>
      </div>
      <div className="problems__body">
        <ol className="tray problems__grid">
          {problems.map((p, i) => (
            <li key={p.title}>
              <span className="index" aria-hidden="true">[ {problems.map((_, n) => <span key={n} className={cx(n === i && 'on')}>{n + 1} </span>)}]</span>
              <div><h3>{p.title}</h3><p>{p.text}</p></div>
            </li>
          ))}
        </ol>
        <div className="tray solution">
          <div className="solution__intro">
            <div>
              <Eyebrow>Solução</Eyebrow>
              <h2>Mais do que deixar a tela bonita. <span className="soft">Faça ela ser entendida.</span></h2>
              <p className="lead">Reviso o fluxo inteiro, defino o que merece destaque em cada etapa e monto um sistema de componentes que o seu time consegue usar, manter e ampliar depois da entrega, sem depender de mim.</p>
            </div>
            <WhatsButton text="Entrar em contato" />
          </div>
          <div className="solution__card">
            <p className="pixel">[ Antes ]</p>
            <div><h3><span className="soft">Sem um</span> design<br />pensado</h3>
            <ul className="marks marks--no">{comparison.before.map((t) => <li key={t}><X size={16} aria-hidden="true" />{t}</li>)}</ul></div>
          </div>
          <div className="solution__card grad-2 on-dark">
            <p className="pixel tint">[ Depois ]</p>
            <div><h3><span className="tint">Com um</span> design<br />pensado</h3>
            <ul className="marks">{comparison.after.map((t) => <li key={t}><Check size={16} aria-hidden="true" />{t}</li>)}</ul></div>
          </div>
        </div>
      </div>
    </Section>
  );
}
