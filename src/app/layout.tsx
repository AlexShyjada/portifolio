import type { Metadata, Viewport } from 'next';
import { person } from '@/data/site';
import '@fontsource-variable/manrope/index.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';
import './styles/process.css';
import './styles/viewer.css';
import './styles/study.css';

const title = `${person.name} | Designer de UI e UX`;
const description = 'Portfólio de Alex Shyjada, Product Designer: design systems, pesquisa com usuários e interfaces para web e celular.';
export const metadata: Metadata = { metadataBase: new URL('https://alexshyjada.com'), title, description, twitter: { card: 'summary_large_image' }, openGraph: { title, description, type: 'website', locale: 'pt_BR', images: [{ url: '/compartilhar.jpg', width: 1200, height: 630 }] } };
export const viewport: Viewport = { themeColor: '#09090b' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR" data-scroll-behavior="smooth" suppressHydrationWarning><body>{children}</body></html>;
}
