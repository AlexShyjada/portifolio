import type { Study } from './tipos';

const img = '/projetos/semcomp/estudo';

// As ilustrações são de Danverdura (crédito autorizado por Alex, 2026-12-30).
export const semcomp: Study = {
  id: 'semcomp',
  name: 'Semcomp SSA 2021',
  tag: 'Site de evento',
  lead: 'Em 2021, a semana de computação da UFBA foi on-line, ganhou um novo nome e abriu as portas para Salvador inteira. O site apresenta essa mudança com um visual retrofuturista e ajuda cada pessoa a montar a própria semana.',
  facts: [{ label: 'Meu papel', value: 'Design do site e parte do código' }, { label: 'Ilustração', value: 'Danverdura' }, { label: 'Ano', value: '2021' }, { label: 'Telas', value: 'São de um redesign feito em 2026, com o mesmo conceito e a programação daquele ano' }],
  cover: { src: `${img}/capa.webp`, video: { src: `${img}/motion/capa.mp4`, small: `${img}/motion/capa-web.mp4` }, w: 2400, h: 1350, alt: 'Monitor retrô de cor creme com o site da Semcomp SSA na tela, diante de anéis roxo, rosa e laranja, e um celular com a programação.' },
  highlight: { src: `${img}/pecas.webp`, motion: `${img}/motion/pecas.html`, w: 1800, h: 1800, alt: 'Mosaico com a personagem, o logotipo, círculos coloridos, uma palestrante e as etiquetas das áreas.' },
  sections: [
    {
      id: 'contexto',
      title: 'Contexto',
      blocks: [
        { t: 'h3', text: 'Um evento on-line que ainda parecia só da UFBA' },
        { t: 'p', text: 'A Semcomp é a semana de computação da UFBA, organizada pela InfoJr, a empresa júnior do curso. Com a pandemia, o evento passou a ser on-line e qualquer pessoa poderia assistir de casa. O nome, porém, ainda era Semcomp UFBA e falava apenas com a universidade.' },
        { t: 'p', text: 'Em 2021, ela virou Semcomp SSA, a Semana de Computação de Salvador. O site precisava deixar claro, logo no primeiro contato, que o convite era para toda a comunidade de tecnologia.' },
        { t: 'h3', text: 'O futuro imaginado por outras épocas' },
        { t: 'p', text: 'O novo nome chegou com o retrofuturismo como tema. Formas circulares, faixas listradas e uma personagem com ar de viajante espacial dão o tom retrô e futurista. As muitas cores remetem à diversidade, que o evento queria trazer junto com os assuntos importantes para quem desenvolve sistemas.' },
        { t: 'p', text: 'O movimento também vem daí. O retrofuturismo se encontra com o Futurismo, movimento artístico italiano do começo do século XX que representava a velocidade. No site, os círculos pulsam, a grade do chão avança e as faixas atravessam a tela.' },
        { t: 'p', text: 'Na época, sem ferramentas de IA, a equipe escreveu o código do site à mão.' },
      ],
    },
    {
      id: 'por-dentro',
      title: 'O site por dentro',
      blocks: [
        { t: 'h3', text: 'O convite: o que é, quando e onde' },
        { t: 'imagem', src: `${img}/1-abertura.webp`, w: 1800, h: 1200, alt: 'Primeira tela do site, com a data, o logotipo, os botões e a personagem sobre o alvo colorido.' },
        { t: 'p', text: 'A personagem e o alvo colorido chamam a atenção. Ao lado, o texto responde ao que a pessoa precisa saber para decidir: a data, o horário, onde assistir e como se inscrever. O fundo escuro deixa as cores para o que importa.' },
        { t: 'h3', text: 'Sete dias de programação sem se perder' },
        { t: 'imagem', src: `${img}/2-programacao.webp`, w: 1800, h: 1200, alt: 'Programação de quinta-feira, filtrada por Segurança, com duas palestras salvas.' },
        { t: 'p', text: 'Cada dia é uma aba, como as divisórias de um fichário, e mostra só as próprias atividades. Quem procura um assunto filtra pela área e vê em quais dias ele aparece. As palestras salvas ficam reunidas em Minha programação, para a pessoa montar a própria semana.' },
        { t: 'h3', text: 'Quem vai falar e em qual palestra' },
        { t: 'imagem', src: `${img}/3-palestrantes.webp`, w: 1800, h: 1200, alt: 'Seis palestrantes em tons de roxo e a apresentação de Joice Dantas.' },
        { t: 'p', text: 'As fotos recebem o mesmo tom de roxo e, mesmo diferentes entre si, formam um conjunto. Ao escolher uma pessoa, aparecem uma apresentação curta e o link direto para a palestra dela na programação.' },
        { t: 'h3', text: 'O tema do ano, explicado em poucas linhas' },
        { t: 'imagem', src: `${img}/4-tema.webp`, w: 1800, h: 1200, alt: 'Texto sobre o retrofuturismo ao lado do esboço da personagem.' },
        { t: 'p', text: 'Retrofuturismo não é uma palavra que todo mundo conhece. Esta parte explica a ideia, conta o que o evento quer alcançar e mostra o esboço da personagem, que aproxima a pessoa do processo de criação.' },
        { t: 'h3', text: 'Uma inscrição rápida, que ajuda a corrigir' },
        { t: 'imagem', src: `${img}/5-inscricao.webp`, w: 1800, h: 1200, alt: 'Formulário de inscrição com um aviso no campo de e-mail e o resumo do evento ao lado.' },
        { t: 'p', text: 'São três campos obrigatórios. Se algo estiver errado, o aviso aparece logo abaixo do campo e diz como resolver. O resumo do evento continua ao lado, para confirmar a data e onde assistir.' },
      ],
    },
    {
      id: 'celular',
      title: 'Do celular ao desktop',
      blocks: [
        { t: 'imagem', src: `${img}/celulares.webp`, motion: `${img}/motion/celulares.html`, w: 1800, h: 1500, alt: 'Cinco celulares com telas do site, dispostos em arco sobre círculos coloridos.' },
        { t: 'p', text: 'No celular, os dias e as áreas deslizam para o lado e o conteúdo segue em uma coluna. Os botões têm área confortável para o toque, e a inscrição fica à mão desde a primeira tela.' },
      ],
    },
    {
      id: 'telas',
      title: 'Telas',
      blocks: [
        { t: 'p', text: 'O letreiro com a data, as faixas e os círculos do tema acompanham a pessoa do convite à inscrição.' },
        { t: 'imagem', src: `${img}/telas.webp`, motion: `${img}/motion/letreiro.html`, w: 1800, h: 1800, alt: 'Telas do site em diagonal, entre faixas listradas com a data do evento.' },
        { t: 'imagem', src: `${img}/corredor.webp`, motion: `${img}/motion/corredor.html`, w: 1800, h: 1350, alt: 'A personagem em um corredor formado por telas do site, sobre uma grade de neon.' },
      ],
    },
  ],
};
