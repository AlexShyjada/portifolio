'use client';

import { Image as Photo, MapPin, MessageCircle, Mic, PhoneOff, Video } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { firstTalk } from '@/data/site';
import { prefersCalm } from '@/lib/hooks';
import { sized } from '@/lib/imagem';
import { cx } from './ui';

/** Estrutura da página em cinza, com os textos de verdade. Com `hero`, só a abertura, nas medidas da página pronta. */
const Wire = ({ hero }: { hero?: boolean }) => (
  <div className={cx('wire', hero && 'wire--hero')} aria-hidden="true">
    <p className="wire__nav"><b>Logo</b><i /><i /><i /><span>Fale com a gente</span></p>
    <div className="wire__row" style={{ '--i': 0 } as React.CSSProperties}>
      <div>
        <p className="wire__tag"><b>1</b>O que a empresa faz</p>
        <p className="wire__h">Diga o que precisa. A gente cuida daqui.</p>
        <p className="wire__lines"><i /><i /></p>
        <p className="wire__btns"><b>Nos envie sua cotação</b><span>Ver o que fornecemos</span></p>
      </div>
      <p className="wire__img"><Photo size={28} />{!hero && 'Foto da equipe'}</p>
    </div>
    {!hero && (
      <>
        <div className="wire__row" style={{ '--i': 1 } as React.CSSProperties}>
          <div>
            <p className="wire__tag"><b>2</b>Se o porto é atendido</p>
            <p className="wire__h">Onde você vai atracar?</p>
            <p className="wire__chips"><span>Porto de Salvador</span><span>Tecon Salvador</span><span>Base Naval de Aratu</span><span>CS Porto Aratu</span></p>
          </div>
          <p className="wire__img"><MapPin size={28} />Mapa dos portos</p>
        </div>
        <div className="wire__row" style={{ '--i': 2 } as React.CSSProperties}>
          <div>
            <p className="wire__tag"><b>3</b>O que ela entrega</p>
            <p className="wire__h">A gente escolhe a dedo o que vai a bordo</p>
          </div>
          <p className="wire__img"><Photo size={28} />Hortifruti</p>
        </div>
      </>
    )}
  </div>
);

/** Uma chamada de vídeo: Alex pergunta, o cliente responde, e a conversa segue enquanto o cartão está na tela. */
function Call({ on }: { on: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on || prefersCalm()) return;
    const t = setInterval(() => setN((x) => (x + 1) % firstTalk.length), 6500);
    return () => clearInterval(t);
  }, [on]);
  // Todas as falas já estão na tela: a que sai se apaga enquanto a próxima entra, sem corte.
  const lines = (key: 'ask' | 'answer') => firstTalk.map((t, i) => <p key={t[key]} className={cx(on && i === n && 'is-now')}>{t[key]}</p>);
  return (
    <div className="call" role="img" aria-label={`Chamada de vídeo entre Alex e um cliente. Alex pergunta: ${firstTalk[0].ask} O cliente responde: ${firstTalk[0].answer}`}>
      <div className="call__tiles" aria-hidden="true">
        <div className="call__tile"><img src="/fotos/chamada-alex.webp" alt="" width={560} height={700} loading="lazy" decoding="async" /><span>Alex</span>{lines('ask')}</div>
        <div className="call__tile call__tile--you"><img src="/fotos/chamada-cliente-borrada.webp" alt="" width={640} height={800} loading="lazy" decoding="async" /><span>Cliente</span>{lines('answer')}</div>
      </div>
      <p className="call__bar" aria-hidden="true"><i><Mic size={18} /></i><i><Video size={18} /></i><i><MessageCircle size={18} /></i><i className="off"><PhoneOff size={18} /></i></p>
    </div>
  );
}

const Page = ({ alt = '' }) => <img className="art__page" {...sized('/projetos/bahia-vessel/estudo/pagina.webp', 1200, '(min-width: 1000px) 600px, 84vw')} alt={alt} width={1200} height={2980} loading="lazy" decoding="async" />;

/** Da conversa ao site no ar: chamada, estrutura, design e página pronta. */
export function ProcessArt({ step, on }: { step: number; on: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [there, setThere] = useState(false);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => {
      setNear(e.isIntersecting);
      if (e.intersectionRatio > 0.5 || e.intersectionRect.height > innerHeight * 0.7) setThere(true);
    }, { threshold: [0, 0.25, 0.5, 0.75, 0.95, 1] });
    o.observe(ref.current!);
    return () => o.disconnect();
  }, []);
  useEffect(() => {
    // A cena começa quando é a vez dela, já no lugar e com as imagens prontas. Ao sair, só volta ao começo depois de sumir.
    let gone = false;
    if (!on) { const t = setTimeout(() => setSeen(false), 600); return () => clearTimeout(t); }
    if (!there) return;
    const images = [...ref.current!.querySelectorAll('img')].map((i) => { i.loading = 'eager'; return i.decode().catch(() => {}); });
    Promise.race([Promise.all(images), new Promise((r) => { setTimeout(r, 1500); })]).then(() => { if (!gone) setSeen(true); });
    return () => { gone = true; };
  }, [on, there]);
  return (
    <div className={cx('art', `art--${step}`, on && 'is-on', seen && 'is-seen')} ref={ref}>
      {step === 1 ? <Call on={seen && near && on} /> : <span className="tag">Bahia Vessel</span>}
      {step > 1 && <div className="art__sheet">
        {step === 2 && <div role="img" aria-label="Estrutura da página em cinza, na ordem: o que a empresa faz, se o porto é atendido e o que ela entrega." className="art__view"><Wire /></div>}
        {step === 3 && (
          <div className="art__view">
            <Wire hero />
            <div className="art__paint"><div><Page alt="A mesma página com metade do design aplicado: foto, cores e textos entram sobre os blocos da estrutura." /></div></div>
            <p className="art__pin"><MessageCircle size={18} aria-hidden="true" />Você comenta aqui</p>
          </div>
        )}
        {step === 4 && (
          <>
            <p className="art__bar"><i /><i /><i /><span>bahiavessel.com.br</span></p>
            <div className="art__view"><Page alt="Site da Bahia Vessel pronto, com a abertura e os portos atendidos." /></div>
          </>
        )}
      </div>}
      {step === 4 && <img className="art__phone" src="/projetos/bahia-vessel/tela-1-abertura.webp" alt="O mesmo site no celular." width={780} height={1280} loading="lazy" decoding="async" />}
    </div>
  );
}
