import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { person } from '@/data/site';
import '@fontsource-variable/manrope/index.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';
import './styles/scenes.css';
import './styles/screens.css';
import './styles/viewer.css';

const pixel = localFont({ src: '../assets/fonts/GeistPixel-Square.woff2', variable: '--font-pixel', weight: '500', display: 'swap' });

const title = `${person.name} | Designer de UI e UX`;
const description = 'Portfólio de design de UI e UX para universidades, cassinos on-line e produtos digitais complexos.';
export const metadata: Metadata = { title, description, openGraph: { title, description, type: 'website', locale: 'pt_BR' } };
export const viewport: Viewport = { themeColor: '#09090b' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR" className={pixel.variable} data-scroll-behavior="smooth"><body>{children}</body></html>;
}
