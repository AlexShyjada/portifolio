import type { Metadata } from 'next';
import { CookiesButton } from '@/components/Cookies';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Section } from '@/components/ui';
import { person } from '@/data/site';
import { share } from '@/lib/seo';

const title = `Política de cookies | ${person.name}`;
const description = `Quais cookies o site de ${person.name} usa, para quê, por quanto tempo e como mudar a sua escolha.`;
export const metadata: Metadata = { title, description, ...share('/cookies/', title, description, 'inicio', 'website') };

/** Nomes e prazos: docs.contentsquare.com/en/web/cookies. */
const list = [
  ['_cs_id', '13 meses', 'Reconhece o mesmo navegador em outra visita.'],
  ['_cs_s', '30 minutos', 'Junta as páginas vistas na mesma visita.'],
  ['_cs_c', '13 meses', 'Guarda a permissão para gravar a visita.'],
];

export default function Page() {
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <Header base="/" />
      <main id="conteudo" tabIndex={-1}>
        <Section tone="dark" className="policy" labelledby="titulo">
          <h1 id="titulo">Política de cookies</h1>
          <div className="policy__text">
            <div>
              <p>Cookies são pequenos arquivos que um site guarda no seu navegador. Aqui, eles só servem para eu entender como as pessoas usam o portfólio e melhorar as páginas.</p>
              <p>Nenhum deles é criado antes de você aceitar. Se você recusar, o site funciona do mesmo jeito.</p>
            </div>
            <div>
              <h2>O que é registrado</h2>
              <p>Uso o Hotjar, da Contentsquare. Com a sua permissão, ele registra as páginas visitadas, os cliques, a rolagem, o tipo de aparelho e o navegador, e permite rever a visita como uma gravação de tela da página. Não uso esses dados para publicidade.</p>
            </div>
            <div>
              <h2>Cookies do Hotjar</h2>
              <ul>{list.map(([name, time, why]) => <li key={name}><b>{name}, {time}</b>{why}</li>)}</ul>
              <p>O Hotjar também pode criar cookies técnicos de curta duração. A lista completa está na <a href="https://docs.contentsquare.com/en/web/cookies/" target="_blank" rel="noreferrer">documentação da Contentsquare</a>, em inglês.</p>
            </div>
            <div>
              <h2>O que fica só no seu navegador</h2>
              <p>O site guarda a sua resposta ao aviso e alguns dados das animações entre as páginas. Essas informações não são enviadas a ninguém.</p>
            </div>
            <div>
              <h2>Sua escolha e seus direitos</h2>
              <p>Você pode mudar de ideia quando quiser. Ao recusar depois de ter aceitado, o site apaga os cookies do Hotjar.</p>
              <CookiesButton />
              <p>Para saber quais dados seus foram tratados ou pedir a exclusão, como prevê a Lei Geral de Proteção de Dados, escreva para <a href={`mailto:${person.email}`}>{person.email}</a>. Este site é de {person.name}{person.cnpj && `, CNPJ ${person.cnpj}`}, que responde por esses dados.</p>
            </div>
            <p>Atualizada em 1 de janeiro de 2027.</p>
          </div>
        </Section>
      </main>
      <Footer base="/" />
    </>
  );
}
