import type { Study } from './tipos';

const img = '/projetos/bahia-vessel/estudo';

export const bahiaVessel: Study = {
  id: 'bahia-vessel',
  name: 'Bahia Vessel Supply',
  tag: 'Site institucional',
  lead: 'O site da Bahia Vessel Supply apresenta um fornecedor de navios de Salvador a quem precisa abastecer uma embarcação durante a escala no porto. O estudo mostra o design do site no ar e as decisões por trás dele.',
  facts: [
    { label: 'Meu papel', value: 'Design do site, entregue ao desenvolvedor em uma versão já montada. O desenvolvimento definitivo foi feito a partir dela' },
  ],
  site: { label: 'bahiavessel.com.br', href: 'https://bahiavessel.com.br/' },
  cover: { src: `${img}/capa.webp`, w: 2400, h: 1350, alt: 'Notebook e celular sobre uma mesa clara, com a abertura do site nas duas telas, uma parede em tom de areia e objetos em vinho e azul-marinho.' },
  highlight: { src: `${img}/design-system.webp`, w: 1800, h: 1840, alt: 'Grade com a foto da abertura, o logo, a tipografia, as cores, os botões, os ícones, o cartão de serviço, o mapa, as etiquetas de portos e as faixas.' },
  sections: [
    {
      id: 'contexto',
      title: 'Contexto',
      blocks: [
        { t: 'ul', items: [
          '**Público:** comandantes, cozinheiros de bordo, agentes marítimos e setores de compras, brasileiros e estrangeiros.',
          '**Situação de uso:** o navio tem uma janela curta no porto, e o pedido precisa chegar a bordo dentro dela.',
          '**Ação principal:** pedir uma cotação pelo WhatsApp. O site não mostra preços, porque o valor dos produtos muda todos os dias.',
          '**Estrutura:** página inicial, 6 páginas de fornecimento, 13 páginas de portos e terminais, Quem somos e versão em inglês.',
        ] },
      ],
    },
    {
      id: 'problema',
      title: 'O problema',
      blocks: [
        { t: 'p', text: 'A Bahia Vessel dependia da indicação de agentes marítimos, dentro dos portos, para ser conhecida pelos clientes. No Google, quase ninguém a encontrava. O site anterior tinha pouco conteúdo e uma estrutura que não ajudava os buscadores. Também não dizia quais portos a empresa atendia nem quais serviços prestava em cada um. Quem pesquisava por um porto não chegava até ela.' },
        { t: 'p', text: 'O mercado também é antigo. Em Salvador, há ship chandlers com muitas décadas de atuação. Quem está entrando precisa mostrar logo o que faz de diferente, e o diferencial da Bahia Vessel é o hortifruti buscado direto do produtor rural.' },
        { t: 'p', text: 'Os sites do setor explicam pouco. Nos de quatro fornecedores brasileiros, consultados em dezembro de 2026, os serviços aparecem quase sempre em listas ou frases curtas. O hortifruti, uma das maiores preocupações de quem vive a bordo, é no máximo um item da lista.' },
      ],
    },
    {
      id: 'estrategia',
      title: 'A estratégia: ser encontrado no Google por duas frentes',
      blocks: [
        { t: 'p', text: 'Um cliente pode chegar à Bahia Vessel por três canais: o agente marítimo no porto, as redes sociais e o Google. O Google era o ponto fraco, e o site foi pensado para fortalecer esse canal, somando-se aos outros dois.' },
        { t: 'p', text: 'Quem é responsável por abastecer o navio pesquisa no Google de duas formas, e o site precisava aparecer nas duas:' },
        { t: 'ul', items: [
          '**Pelo tipo de empresa e pelo porto.** A pessoa procura “ship chandler Porto de Salvador”, porque já sabe o que esse tipo de empresa oferece. Cada um dos 13 portos e terminais tem a sua página, com títulos como “Fornecedor de Navios no Porto de Salvador”.',
          '**Pelo serviço.** A pessoa procura o que precisa comprar ou consertar. Cada um dos 6 serviços tem a sua página, com títulos como “Rancho para Navios em Salvador”.',
        ] },
        { t: 'p', text: 'Quem está mais interessado em um item específico, como o hortifruti, encontra uma seção dedicada a ele.' },
        { t: 'imagem', src: `${img}/paginas.webp`, w: 1800, h: 1928, alt: 'Página inicial, página de um porto e página de um serviço, lado a lado sobre fundo vinho.' },
        { t: 'p', text: 'As páginas de serviços e de portos usam as mesmas peças da página inicial. Quem chega por uma delas encontra o mesmo caminho até a cotação.' },
        { t: 'p', text: 'A compra é feita à distância e com pouco tempo. Por isso, qualquer que seja a entrada, o site responde a quatro perguntas:' },
        { t: 'ol', items: [
          '**Vocês atendem o porto onde vou atracar?**',
          '**Vocês têm o que eu preciso?**',
          '**Posso confiar em quem vai comprar por mim?**',
          '**Como faço o pedido?**',
        ] },
      ],
    },
    {
      id: 'decisoes',
      title: 'As decisões',
      blocks: [
        { t: 'ul', items: [
          '**Preparar o conteúdo para as buscas.** As páginas contam o que cada serviço inclui, como funciona e as dúvidas mais comuns. A versão entregue ao desenvolvedor já tinha essa estrutura, que ajuda tanto quem lê quanto os buscadores.',
          '**Abrir com o principal diferencial.** O hortifruti está entre os itens mais desejados pela tripulação, e a empresa busca os melhores produtos direto do produtor rural. Por isso ele aparece já na primeira tela e tem uma seção só dele.',
          '**Pedir uma cotação no lugar de mostrar preços.** O valor real muda todos os dias. Nos produtos de preço mais estável, a empresa prefere não divulgar quanto cobra, porque a concorrência também veria.',
          '**Seguir a ordem das perguntas.** Primeiro o porto, depois os produtos, em seguida os motivos, o processo e o contato.',
          '**Falar de forma simples, em português e em inglês.** Frases como “Onde você vai atracar?” falam com quem está a bordo.',
        ] },
      ],
    },
    {
      id: 'secoes',
      title: 'O site por dentro',
      blocks: [
        { t: 'p', text: 'Cada seção foi feita para que a pessoa que está no porto encontre o que precisa em um ship chandler.' },
        { t: 'h3', text: 'A primeira tela já mostra o hortifruti chegando ao navio' },
        { t: 'imagem', src: `${img}/site-primeira-tela.webp`, w: 1800, h: 1125, alt: 'Primeira tela do site, com a equipe, a van e caixas de frutas e legumes ao lado de um navio, o título Diga o que precisa. A gente cuida daqui. e o botão de cotação.' },
        { t: 'p', text: 'A foto reúne navio, van, equipe e caixas de alimentos frescos. Ela explica o serviço a quem não lê português e destaca um dos itens que a tripulação mais deseja. Um cruzeiro, por exemplo, cozinha para muita gente e precisa repor alimentos de alta qualidade quando atraca.' },
        { t: 'p', text: 'O botão vinho, de maior destaque, leva direto à cotação pelo WhatsApp.' },
        { t: 'h3', text: 'As faixas são ondas e também corda' },
        { t: 'faixas', src: `${img}/faixas-fundo.webp`, alt: 'Duas faixas onduladas, uma vinho e outra azul-marinho, que se cruzam no fim da primeira tela com os nomes dos serviços.' },
        { t: 'p', text: 'No fim da primeira tela, duas faixas em movimento mostram os serviços da empresa. A forma ondulada remete ao mar. Quando as faixas se cruzam, lembram também a corda que prende o navio no porto, o momento em que o trabalho da Bahia Vessel acontece.' },
        { t: 'h3', text: 'Quem está em rota descobre se o seu porto é atendido' },
        { t: 'imagem', src: `${img}/site-portos.webp`, w: 1800, h: 1166, alt: 'Lista de portos e terminais à esquerda e mapa da Baía de Todos-os-Santos à direita, com o título Onde você vai atracar?' },
        { t: 'p', text: 'Essa é a primeira dúvida, então a cobertura vem antes dos produtos. A lista serve a quem já sabe o nome do terminal, e o mapa serve a quem se orienta pela baía. Cada nome com uma seta leva à página daquele porto.' },
        { t: 'h3', text: 'O hortifruti tem uma seção só dele' },
        { t: 'imagem', src: `${img}/site-hortifruti.webp`, w: 1800, h: 1231, alt: 'Título A gente escolhe a dedo o que vai a bordo, com fotos de legumes entre as palavras e uma foto grande de verduras e legumes.' },
        { t: 'p', text: 'Outros fornecedores citam o hortifruti em uma linha. A Bahia Vessel vai ao interior do estado buscar os melhores produtores, com preço melhor e qualidade maior, e isso merecia espaço. Quando o prazo do navio é apertado, a compra é feita em Salvador.' },
        { t: 'p', text: 'A bordo, o que conta é quanto o alimento dura. Por isso o navio compra produtos ainda verdes, que amadurecem durante a viagem. A etiqueta “Mais vida a bordo” resume esse benefício em poucas palavras, e as fotos entram no meio da frase para mostrar o produto.' },
        { t: 'h3', text: 'Cada serviço abre a sua própria página' },
        { t: 'imagem', src: `${img}/site-servicos.webp`, w: 1800, h: 1924, alt: 'Seis cartões de serviço, cada um com foto, nome, resumo e o link Ver detalhes.' },
        { t: 'p', text: 'Os seis cartões têm a mesma estrutura, para comparar com rapidez. O rancho, pedido de rotina, vem primeiro. Quem precisa de mais informação abre a página do serviço, e quem já sabe o que quer pede a cotação.' },
        { t: 'h3', text: 'Os motivos respondem aos riscos da escala' },
        { t: 'imagem', src: `${img}/site-motivos.webp`, w: 1800, h: 1385, alt: 'Quatro cartões de motivos em volta de uma foto da equipe no porto.' },
        { t: 'p', text: 'Atraso, mudança de última hora, sobra de estoque e tripulação mal atendida são riscos reais para quem compra. Cada cartão responde a um deles. O azul destaca o conhecimento local, e a foto da equipe dá rosto à promessa.' },
        { t: 'h3', text: 'Nada é comprado sem aprovação' },
        { t: 'imagem', src: `${img}/site-processo.webp`, w: 1800, h: 980, alt: 'Quatro etapas ligadas por uma linha, sobre fundo vinho: a gente escuta, encontra, compra junto e acompanha.' },
        { t: 'p', text: 'Comprar à distância exige confiança. Quatro etapas mostram o que acontece depois do contato, e o fundo vinho marca a passagem da apresentação para o pedido.' },
        { t: 'h3', text: 'As dúvidas que poderiam travar o pedido' },
        { t: 'imagem', src: `${img}/site-duvidas.webp`, w: 1800, h: 1212, alt: 'Lista de nove perguntas frequentes, com a primeira aberta, e um cartão com o botão Falar no WhatsApp.' },
        { t: 'p', text: 'Antecedência, entrega a bordo, horário e quantidade mínima são respondidos perto do fim, antes do contato. As respostas ficam recolhidas para facilitar a leitura, e o WhatsApp está ao lado para quem não encontrou a sua.' },
        { t: 'h3', text: 'O preço vem na cotação' },
        { t: 'imagem', src: `${img}/site-contato.webp`, w: 1800, h: 1054, alt: 'Convite para enviar a cotação pelo WhatsApp à esquerda e formulário de contato com envio de arquivos à direita.' },
        { t: 'p', text: 'Como o valor muda todos os dias, o site conduz à conversa. O WhatsApp é o caminho principal, e o formulário atende quem prefere anexar a lista de itens. Só o nome e o e-mail não são marcados como opcionais.' },
      ],
    },
    {
      id: 'tamanhos',
      title: 'Do celular ao desktop',
      blocks: [
        { t: 'p', text: 'O conteúdo é o mesmo nos dois tamanhos, e a composição muda nas telas maiores.' },
        { t: 'ul', items: [
          '**Abertura:** no celular, texto e botões ficam centralizados e ocupam a largura da tela. No desktop, o texto fica à esquerda, e a equipe aparece à direita.',
          '**Mapa:** no celular, ele vem antes da lista de portos. No desktop, os dois ficam lado a lado.',
          '**Etapas:** a linha do tempo é vertical no celular e horizontal no desktop.',
          '**Menu:** no celular, abre em tela cheia, com cotação e e-mail logo abaixo dos links.',
        ] },
        { t: 'imagem', src: `${img}/celulares.webp`, w: 1800, h: 1594, alt: 'Três celulares com a abertura, o mapa de portos e a seção de hortifruti, sobre as faixas da marca.' },
      ],
    },
    {
      id: 'telas',
      title: 'Telas',
      blocks: [
        { t: 'imagem', src: `${img}/notebook.webp`, w: 1800, h: 1388, alt: 'Abertura do site em um notebook, com as faixas da marca passando por trás.' },
        { t: 'p', text: 'No celular, cada seção trata de um assunto por vez.' },
        { t: 'mural', bg: '#0C224D', alt: 'Telas do site no celular, em colunas que se movem: primeira tela, portos, hortifruti, serviços, processo e menu.', shots: [
          { src: `${img}/cel-primeira-tela.webp`, w: 600, h: 1240 },
          { src: `${img}/cel-portos.webp`, w: 600, h: 1240 },
          { src: `${img}/cel-hortifruti.webp`, w: 600, h: 1240 },
          { src: `${img}/cel-servicos.webp`, w: 600, h: 1240 },
          { src: `${img}/cel-processo.webp`, w: 600, h: 1240 },
          { src: `${img}/cel-menu.webp`, w: 600, h: 1240 },
        ] },
      ],
    },
  ],
};
