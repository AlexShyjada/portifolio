import { About } from '@/components/About';
import { Clients } from '@/components/Clients';
import { Faq } from '@/components/Faq';
import { Final } from '@/components/Final';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Manifesto } from '@/components/Manifesto';
import { Problems } from '@/components/Problems';
import { Process } from '@/components/Process';
import { Projects } from '@/components/Projects';
import { Reveals } from '@/components/Reveals';
import { Solutions } from '@/components/Solutions';
import { Testimonials } from '@/components/Testimonials';

export default function Page() {
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero /><Clients /><Manifesto /><Problems /><Projects /><Testimonials />
        <Solutions /><About /><Process /><Faq /><Final />
      </main>
      <Footer />
      <Reveals />
    </>
  );
}
