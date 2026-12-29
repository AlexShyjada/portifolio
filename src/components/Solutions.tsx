'use client';

import { ArrowUp, Bell, Check, Clock, MessageCircle, Paperclip, Settings2, Sparkles, X } from 'lucide-react';
import { services } from '@/data/site';
import { useAutoplay } from '@/lib/hooks';
import { Screen } from './Screen';
import { Avatar, cx, Eyebrow, Section } from './ui';

const Browser = ({ url, children }: { url: string; children: React.ReactNode }) => (
  <div className="browser"><div className="browser__bar"><i /><i /><i /><span>{url}</span></div>{children}</div>
);
const Toast = ({ icon, title, text, n }: { icon: React.ReactNode; title: string; text: string; n: number }) => (
  <div className="pop toast" style={{ '--n': n } as React.CSSProperties}><i>{icon}</i><p><b>{title}</b>{text}</p></div>
);

/** Uma cena por serviço, só ilustração. */
const scenes = [
  <div className="scene scene--1" key="1">
    <Browser url="campus.exemplo/entregas"><Screen kind="campus" /></Browser>
    <div className="pop card-tasks" style={{ '--n': 0 } as React.CSSProperties}><small>Teste de usabilidade</small><b>Tarefas</b>{['Achar a entrega', 'Enviar o arquivo', 'Conferir a nota'].map((t, i) => <p key={t}><i className={cx(i < 2 && 'on')}>{i < 2 ? <Check size={12} /> : <X size={12} />}</i>{t}</p>)}</div>
    <div className="toasts"><Toast n={1} icon={<MessageCircle size={16} />} title="“Procurei em Notas.”" text="Sessão 3, minuto 4" /><Toast n={2} icon={<Clock size={16} />} title="Parou nesta tela" text="Rever o rótulo do botão" /></div>
  </div>,
  <div className="scene scene--2" key="2">
    <Browser url="matricula.exemplo/etapa-2"><Screen kind="matricula" /></Browser>
    <div className="pop card-say" style={{ '--n': 0 } as React.CSSProperties}><p><Avatar size={28} /><b>Comentário</b></p>E se o turno vier antes da escolha das disciplinas?</div>
    <div className="pop card-flow" style={{ '--n': 1 } as React.CSSProperties}><small>Etapas do fluxo</small><p><s>7</s><b>4</b></p></div>
  </div>,
  <div className="scene scene--3" key="3">
    <div className="phone"><Screen kind="limites" /></div>
    <div className="pop card-bars" style={{ '--n': 0 } as React.CSSProperties}><small>Limite usado na semana</small><p>{[34, 52, 28, 70, 46, 20, 38].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</p></div>
    <div className="toasts"><Toast n={1} icon={<Bell size={16} />} title="Limite quase no fim" text="Você decide se quer parar" /><Toast n={2} icon={<Check size={16} />} title="Saque confirmado" text="Prazo informado antes do envio" /></div>
  </div>,
  <div className="scene scene--4" key="4">
    <div className="assistant">
      <div className="assistant__top"><Avatar size={32} /><b>Biblioteca de componentes</b><i><Settings2 size={16} /></i><i><X size={16} /></i></div>
      <p className="assistant__ask">Qual botão uso para confirmar um saque?</p>
      <div className="assistant__answer"><Sparkles size={18} /><div><p>Use o botão primário, com o valor no rótulo:</p>{['Rótulo com verbo e valor.', 'Altura mínima de 48 px.', 'Estado de carregamento visível.', 'Mensagem de erro ao lado.'].map((t, i) => <p key={t}><b>{i + 1}</b>{t}</p>)}</div></div>
      <div className="assistant__input"><Paperclip size={16} /><span>Pergunte sobre um componente</span><i><ArrowUp size={16} /></i></div>
    </div>
  </div>,
];

export function Solutions() {
  const auto = useAutoplay<HTMLDivElement>(services.length);
  const pick = (i: number) => { auto.select(i); auto.setPaused(true); };
  const onKey = (e: React.KeyboardEvent) => {
    const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const i = (auto.active + d + services.length) % services.length;
    pick(i);
    document.getElementById(`st${i}`)?.focus();
  };
  return (
    <Section id="servicos" className="solutions" labelledby="servicos-t">
      <div className="head">
        <Eyebrow>Serviços</Eyebrow>
        <h2 id="servicos-t">O design certo <span className="soft">para o momento do seu produto.</span></h2>
        <p className="lead">Entro no começo, no meio ou quando o produto já cresceu mais do que as telas aguentam.</p>
      </div>
      <div className={cx('tray sol', auto.running && 'is-running')} ref={auto.ref}>
        <div className="sol__media" aria-hidden="true">
          {scenes.map((s, i) => <div key={i} className={cx('sol__slide', i === auto.active && 'is-active')}>{s}</div>)}
        </div>
        <div className="sol__side">
          <div className="sol__tabs" role="tablist" aria-label="Serviços" aria-orientation="vertical" onKeyDown={onKey}>
            {services.map((s, i) => <button key={s.title} type="button" role="tab" id={`st${i}`} aria-controls={`sp${i}`} aria-selected={i === auto.active} tabIndex={i === auto.active ? 0 : -1} onClick={() => pick(i)}>{s.title}</button>)}
          </div>
          <div className="sol__foot">
            <div className="sol__panels">{services.map((s, i) => <p key={s.title} role="tabpanel" id={`sp${i}`} aria-labelledby={`st${i}`} className={cx(i === auto.active && 'is-active')}>{s.text}</p>)}</div>
            <span className="bar"><i key={auto.active} onAnimationEnd={auto.next} /></span>
            <button type="button" className="motion-toggle" onClick={() => auto.setPaused(!auto.paused)}>{auto.paused ? 'Retomar' : 'Pausar'} troca automática</button>
          </div>
        </div>
      </div>
    </Section>
  );
}
