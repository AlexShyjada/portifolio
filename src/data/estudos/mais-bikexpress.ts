import type { Study } from './tipos';

const img = '/projetos/mais-bikexpress/estudo';

export const maisBikexpress: Study = {
  id: 'mais-bikexpress',
  name: 'Mais Bikexpress',
  tag: 'Site e sistema de gestão da oficina',
  lead: 'A Mais Bikexpress é uma oficina de Salvador que busca a bicicleta na casa do cliente e devolve pronta. Neste projeto, criei o site, que apresenta a oficina e recebe os pedidos, e o sistema de gestão, que ajuda a equipe a atender melhor cada cliente.',
  // Alex, 2026-12-30: ainda não está no ar. Sem data de lançamento.
  facts: [{ label: 'Meu papel', value: 'Design e desenvolvimento do site e do sistema de gestão da oficina' }, { label: 'Situação', value: 'Em desenvolvimento, ainda não está no ar' }, { label: 'Sobre as telas', value: 'A estrutura está pronta, e os dados são exemplos: serviços, preços, clientes e equipe são fictícios. A oficina vai cadastrar os próprios serviços' }],
  cover: { src: `${img}/capa.webp`, w: 2400, h: 1350, alt: 'Notebook com o quadro de pedidos e celular com a escolha de horário, sobre uma mesa clara diante de uma parede verde-limão.' },
  highlight: { src: `${img}/design-system.webp`, w: 1800, h: 1450, alt: 'Peças da interface: logo, orçamento aprovado, horários, cartões de pedido, opção de coleta, ícone do aplicativo e agenda.' },
  sections: [
    {
      id: 'desafio',
      title: 'O desafio',
      blocks: [
        { t: 'p', text: '**Como uma oficina sem loja física pode ser encontrada por quem precisa dela, ganhar a confiança dessa pessoa e cuidar bem de cada pedido?**' },
        { t: 'p', text: 'A Mais Bike era uma bicicletaria com assistência técnica. A loja fechou, e o negócio continuou só com conserto e montagem. Era preciso apresentar a empresa de novo, agora por um serviço que muita gente nem sabe que existe.' },
      ],
    },
    {
      id: 'problema',
      title: 'Conhecendo o problema',
      blocks: [
        { t: 'p', text: 'O problema não começa no pedido. Ele começa antes: em como a pessoa procura uma oficina e no que ela encontra. E continua depois, quando o pedido chega à equipe.' },
        { t: 'h3', text: 'Quem precisa não encontra' },
        { t: 'p', text: 'No Instagram, quem procura uma oficina encontra muitas lojas de bicicleta e precisa abrir uma por uma. No Google, aparecia um post da Mais Bikexpress, fácil de passar despercebido. Ele não dizia o principal: a oficina busca a bike e devolve pronta em casa.' },
        { t: 'h3', text: 'Para quem é o serviço' },
        { t: 'ul', items: ['**Quem está com a bike quebrada** e longe de uma oficina.', '**Quem comprou pela internet**, recebeu a bike desmontada e não tem tempo ou carro para levá-la a uma oficina.'] },
        { t: 'h3', text: 'Quem encontra precisa confiar' },
        { t: 'p', text: 'Sem loja física, a pessoa entrega a bike a uma empresa que ela ainda não conhece. Só com posts no Instagram, é difícil mostrar que existe um trabalho sério por trás do serviço.' },
        { t: 'h3', text: 'A equipe se perde no volume' },
        { t: 'p', text: 'Os pedidos chegam pelo WhatsApp e se perdem no meio das conversas. O sistema antigo cobrava mensalidade e limitava o número de ordens de serviço.' },
      ],
    },
    {
      id: 'definicao',
      title: 'Definição',
      blocks: [
        { t: 'p', text: '**O problema a resolver:** quem precisa de conserto ou montagem não sabe que existe uma oficina que busca a bike em casa, e a oficina não consegue acompanhar bem os pedidos que recebe por mensagem.' },
        { t: 'p', text: '**O benefício esperado:** a pessoa encontra a oficina pelo problema que tem, faz o pedido pelo celular e acompanha tudo até a entrega. A equipe trabalha com os pedidos organizados em um só lugar.' },
      ],
    },
    {
      id: 'ideia',
      title: 'Da definição à solução',
      blocks: [
        { t: 'p', text: 'Um site sozinho resolveria só metade do problema, porque traria mais pedidos para uma equipe que já se perdia nas conversas. Por isso, planejei o site e o sistema juntos, em três partes:' },
        { t: 'ul', items: ['**O site**, para a oficina ser encontrada, explicar o serviço e receber o pedido.', '**A página do cliente**, para acompanhar a bike e aprovar o orçamento.', '**O painel da oficina**, para a equipe organizar pedidos, agenda e entregas.'] },
        { t: 'p', text: 'O que une as três é a ordem de serviço, que toda oficina já usa. Aqui, ela nasce no celular do cliente e segue com ele até a entrega. A equipe trabalha sobre a mesma ordem, sem copiar nada das conversas.' },
      ],
    },
    {
      id: 'caminho',
      title: 'O caminho do pedido',
      blocks: [
        { t: 'ol', items: [
          '**Encontrar:** a pessoa busca pelo problema e chega à página do serviço.',
          '**Pedir:** escolhe os serviços, conta sobre a bike e marca a coleta, se quiser.',
          '**Receber a bike:** a oficina registra como ela chegou e o que veio junto.',
          '**Aprovar:** o cliente vê o orçamento e decide o que fazer. Nada começa antes disso.',
          '**Acompanhar:** cada etapa do serviço aparece na página do cliente.',
          '**Entregar:** a bike volta pronta, com o relatório do mecânico e a garantia.',
        ] },
      ],
    },
    {
      id: 'produto',
      title: 'A solução',
      blocks: [
        { t: 'h3', text: 'A home diz logo o que a oficina faz' },
        { t: 'imagem', src: `${img}/0a-home.webp`, w: 1800, h: 1125, alt: 'Home do site no computador e no celular, com o título “Cuidamos da sua bike sem você sair de casa”.' },
        { t: 'p', text: '“Cuidamos da sua bike sem você sair de casa”: quem chega entende o serviço antes de rolar a página. Deixei o pedido a um toque e o WhatsApp ao lado, para quem prefere conversar.' },
        { t: 'p', text: 'O site também existe para dar confiança. A página mostra os serviços, explica cada passo do pedido e da coleta, avisa que nada é feito sem orçamento aprovado e responde às dúvidas mais comuns.' },
        { t: 'h3', text: 'Cada problema da bike leva a uma página' },
        { t: 'imagem', src: `${img}/0b-servicos.webp`, w: 1800, h: 1125, alt: 'Páginas dos serviços de coleta e de montagem de bike nova.' },
        { t: 'p', text: 'Quem precisa de ajuda procura pelo problema, como “montagem de bicicleta” ou “conserto de câmbio de bike em Salvador”. Por isso, criei uma página para cada serviço, com título para a busca, explicação e dois caminhos: pedir pelo site ou chamar no WhatsApp, com o nome do serviço já na mensagem.' },
        { t: 'p', text: 'Também mostrei à oficina como cadastrar os serviços. Cada serviço novo ganha a sua página, e a equipe pode ajustar, no painel, o título e a descrição que aparecem no Google.' },
        { t: 'h3', text: 'O pedido começa em etapas curtas' },
        { t: 'imagem', src: `${img}/1-pedido.webp`, w: 1800, h: 1125, alt: 'Três celulares com as etapas de dados do cliente, escolha dos serviços e dados da bike.' },
        { t: 'p', text: 'Dividi o pedido para que cada tela trate de um assunto só. A barra no alto mostra quanto falta. O cliente pode marcar mais de um serviço, da montagem de uma bike nova à troca de um pneu, e recebe um orçamento só.' },
        { t: 'p', text: 'Marca, modelo e cor da bike são opcionais, e “Não sei” é uma resposta aceita para o aro.' },
        { t: 'h3', text: 'A oficina busca e devolve a bike' },
        { t: 'imagem', src: `${img}/2-coleta.webp`, w: 1800, h: 1125, alt: 'Três celulares com as opções de levar a bike, receber no mesmo endereço da coleta ou informar outro endereço.' },
        { t: 'p', text: 'O cliente escolhe se leva a bike ou se a oficina busca, e como ela volta. O endereço só aparece para quem precisa dele, e quem recebe no mesmo lugar não digita duas vezes.' },
        { t: 'h3', text: 'Só aparecem horários com alguém livre' },
        { t: 'imagem', src: `${img}/3-horario.webp`, w: 1800, h: 1125, alt: 'Agenda do painel com as coletas de dois profissionais, ao lado do celular em que o cliente escolhe o dia e o horário.' },
        { t: 'p', text: 'As opções vêm da agenda da equipe: cada coleta ocupa uma pessoa por cerca de duas horas, e um horário só aparece quando há alguém livre. O cliente não precisa perguntar se está disponível.' },
        { t: 'p', text: 'No painel, cada profissional tem a sua coluna. A borda tracejada mostra o que ainda falta confirmar.' },
        { t: 'h3', text: 'O cliente sabe o que acontece depois' },
        { t: 'imagem', src: `${img}/4-confirmacao.webp`, w: 1800, h: 1125, alt: 'Dois celulares: a conferência do pedido e a confirmação com o número da ordem de serviço e os próximos passos.' },
        { t: 'p', text: 'Antes de enviar, o cliente confere tudo e corrige qualquer item sem recomeçar. Depois, recebe o número da ordem de serviço e os quatro próximos passos, da confirmação à entrega.' },
        { t: 'h3', text: 'O cliente acompanha a bike de longe' },
        { t: 'imagem', src: `${img}/5-acompanhar.webp`, w: 1800, h: 1125, alt: 'Três celulares com a página do cliente: bike na oficina, orçamento para aprovar e relatório do mecânico.' },
        { t: 'p', text: 'Se a pessoa não pode ir até uma loja, a confiança precisa vir de outro lugar. Por isso, quando a bike chega à oficina, o cliente ganha uma página só dele. Ali ele vê a etapa do serviço, o estado em que a bike foi recebida e o que ficou com ela.' },
        { t: 'p', text: 'O orçamento chega na mesma página, com peças e mão de obra separadas. O cliente desmarca o que não quer agora, e nada é feito sem a aprovação dele. No fim, ficam o relatório do mecânico e a garantia. E-mails avisam as mudanças importantes, do pedido recebido à bike entregue.' },
        { t: 'h3', text: 'A equipe vê em que ponto está cada bike' },
        { t: 'imagem', src: `${img}/6-quadro.webp`, w: 1800, h: 1125, alt: 'Quadro de pedidos com as colunas novo pedido, bike na oficina, diagnóstico e orçamento em avaliação.' },
        { t: 'p', text: 'Um único quadro reúne todos os pedidos, do primeiro contato à entrega. Os cartões mostram o que a equipe mais consulta: bike, serviço, cliente e horário da coleta. Para mudar de etapa, basta arrastar.' },
        { t: 'h3', text: 'Tudo sobre o pedido fica em um lugar' },
        { t: 'imagem', src: `${img}/7-ficha.webp`, w: 1800, h: 1125, alt: 'Duas partes da ficha do pedido: o orçamento enviado ao cliente e os dados de chegada e volta da bike.' },
        { t: 'p', text: 'A ficha reúne orçamento, lista de tarefas do mecânico, coleta e entrega, pagamento e histórico. O que a equipe registra na chegada é o que o cliente vê na página dele.' },
        { t: 'h3', text: 'No celular, o painel muda de forma' },
        { t: 'imagem', src: `${img}/8-celular.webp`, w: 1800, h: 1125, alt: 'Três celulares com os pedidos, a agenda e a ficha de um pedido.' },
        { t: 'p', text: 'Quem está na rua ou na bancada usa o painel com uma mão. No celular, o menu desce para perto do polegar, como orienta o Material Design, e a agenda vira uma lista do dia.' },
      ],
    },
    {
      id: 'economia',
      title: 'Quanto a oficina deve economizar',
      blocks: [
        { t: 'p', text: 'O sistema antigo custava R$ 200 por mês, com até 100 ordens de serviço. Para o volume da oficina, seria preciso o plano de R$ 500 por mês, ou R$ 6.000 por ano.' },
        { t: 'p', text: 'O novo não terá mensalidade nem limite de ordens. A hospedagem deve caber em um plano gratuito, e o custo fixo será o endereço do site, cerca de R$ 50 por ano. **A estimativa é economizar cerca de R$ 5.950 por ano.**' },
      ],
    },
    {
      id: 'telas',
      title: 'Telas',
      blocks: [
        { t: 'imagem', src: `${img}/notebook.webp`, w: 1800, h: 1517, alt: 'Quadro de pedidos em um notebook, sobre fundo verde-limão.' },
        { t: 'imagem', src: `${img}/painel.webp`, w: 1800, h: 1671, alt: 'Agenda e lista de serviços no desktop.' },
        { t: 'mural', bg: '#C4F03B', alt: 'Telas do celular em colunas que se movem: serviços, pedidos, horário, orçamento, agenda e confirmação.', shots: [
          { src: `${img}/cel-p2-servico.webp`, w: 600, h: 1209 },
          { src: `${img}/cel-quadro.webp`, w: 600, h: 1209 },
          { src: `${img}/cel-p5-horario.webp`, w: 600, h: 1209 },
          { src: `${img}/cel-ac-orcamento.webp`, w: 600, h: 1209 },
          { src: `${img}/cel-agenda.webp`, w: 600, h: 1209 },
          { src: `${img}/cel-p7-feito.webp`, w: 600, h: 1209 },
        ] },
      ],
    },
    {
      id: 'proximo-passo',
      title: 'Próximos passos',
      blocks: [
        { t: 'p', text: 'O site e o sistema ainda não estão no ar. Antes disso, a oficina vai cadastrar os próprios serviços e preços.' },
        { t: 'p', text: 'Para depois, a ideia é que o cliente também possa ver a bike na oficina por uma câmera ligada 24 horas, direto da página de acompanhamento.' },
      ],
    },
  ],
};
