import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { person } from '@/data/site';
import '@fontsource-variable/manrope/index.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';
import './styles/process.css';
import './styles/areia.css';
import './styles/viewer.css';
import './styles/study.css';

const pixel = localFont({ src: '../assets/fonts/GeistPixel-Square.woff2', variable: '--font-pixel', weight: '500', display: 'swap' });

const title = `${person.name} | Designer de UI e UX`;
const description = 'Portfólio de Alex Shyjada, Product Designer: design systems, pesquisa com usuários e interfaces para web e celular.';
export const metadata: Metadata = { metadataBase: new URL('https://alexshyjada.pages.dev'), title, description, twitter: { card: 'summary_large_image' }, openGraph: { title, description, type: 'website', locale: 'pt_BR', images: [{ url: '/compartilhar.jpg', width: 1200, height: 630 }] } };
export const viewport: Viewport = { themeColor: '#09090b' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR" className={pixel.variable} data-scroll-behavior="smooth" data-areia="a" suppressHydrationWarning><body>{children}</body></html>;
}
