'use client';

import { Camera, FileText, Layers, Mic, Phone, PhoneOff } from 'lucide-react';
import { steps } from '@/data/site';
import { useAutoplay } from '@/lib/hooks';
import { Screen } from './Screen';
import { cx, Eyebrow, Section } from './ui';

const code: [string, string][] = [
  ['k', 'export function'], ['n', ' Matricula() {'], ['k', '\n  const'], ['n', ' [turno, setTurno] = useState('], ['s', "'noite'"], ['n', ');'],
  ['k', '\n\n  return'], ['n', ' ('], ['t', '\n    <Etapa'], ['n', ' atual={'], ['s', '2'], ['n', '} total={'], ['s', '4'], ['n', '}>'],
  ['t', '\n      <Pergunta>'], ['n', '\n        Qual turno funciona para você?'], ['t', '\n      </Pergunta>'],
  ['t', '\n      <Opcoes'], ['n', ' valor={turno} aoMudar={setTurno} />'], ['t', '\n      <Botao>'], ['n', 'Continuar'], ['t', '</Botao>'], ['t', '\n    </Etapa>'], ['n', '\n  );\n}'],
];
const Bar = ({ text }: { text: string }) => <div className="browser__bar"><i /><i /><i /><span>{text}</span></div>;

/** Uma cena por etapa, só ilustração. */
const scenes = [
  <div className="win call" key="1">
    <div className="call__tiles">{['Você', 'Alex'].map((n, i) => <div key={n}><b>{n[0]}</b><span>{n}</span><p>{i ? 'O que esse passo pede?' : 'As pessoas desistem no terceiro passo.'}</p></div>)}</div>
    <div className="call__bar"><span><i />REC</span><i className="round"><Mic size={18} /></i><i className="round"><Camera size={18} /></i><i className="round round--ok"><Phone size={18} /></i><i className="round round--no"><PhoneOff size={18} /></i></div>
  </div>,
  <div className="win map" key="2">
    <Bar text="estrutura do produto" />
    <p className="map__switch"><b>Fluxo</b><span>Conteúdo</span></p>
    <div className="map__root">Portal</div>
    <div className="map__nodes">{['Hoje', 'Disciplinas', 'Notas', 'Conta'].map((n, i) => <span key={n} className={cx(i === 1 && 'on')}><FileText size={14} />{n}</span>)}</div>
    <div className="map__box"><small><Layers size={14} />Seções de Disciplinas</small>{['Próxima entrega', 'Aulas da semana', 'Materiais', 'Fórum da turma', 'Presença', 'Avaliações'].map((n) => <p key={n}><b>{n}</b><i /><i /></p>)}</div>
  </div>,
  <div className="win build" key="3">
    <Bar text="matricula.tsx" />
    <pre>{code.map(([c, t], i) => <span key={i} className={`c-${c}`}>{t}</span>)}</pre>
    <div className="build__site"><Bar text="matricula.exemplo/etapa-2" /><Screen kind="matricula" /></div>
  </div>,
  <div className="win dash" key="4">
    <p className="dash__top"><b>Teste com pessoas</b><span>Dados de exemplo</span></p>
    <div className="dash__kpis">{[['Concluíram', '9 de 10'], ['Pediram ajuda', '1'], ['Voltaram', '2'], ['Tempo', '3 min']].map(([a, b]) => <p key={a}><small>{a}</small><b>{b}</b></p>)}</div>
    <div className="dash__chart"><small>Tarefas concluídas por rodada</small>
      <svg viewBox="0 0 600 170" preserveAspectRatio="none"><path className="grid" d="M0 42H600M0 85H600M0 128H600" /><path className="area" d="M0 138C80 132 110 112 170 108S270 92 320 74 420 62 470 38 560 28 600 18V170H0Z" /><path className="line" d="M0 138C80 132 110 112 170 108S270 92 320 74 420 62 470 38 560 28 600 18" /></svg></div>
    <div className="dash__rows">{[['Entendeu a pergunta', 96], ['Achou onde voltar', 82], ['Leu com texto ampliado', 90]].map(([a, b]) => <p key={a}><span>{a}</span><i><u style={{ width: `${b}%` }} /></i><b>{b}%</b></p>)}</div>
  </div>,
];

export function Process() {
  const auto = useAutoplay<HTMLDivElement>(steps.length);
  return (
    <Section id="processo" className="process" labelledby="processo-t">
      <div className={cx('process__grid', auto.running && 'is-running')} ref={auto.ref}>
        <div className="process__side">
          <div className="head">
            <Eyebrow>Processo em 4 etapas</Eyebrow>
            <h2 id="processo-t">Você conhece o seu negócio. <span className="soft">Eu cuido da interface.</span></h2>
          </div>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title} className={cx(i === auto.active && 'is-active')}>
                <h3><button type="button" aria-expanded={i === auto.active} aria-controls={`step${i}`} onClick={() => { auto.select(i); auto.setPaused(true); }}><i aria-hidden="true" /><span aria-hidden="true">0{i + 1}</span>{s.title}</button></h3>
                <div className="steps__body" id={`step${i}`}><p>{s.text}</p></div>
                <span className="bar">{i === auto.active && <i onAnimationEnd={auto.next} />}</span>
              </li>
            ))}
          </ol>
          <p className="process__note">Você acompanha cada etapa de perto e aprova a direção antes de avançarmos para a próxima.</p>
          <button type="button" className="motion-toggle" onClick={() => auto.setPaused(!auto.paused)}>{auto.paused ? 'Retomar' : 'Pausar'} troca automática</button>
        </div>
        <div className="process__visual" aria-hidden="true">{scenes.map((s, i) => <div key={i} className={cx('process__scene', i === auto.active && 'is-active')}>{s}</div>)}</div>
      </div>
    </Section>
  );
}
