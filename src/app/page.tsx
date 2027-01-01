import { Appear } from '@/components/Appear';
import { About } from '@/components/About';
import { Clients } from '@/components/Clients';
import { Final } from '@/components/Final';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { ArrivalCover } from '@/components/ArrivalCover';
import { JsonLd } from '@/components/JsonLd';
import { Minis } from '@/components/Minis';
import { Process } from '@/components/Process';
import { Projects } from '@/components/Projects';
import { studies } from '@/data/estudos';
import { about, cases } from '@/data/site';
import { homeData } from '@/lib/seo';

/** A abertura de cada estudo, usada na passagem do carrossel para a página dele. */
const heroes = Object.fromEntries(studies.map(({ id, name, lead, facts, site, cover }) => [id, { name, lead, facts, site, cover }]));

export default function Page() {
  return (
    <>
      <JsonLd data={homeData} />
      <Appear />
      <ArrivalCover />
      <Minis srcs={[...cases.flatMap((c) => [c.desk, c.image, c.cover?.src]), ...about.photos.map((p) => p.src)]} />
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero /><Clients /><Projects heroes={heroes} /><Process /><About /><Final />
      </main>
      <Footer />
    </>
  );
}
