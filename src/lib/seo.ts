import type { Metadata } from 'next';
import { about, cases, person } from '@/data/site';

/** O que o Google e as redes sociais leem. As imagens saem de portfolio/compartilhar/gerar.cjs. */
export const SITE = 'https://alexshyjada.com';
const role = 'Designer de UI e UX';

export const home = {
  title: `${person.name} | ${role} em Salvador`,
  description: `Portfólio de ${person.name}, designer de UI e UX em Salvador, Bahia: projetos, estudos de caso, processo e contato.`,
};

/** Meta, LinkedIn e WhatsApp leem as imagens de openGraph; o X lê a de twitter. */
export function share(path: string, title: string, description: string, image: string, type: 'website' | 'article', square?: string): Metadata {
  return {
    alternates: { canonical: path },
    openGraph: {
      title, description, type, url: path, siteName: person.name, locale: 'pt_BR',
      images: [
        { url: `/compartilhar/${image}.jpg`, width: 1200, height: 630, alt: title, type: 'image/jpeg' },
        ...(square ? [{ url: `/compartilhar/${square}.jpg`, width: 800, height: 800, alt: title, type: 'image/jpeg' }] : []),
      ],
    },
    twitter: { card: 'summary_large_image', title, description, images: [{ url: `/compartilhar/${image}-x.jpg`, alt: title }] },
  };
}

const me = `${SITE}/#alex`;
const sameAs = [person.linkedin, person.behance, person.dribbble, person.instagram, person.github];

export const homeData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${SITE}/#site`, url: `${SITE}/`, name: person.name, inLanguage: 'pt-BR', publisher: { '@id': me } },
    {
      '@type': 'ProfilePage', '@id': `${SITE}/#pagina`, url: `${SITE}/`, name: home.title, inLanguage: 'pt-BR', isPartOf: { '@id': `${SITE}/#site` },
      mainEntity: {
        '@type': 'Person', '@id': me, name: person.name, url: `${SITE}/`, jobTitle: role, description: home.description,
        image: `${SITE}${about.photos[0].src}`, address: { '@type': 'PostalAddress', addressLocality: 'Salvador', addressRegion: 'BA', addressCountry: 'BR' }, sameAs,
      },
      hasPart: cases.filter((c) => c.study).map((c) => ({ '@type': 'CreativeWork', name: c.name, description: c.summary, url: `${SITE}/estudos/${c.id}/` })),
    },
  ],
};

export function study(id: string) {
  const c = cases.find((x) => x.id === id)!;
  const title = `${c.name}: estudo de caso | ${person.name}`;
  const url = `${SITE}/estudos/${id}/`;
  return {
    title,
    description: `${c.summary} Estudo de caso de ${person.name}: contexto, decisões de design e telas.`,
    short: c.summary,
    data: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE}/` },
            { '@type': 'ListItem', position: 2, name: c.name, item: url },
          ],
        },
        { '@type': 'CreativeWork', '@id': url, url, name: c.name, headline: `${c.name}: estudo de caso`, description: c.summary, image: `${SITE}/compartilhar/${id}.jpg`, inLanguage: 'pt-BR', author: { '@type': 'Person', '@id': me, name: person.name, url: `${SITE}/` } },
      ],
    },
  };
}
