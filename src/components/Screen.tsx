import type { CSSProperties } from 'react';
import type { ScreenKind } from '@/data/site';
import { cx } from './ui';

const v = (name: string, value: string | number) => ({ [name]: value }) as CSSProperties;

/** Telas de exemplo desenhadas em HTML e CSS. São decorativas e escalam com o contêiner. */
export function Screen({ kind }: { kind: ScreenKind }) {
  const Body = screens[kind];
  return <div className={`screen screen--${kind}`} aria-hidden="true"><Body /></div>;
}

const Rows = ({ rows }: { rows: [string, string][] }) => <div className="s-rows">{rows.map(([a, b]) => <p key={a}><b>{a}</b><span>{b}</span></p>)}</div>;

const screens: Record<ScreenKind, () => React.ReactNode> = {
  campus: () => (
    <>
      <div className="s-bar"><b>campus</b><span>Hoje</span><span>Disciplinas</span><span>Notas</span><u /></div>
      <div className="s-hero"><small>Terça, 2ª semana</small><strong>Uma entrega vence hoje às 23h59.</strong><em>Abrir entrega</em></div>
      <div className="s-grid3">{['Cálculo II', 'Ergonomia', 'História da arte'].map((n, i) => <div className="s-card" key={n}><small>Sala {i + 1}</small><b>{n}</b><span className="s-meter" style={v('--v', `${[72, 45, 88][i]}%`)} /></div>)}</div>
      <Rows rows={[['Aula gravada', '18 min'], ['Lista de exercícios', '6 questões'], ['Fórum da turma', '4 respostas']]} />
    </>
  ),
  lobby: () => (
    <>
      <div className="s-bar"><b>MESA</b><span>Cartas</span><span>Roleta</span><span>Ao vivo</span><em>Meus limites</em></div>
      <div className="s-hero"><strong>Escolha a mesa.<br />A regra vem antes da aposta.</strong><div className="s-cards">{[['K', '♠'], ['7', '♦'], ['A', '♣']].map(([n, s]) => <i key={n}><b>{n}</b>{s}</i>)}</div></div>
      <div className="s-grid3">{['Vinte e um', 'Roleta', 'Bacará', 'Pôquer', 'Dados', 'Bingo'].map((n, i) => <div className="s-tile" key={n} style={v('--h', [20, 145, 265, 355, 85, 210][i])}><b>{n}</b><small>Ver regras</small></div>)}</div>
      <p className="s-foot">18+ · Jogue com limite</p>
    </>
  ),
  matricula: () => (
    <>
      <div className="s-bar"><b>Matrícula</b><span>Etapa 2 de 4</span></div>
      <div className="s-steps"><i className="on" /><i className="on" /><i /><i /></div>
      <strong className="s-title">Qual turno funciona para você?</strong>
      <div className="s-options">{[['Manhã', '7h30 às 11h'], ['Tarde', '13h30 às 17h'], ['Noite', '19h às 22h30']].map(([n, h], i) => <p key={n} className={cx(i === 2 && 'on')}><i /><b>{n}</b><span>{h}</span></p>)}</div>
      <div className="s-actions"><span>Voltar</span><em>Continuar</em></div>
      <p className="s-note">Suas respostas ficam salvas.</p>
    </>
  ),
  limites: () => (
    <>
      <div className="s-bar"><b>Carteira</b><span>Extrato</span><span>Limites</span></div>
      <div className="s-balance"><small>Saldo disponível</small><strong>R$ 000,00</strong><p><em>Depositar</em><span>Sacar</span></p></div>
      <div className="s-limit"><p><b>Limite de hoje</b><span>Editar</span></p><span className="s-meter" style={v('--v', '38%')} /><small>Você decide o valor. Aumentos esperam 24 horas.</small></div>
      <Rows rows={[['Pausar minha conta', '›'], ['Histórico de jogo', '›'], ['Falar com alguém', '›']]} />
    </>
  ),
  sistema: () => (
    <>
      <div className="s-bar"><b>Base</b><span>Tokens</span><span>Componentes</span></div>
      <strong className="s-aa">Aa</strong>
      <div className="s-swatches">{[12, 28, 46, 64, 80, 93].map((l) => <i key={l} style={v('--l', `${l}%`)} />)}</div>
      <div className="s-kit"><em>Primário</em><span>Secundário</span><u className="on" /><u /></div>
      <div className="s-field"><small>Rótulo</small><p>Campo com foco</p></div>
      <div className="s-kit">{[4, 8, 16, 24, 40].map((n) => <b key={n}>{n}</b>)}</div>
    </>
  ),
  boletim: () => (
    <>
      <div className="s-bar"><b>Notas</b><span>2º semestre</span></div>
      <strong className="s-title">Você precisa de 5,5 na próxima prova.</strong>
      <div className="s-chart">{[['CAL', 62], ['ERG', 78], ['HIS', 55], ['TIP', 90], ['EST', 70]].map(([n, h], i) => <i key={n} style={v('--v', `${h}%`)} className={cx(i === 3 && 'on')}><small>{n}</small></i>)}</div>
      <Rows rows={[['Tipografia', '9,0'], ['Estatística', '7,0'], ['Ergonomia', '7,8']]} />
    </>
  ),
};
