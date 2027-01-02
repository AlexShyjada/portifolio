import type { Metadata, Viewport } from 'next';
import { home, share, SITE } from '@/lib/seo';
import { Cookies } from '@/components/Cookies';
import '@fontsource-variable/loligora/index.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';
import './styles/process.css';
import './styles/viewer.css';
import './styles/study.css';
import './styles/titulos.css';
import './styles/espacos.css';
import './styles/menu.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  ...home,
  ...share('/', home.title, home.description, 'inicio', 'website', 'inicio-quadrada'),
  manifest: '/site.webmanifest',
  verification: { google: 'KDEJgwIVBDeilQKyKH7qlOmjBxOjXdXKkUZID4OSCic' },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icone.svg', type: 'image/svg+xml' },
      { url: '/icone-96.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
};
export const viewport: Viewport = { themeColor: '#09090b' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR" data-scroll-behavior="smooth" suppressHydrationWarning><body>{children}<Cookies /></body></html>;
}
