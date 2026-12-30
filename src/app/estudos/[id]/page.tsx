import type { Metadata } from 'next';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Study } from '@/components/Study';
import { studies } from '@/data/estudos';
import { cases, person } from '@/data/site';

type Props = { params: Promise<{ id: string }> };
const find = async ({ params }: Props) => { const { id } = await params; return studies.find((s) => s.id === id)!; };

export const dynamicParams = false;
export const generateStaticParams = () => studies.map(({ id }) => ({ id }));

export async function generateMetadata(props: Props): Promise<Metadata> {
  const s = await find(props);
  const title = `${s.name}: estudo de caso | ${person.name}`;
  return { title, description: s.lead, alternates: { canonical: `/estudos/${s.id}/` }, openGraph: { title, description: s.lead, type: 'article', locale: 'pt_BR', images: [{ url: '/compartilhar.jpg', width: 1200, height: 630 }] } };
}

export default async function Page(props: Props) {
  const s = await find(props);
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Header base="/" />
      <main id="conteudo" tabIndex={-1}><Study study={s} navigable={!!cases.find((c) => c.id === s.id)?.site} /></main>
      <Footer base="/" />
    </>
  );
}
