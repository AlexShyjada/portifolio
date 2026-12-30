import type { Study } from './tipos';

const img = '/projetos/alfa/estudo';

// Diretoria da Alfa: só os cargos, sem nomes. Alex fez só o design (2026-12-30).
export const alfa: Study = {
  id: 'alfa',
  name: 'Alfa Consultoria Jurídica',
  tag: 'Site institucional',
  lead: 'A Alfa é a empresa júnior da Faculdade Baiana de Direito. O site apresenta os serviços com palavras do dia a dia, mostra quem está por trás deles e leva a pessoa até o pedido de orçamento.',
  facts: [{ label: 'Meu papel', value: 'Design do site' }, { label: 'Desenvolvimento', value: 'InfoJr UFBA' }, { label: 'Período', value: 'Oito meses, a partir de dezembro de 2020' }, { label: 'Telas', value: 'São de um redesign feito em 2026. O resultado contado aqui é o do site original' }],
  cover: { src: `${img}/capa.webp`, w: 2400, h: 1350, alt: 'Site da Alfa em um tablet e em um celular, sobre uma mesa vermelha com contratos, caneta e carimbo.' },
  highlight: { src: `${img}/pecas.webp`, w: 1800, h: 1740, alt: 'Peças do site: números, depoimento, andamento do pedido, mapa e documentos.' },
  sections: [
    {
      id: 'contexto',
      title: 'Contexto',
      blocks: [
        { t: 'h3', text: 'Uma parceria que começou na pandemia' },
        { t: 'p', text: 'O projeto nasceu de uma campanha da InfoJr UFBA com a Alfa para ajudar empresas afetadas pela pandemia a se digitalizar. A parceria virou também uma troca de serviços: a Alfa ajudou a construir o contrato de prestação de serviços da InfoJr, e a InfoJr retribuiu com o site da Alfa. O trabalho começou em dezembro de 2020 e levou oito meses.' },
        { t: 'h3', text: 'Um site antigo feito de imagens' },
        { t: 'p', text: 'A Alfa tinha um site feito no Google Sites, a ferramenta de criação de sites do próprio Google. Ele era quase todo em imagens e parecia amador. Quem pesquisava um serviço no Google não encontrava a Alfa, porque o site não ranqueava bem.' },
        { t: 'p', text: 'A equipe queria trabalhar com tráfego pago, mas aquele site não permitia anunciar os serviços que ela prestava. Ele também não gerava dados para as campanhas feitas no RD Station.' },
        { t: 'h3', text: 'O que a diretoria pediu' },
        { t: 'p', text: 'Conversei com a presidência, a vice-presidência, o marketing e o financeiro da Alfa. Dessas conversas saíram cinco pedidos:' },
        { t: 'ul', items: ['dar destaque ao registro de marca no INPI, o carro-chefe da empresa;', 'mostrar ao cliente o andamento do serviço contratado;', 'organizar uma lista grande de serviços, difícil de apresentar;', 'conectar o site ao Google Analytics, para medir as campanhas;', 'usar cores próximas das que a Alfa já usava no Instagram.'] },
      ],
    },
    {
      id: 'concepcao',
      title: 'A concepção do projeto',
      blocks: [
        { t: 'h3', text: 'Entender o gosto da equipe antes de criar as telas' },
        { t: 'p', text: 'Junto com o levantamento de requisitos, houve um exercício de preferência visual. A Alfa mandou exemplos de empresas de que gostava, e eles serviram para entender o estilo que a equipe procurava.' },
        { t: 'h3', text: 'Dividir os serviços em categorias, com a Alfa' },
        { t: 'p', text: 'Em uma reunião, cada serviço foi colocado em uma categoria. O que era uma lista longa virou um caminho fácil de seguir.' },
        { t: 'h3', text: 'Contar o que a Alfa faz por Salvador' },
        { t: 'p', text: 'A Alfa tem uma participação importante no movimento empresa júnior da cidade. O site precisava contar essa história, e por isso ela ganhou uma página própria, com as vezes em que a empresa saiu na imprensa.' },
      ],
    },
    {
      id: 'por-dentro',
      title: 'O site por dentro',
      blocks: [
        { t: 'h3', text: 'A abertura mostra o serviço acontecendo' },
        { t: 'imagem', src: `${img}/s1-abertura.webp`, w: 1800, h: 1200, alt: 'Página inicial da Alfa, com um consultor explicando um contrato a uma cliente.' },
        { t: 'p', text: 'Um consultor explica um contrato a uma cliente, na mesma mesa. Em uma frase, a pessoa entende o que a Alfa faz e já pode pedir um orçamento. Logo abaixo, uma faixa em movimento apresenta os principais serviços.' },
        { t: 'h3', text: 'Os serviços aparecem pela necessidade de quem procura' },
        { t: 'imagem', src: `${img}/s2-servicos.webp`, w: 1800, h: 1350, alt: 'Cartões de serviço empilhados: proteger a marca e fechar contratos.' },
        { t: 'p', text: 'Abrir a empresa, proteger a marca, fechar contratos: cada cartão parte de uma situação e só depois mostra o nome jurídico dos serviços. Os cartões se empilham durante a rolagem, para que cada assunto seja visto por inteiro.' },
        { t: 'h3', text: 'Cada serviço tem uma página pronta para receber campanhas' },
        { t: 'imagem', src: `${img}/s3-registro.webp`, w: 1800, h: 1200, alt: 'Página do serviço de registro de marca.' },
        { t: 'p', text: 'A Alfa pode anunciar um serviço e levar a pessoa direto para a página dele, sem precisar criar uma landing page para cada campanha. Isso ajuda no desempenho dos anúncios, porque quem clica já encontra o que procurava.' },
        { t: 'p', text: 'Na página do registro de marca, o carro-chefe da empresa, a pessoa vê o que está incluído, da pesquisa de viabilidade ao acompanhamento no INPI, e segue para o pedido de orçamento.' },
        { t: 'h3', text: 'O cliente acompanha o pedido sem precisar perguntar' },
        { t: 'imagem', src: `${img}/s4-cliente.webp`, w: 1800, h: 1770, alt: 'Área do cliente com a etapa atual, o andamento no INPI e os documentos.' },
        { t: 'p', text: 'A área do cliente abre com a etapa atual e diz se é preciso fazer alguma coisa. Abaixo ficam o histórico no INPI, o contrato, a nota fiscal, os comprovantes e um canal para pedir ajuda.' },
        { t: 'imagem', src: `${img}/s4b-pipefy.webp`, w: 1200, h: 830, alt: 'A equipe da Alfa move o pedido no Pipefy e a área do cliente se atualiza no celular.', motion: `${img}/motion/pipefy.html` },
        { t: 'p', text: 'A área do cliente foi construída a partir de uma ferramenta que a Alfa já utilizava, o Pipefy, que organiza os pedidos em um quadro Kanban. Quando a equipe mudava o status de um pedido no quadro, o cliente já via a área dele atualizada no site. Os documentos também vinham dos campos do cartão de cada pedido.' },
        { t: 'h3', text: 'O orçamento começa com uma pergunta simples' },
        { t: 'imagem', src: `${img}/s5-orcamento.webp`, w: 1800, h: 1200, alt: 'Página de orçamento, com as situações em imagens e o formulário.' },
        { t: 'p', text: 'A pessoa escolhe a situação mais parecida com a sua, por imagem, e conta o resto com as próprias palavras. Quem não sabe de qual serviço precisa também consegue enviar o pedido.' },
        { t: 'p', text: 'Quando o cliente preenchia o formulário para saber mais sobre um serviço, a mensagem chegava à Alfa por e-mail, enviada pelo SendGrid, e o cliente recebia uma cópia.' },
        { t: 'h3', text: 'A equipe e a imprensa dão confiança' },
        { t: 'imagem', src: `${img}/s6-equipe.webp`, w: 1800, h: 1530, alt: 'Página Quem somos, com a foto da equipe e uma notícia sobre a Alfa.' },
        { t: 'p', text: 'A página Quem somos mostra os estudantes que fazem a Alfa e reúne notícias sobre os projetos dela, em recortes de jornal que levam às matérias.' },
      ],
    },
    {
      id: 'celular',
      title: 'Do celular ao desktop',
      blocks: [
        { t: 'imagem', src: `${img}/celulares.webp`, w: 1200, h: 960, alt: 'Três celulares com a área do cliente, os serviços e o orçamento.', motion: `${img}/motion/celulares.html` },
        { t: 'p', text: 'No celular, o conteúdo segue a mesma ordem, em uma coluna. Os cartões de serviço continuam se empilhando, o andamento do pedido vira uma linha do tempo e as situações do orçamento cabem duas a duas.' },
      ],
    },
    {
      id: 'telas',
      title: 'Telas',
      blocks: [
        { t: 'imagem', src: `${img}/telas.webp`, w: 1800, h: 1800, alt: 'Telas do site: mapa dos clientes, blog, números, imprensa, serviços e depoimentos.' },
      ],
    },
    {
      id: 'resultado',
      title: 'O que mudou para a Alfa',
      blocks: [
        { t: 'p', text: 'O resultado do site original foi imediato. A Alfa passou a receber contatos vindos do Google, onde o site ficou bem posicionado, e os clientes passaram a acompanhar os pedidos pelo próprio sistema da empresa.' },
        { t: 'p', text: 'A equipe também passou a conseguir fazer campanhas e a medir o desempenho delas.' },
        { t: 'p', text: 'O site passou a refletir a importância que a Alfa tem entre as empresas juniores de Salvador.' },
      ],
    },
  ],
};
