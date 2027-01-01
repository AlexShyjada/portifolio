import type { Metadata } from 'next';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { JsonLd } from '@/components/JsonLd';
import { Study } from '@/components/Study';
import { studies } from '@/data/estudos';
import { cases } from '@/data/site';
import { share, study } from '@/lib/seo';

type Props = { params: Promise<{ id: string }> };
const find = async ({ params }: Props) => { const { id } = await params; return studies.find((s) => s.id === id)!; };

export const dynamicParams = false;
export const generateStaticParams = () => studies.map(({ id }) => ({ id }));

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { id } = await props.params;
  const { title, description, short } = study(id);
  return { title, description, ...share(`/estudos/${id}/`, title, short, id, 'article') };
}

export default async function Page(props: Props) {
  const s = await find(props);
  return (
    <>
      <JsonLd data={study(s.id).data} />
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Header base="/" />
      <main id="conteudo" tabIndex={-1}><Study study={s} navigable={!!cases.find((c) => c.id === s.id)?.site} /></main>
      <Footer base="/" />
    </>
  );
}
