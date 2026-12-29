'use client';

import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { aiLinks, aiPrompt, person } from '@/data/site';
import { Brand } from './ui';

export function AskCard() {
  const [note, setNote] = useState('');
  return (
    <div className="ask">
      <h2>Ainda na dúvida se vale a pena falar comigo? <span className="soft">Pergunte para as IAs.</span></h2>
      <div>
        <p>Pergunte sobre {person.name}:</p>
        <ul>
          {aiLinks.map((l) => (
            <li key={l.label}><a href={l.href} target="_blank" rel="noreferrer" aria-label={`${l.label} (abre em nova aba)`}
              onClick={() => { if (l.copy) navigator.clipboard?.writeText(aiPrompt).then(() => setNote('Pergunta copiada. É só colar no Gemini.'), () => {}); }}>
              <Brand name={l.icon} size={24} color /><ArrowUpRight size={14} aria-hidden="true" /></a></li>
          ))}
        </ul>
        <p className="ask__note" role="status">{note}</p>
      </div>
    </div>
  );
}
