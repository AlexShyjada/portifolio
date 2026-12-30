import type { Study } from './tipos';

const img = '/projetos/rafa-andrade';

export const rafaAndrade: Study = {
  id: 'rafa-andrade',
  name: 'Rafa Andrade',
  tag: 'Site de campanha',
  lead: 'O site apresenta a candidatura de Rafa Andrade a deputado estadual pelo partido Missão, na Bahia, e as suas propostas.',
  facts: [
    { label: 'Meu papel', value: 'Design, desenvolvimento e textos do site' },
    { label: 'Ano', value: '2026' },
  ],
  site: { label: 'rafandrade.com.br', href: 'https://rafandrade.com.br/' },
  cover: { src: `${img}/estudo/abertura.webp`, w: 2400, h: 1350, alt: 'Notebook e celular sobre uma mesa escura, com a abertura do site nas duas telas e uma parede amarela ao fundo.' },
  // Para levar às outras capturas, mova para um bloco `imagem` na seção "telas".
  highlight: { src: `${img}/estudo/prancha-6.webp`, w: 1800, h: 1840, alt: 'Grade com o retrato, o logo, a tipografia, as cores, os botões, os ícones, o card de tema, o formulário e a faixa de propostas.' },
  sections: [
    {
      id: 'contexto',
      title: 'Contexto',
      blocks: [
        { t: 'p', text: 'A função principal do site era fazer com que as pessoas conhecessem as propostas de Rafa, organizadas por tema.' },
        { t: 'p', text: 'O objetivo não era convencer alguém a votar nele. Quem chegava ao site normalmente já tinha essa intenção e buscava a certeza de que ele era uma boa escolha. Por isso, o papel do site era documentar as propostas com clareza e dar segurança a uma decisão quase tomada.' },
        { t: 'h3', text: 'O site dentro da estratégia' },
        { t: 'p', text: 'A estratégia de Rafa era buscar a conversão antes do site, com os vídeos que publicava na internet. O caminho esperado era este:' },
        { t: 'ol', items: ['A pessoa vê um vídeo.', 'Ela entra no perfil de Rafa ou assiste a outros vídeos.', 'Ela vai ao site para ver, com mais detalhes, tudo o que ele defende.'] },
        { t: 'p', text: 'Os vídeos despertam o interesse, e o site aprofunda.' },
        { t: 'h3', text: 'De onde vinha o público' },
        { t: 'ul', items: [
          '**Redes sociais:** pessoas que já conheciam o candidato e queriam entender as propostas.',
          '**Google:** pessoas que buscavam, por exemplo, por candidato a deputado estadual pelo partido Missão na Bahia.',
          '**Páginas do partido:** pessoas que chegavam por outras páginas, criadas para divulgar os candidatos.',
        ] },
        { t: 'h3', text: 'A ordem da página' },
        { t: 'p', text: 'A página segue o que essas pessoas queriam ver, nesta ordem:' },
        { t: 'ol', items: [
          '**Um hero impactante**, que apresenta o candidato.',
          '**As propostas**, o motivo da visita.',
          '**As formas de participar:** entrar nos grupos, receber material de campanha ou doar na vaquinha.',
        ] },
        { t: 'h3', text: 'A solução' },
        { t: 'p', text: 'Um site simples e direto ao ponto, em uma página única. Ele foi pensado para resolver boa parte das dúvidas sobre as propostas e, em seguida, levar a pessoa a participar da campanha.' },
      ],
    },
    {
      id: 'processo',
      title: 'Processo criativo',
      blocks: [
        { t: 'p', text: 'Parte do processo foi avaliar os sites de outros candidatos do partido Missão, para entender como eles se posicionam e adotar uma postura parecida.' },
        { t: 'p', text: 'Essa análise importava porque a candidatura faz parte de um universo que já tem ideias e publicações próprias:' },
        { t: 'ul', items: [
          '**Livro Amarelo:** a [base do programa de governo do partido](https://metropoles.com/sao-paulo/o-que-e-o-livro-amarelo-base-do-programa-de-governo-do-partido-missao).',
          '**Revista Valete:** publicação ligada ao Movimento Brasil Livre (MBL), o [movimento que criou o partido](https://apublica.org/2026/07/partido-missao-o-projeto-de-poder-de-renan-santos-e-do-mbl/).',
        ] },
        { t: 'p', text: 'O site precisava, portanto, ser reconhecido como parte desse conjunto e, ao mesmo tempo, apresentar o candidato e as suas propostas para a Bahia.' },
        { t: 'p', text: 'A análise levou a duas decisões:' },
        { t: 'ul', items: [
          '**O que foi adotado:** a fórmula que se repetia nesses sites, ou seja, a forma de diagramar o conteúdo, as cores e o tom de voz.',
          '**O que ficou de fora:** tudo o que era dispensável e mais atrapalhava do que ajudava a comunicação.',
        ] },
      ],
    },
    {
      id: 'secoes',
      title: 'O site por dentro',
      blocks: [
        { t: 'h3', text: 'A primeira tela apresenta o candidato' },
        { t: 'imagem', src: `${img}/estudo/site-primeira-tela.webp`, w: 1800, h: 998, alt: 'Primeira tela do site no desktop: título, dois botões e o retrato de Rafa sobre o mapa da Bahia em amarelo.' },
        { t: 'p', text: 'Quem chega quer ver, antes de tudo, quem é o candidato. Como Rafa é jovem, o tom é sério e com energia: fundo preto, foto séria e uma frase direta.' },
        { t: 'p', text: 'O mapa da Bahia fica atrás do retrato porque o estado é o foco de um deputado estadual. A borda irregular e a textura lembram um cartaz impresso.' },
        { t: 'p', text: 'A campanha tinha pouca verba, e isso definiu a ordem dos botões. O amarelo, de maior destaque, leva às propostas, que são o mais importante. O segundo, só com contorno, convida quem já se convenceu a apoiar e doar.' },
        { t: 'h3', text: 'As propostas já aparecem antes de rolar a página' },
        { t: 'imagem', src: `${img}/estudo/site-faixa.webp`, w: 1800, h: 402, alt: 'Fim da primeira tela, com a faixa de propostas e o botão de pausa à direita.' },
        { t: 'p', text: 'Nem todo mundo quer ler uma proposta em detalhes. Muitas pessoas só querem saber se o candidato dedicou tempo a elas.' },
        { t: 'p', text: 'Para quem não está com disposição de navegar, uma faixa em movimento no fim da primeira tela mostra nomes como IPVA Produtivo, Escola sem Medo e Raio-X das Estradas, cada um com o seu tema em amarelo. É uma prévia do que ele pretende tratar como deputado estadual. Quem se interessar abre a lista daquele tema com um clique.' },
        { t: 'p', text: 'O botão à direita pausa o movimento, como pedem as diretrizes da Apple e a WCAG. Quem configura o aparelho para reduzir animações vê a faixa parada.' },
        { t: 'h3', text: 'Cada tema tem o seu cartão' },
        { t: 'imagem', src: `${img}/estudo/site-propostas.webp`, w: 1800, h: 1019, alt: 'Cartões de Economia, Educação, Gestão Pública e Infraestrutura e Habitação, cada um com ícone, exemplos, quantidade e botão.' },
        { t: 'p', text: 'Todos os cartões seguem a mesma ordem: ícone, tema, exemplos, quantidade e botão. Assim, a pessoa compara os assuntos com rapidez e abre só o que interessa. No celular, os cartões passam para o lado, um de cada vez.' },
        { t: 'h3', text: 'Quem quer ajudar escolhe entre dois cadastros curtos' },
        { t: 'imagem', src: `${img}/estudo/site-participar.webp`, w: 1800, h: 1014, alt: 'Dois formulários lado a lado: participar dos grupos e receber o material de campanha.' },
        { t: 'p', text: 'Depois de conhecer as propostas, a pessoa pode entrar nos grupos ou receber material em casa. Cada formulário pede só o que vai usar: a cidade para os grupos, o e-mail e o CEP para o material. O botão fica cinza até os dados estarem completos.' },
        { t: 'h3', text: 'A doação é o único cartão branco da página' },
        { t: 'imagem', src: `${img}/estudo/site-doacao.webp`, w: 1800, h: 872, alt: 'Texto sobre a campanha à esquerda e, à direita, o cartão branco da vaquinha eleitoral.' },
        { t: 'p', text: 'Como o resto do site é escuro, o cartão branco chama o olhar para a doação. As formas de pagamento, o recibo e o limite da lei ficam junto do botão, onde a dúvida aparece.' },
      ],
    },
    {
      id: 'tamanhos',
      title: 'Do celular ao desktop',
      blocks: [
        { t: 'p', text: 'Na primeira tela, o título fica em duas linhas em todos os tamanhos, e a composição muda em dois pontos.' },
        { t: 'ul', items: [
          '**Celular e tablet em pé:** o retrato vem primeiro. A base do corpo some no fundo escuro, e o título entra sobre essa área, o que esconde o corte da foto.',
          '**A partir de 1.024 px:** texto e retrato ficam lado a lado, o que inclui o tablet deitado.',
          '**Celular deitado:** a composição também fica lado a lado, com altura menor.',
        ] },
        { t: 'imagem', src: `${img}/estudo/aberturas.webp`, w: 2000, h: 743, alt: 'Abertura do site no celular, no tablet e no desktop, com o retrato sobre o mapa da Bahia em amarelo.' },
      ],
    },
    {
      id: 'telas',
      title: 'Telas',
      blocks: [
        { t: 'imagem', src: `${img}/estudo/prancha-2.webp`, w: 1800, h: 1517, alt: 'Abertura do site em um notebook, sobre fundo preto com luz amarela.' },
        { t: 'p', text: 'No desktop, a página alterna o preto do fundo com o amarelo das ações, e as fotos dos grupos entram em cinza para não competir com os botões.' },
        { t: 'imagem', src: `${img}/estudo/prancha-3.webp`, w: 1800, h: 1929, alt: 'Página inteira no desktop, em duas partes sobrepostas.' },
        { t: 'p', text: 'No celular, cada seção cabe em cerca de uma tela, com um assunto e uma ação por vez.' },
        { t: 'imagem', src: `${img}/estudo/prancha-4.webp`, w: 1800, h: 1594, alt: 'Três celulares com a abertura, as propostas e a doação, sobre o mapa da Bahia.' },
        { t: 'mural', bg: '#FFBF27', alt: 'Telas do site no celular, em colunas que se movem: primeira tela, propostas, grupos, material de campanha e doação.', shots: [
          { src: `${img}/estudo/cel-primeira-tela.webp`, w: 600, h: 1172 },
          { src: `${img}/estudo/cel-propostas.webp`, w: 600, h: 1074 },
          { src: `${img}/estudo/cel-grupos.webp`, w: 600, h: 1029 },
          { src: `${img}/estudo/cel-doacao.webp`, w: 600, h: 1222 },
          { src: `${img}/estudo/cel-material.webp`, w: 600, h: 1029 },
        ] },
      ],
    },
    {
      id: 'resultado',
      title: 'Resultado da campanha',
      blocks: [
        { t: 'numeros', items: [
          { valor: '14.170 votos', texto: 'Para deputado estadual, segundo os [dados oficiais do TSE](https://minhacolinha.com/candidato/rafa-andrade-ba-14014).' },
          { valor: 'O mais votado do partido Missão na Bahia e no Nordeste', texto: 'Entre os [candidatos a deputado estadual](https://hubpolitico.com.br/eleicoes/2026/candidatos/deputado-estadual/missao).' },
          { valor: 'Quase dois votos para cada seguidor', texto: 'Rafa tinha cerca de 7.230 seguidores no Instagram na época da eleição.' },
          { valor: 'Menos de R$ 1 por voto', texto: 'A campanha declarou [R$ 11.112 em gastos](https://hubpolitico.com.br/perfil/rafaandrade/financeiro/campanha), o que dá R$ 0,78 por voto. Os [deputados estaduais eleitos na Bahia](https://hubpolitico.com.br/inteligencia/relatorios/eleicao-2026/custo-do-voto/ba/deputado-estadual) gastaram, em média, R$ 7,19 por voto, cerca de nove vezes esse valor.' },
        ] },
        { t: 'h3', text: 'Por que funcionou' },
        { t: 'p', text: 'A campanha foi orientada para a descoberta, em dois passos:' },
        { t: 'ol', items: [
          '**Descobrir o candidato.** Por um vídeo, pelas redes sociais ou pelo Google, a pessoa fica sabendo que existe um candidato a deputado estadual do partido Missão na Bahia.',
          '**Descobrir as propostas.** Ela entra no site e encontra, organizado por tema, o que ele defende.',
        ] },
        { t: 'p', text: 'A descoberta no Google foi um dos fatores que levaram a essa votação expressiva. O site ficou bem posicionado nas buscas, ao contrário do que aconteceu com outros candidatos. Quem procurava um candidato do partido na Bahia poderia simplesmente votar em outro deputado estadual, mas encontrou Rafa e as suas propostas.' },
        { t: 'p', text: 'Por isso a votação foi além dos seguidores: muitas pessoas não acompanhavam o candidato, mas o descobriram, conheceram as propostas e decidiram o voto. O resultado é de toda a campanha, e o site foi uma parte dela.' },
      ],
    },
  ],
};
