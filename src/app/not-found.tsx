import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Página não encontrada | Alex Shyjada', robots: { index: false } };

export default function NotFound() {
  return (
    <main className="grad-1" style={{ minHeight: '100svh', display: 'grid', placeContent: 'center', justifyItems: 'start', gap: 16, padding: 24, color: '#fff' }}>
      <h1>Esta página não existe</h1>
      <p>O endereço pode ter mudado ou estar escrito de outro jeito.</p>
      <a className="btn btn--line" style={{ color: "inherit" }} href="/">Ir para o início</a>
    </main>
  );
}
