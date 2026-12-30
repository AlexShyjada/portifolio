import type { Study } from './tipos';

const img = '/projetos/mais-bikexpress/estudo';

export const maisBikexpress: Study = {
  id: 'mais-bikexpress',
  name: 'Mais Bikexpress',
  tag: 'Site e sistema de pedidos',
  lead: 'A Mais Bikexpress é uma oficina de bicicletas em Salvador que busca a bike na casa do cliente e devolve pronta. O projeto é o site e o sistema, juntos: o site apresenta a oficina e recebe o pedido, a página do cliente mostra o andamento, e o painel organiza o trabalho da equipe.',
  // Alex, 2026-12-30: ainda não está no ar. Sem data de lançamento.
  facts: [{ label: 'Meu papel', value: 'Design e desenvolvimento do site e do sistema de gestão de pedidos' }, { label: 'Situação', value: 'Em desenvolvimento, ainda não está no ar' }, { label: 'Sobre as telas', value: 'A estrutura está pronta, e os dados são exemplos: serviços, preços, clientes e equipe são fictícios. A oficina vai cadastrar os próprios serviços' }],
  cover: { src: `${img}/capa.webp`, w: 2400, h: 1350, alt: 'Notebook com o quadro de pedidos e celular com a escolha de horário, sobre uma mesa clara diante de uma parede verde-limão.' },
  highlight: { src: `${img}/design-system.webp`, w: 1800, h: 1450, alt: 'Peças da interface: logo, orçamento aprovado, horários, cartões de pedido, opção de coleta, ícone do aplicativo e agenda.' },
  sections: [
    {
      id: 'problema',
      title: 'O problema',
      blocks: [
        { t: 'p', text: '**Reposicionar a empresa:** a Mais Bike era uma bicicletaria com assistência técnica. A loja fechou, e o negócio reabriu só como oficina de conserto e montagem. A maior dificuldade passou a ser mostrar o novo serviço e ser encontrada.' },
        { t: 'p', text: '**No Instagram:** quem procura uma oficina encontra muitas lojas de bicicleta e precisa abrir uma por uma. A assistência dessas lojas costuma ter muita demanda, e a pessoa pode ficar sem atendimento.' },
        { t: 'p', text: '**No Google:** aparecia um post da Mais Bikexpress no Instagram, fácil de passar despercebido. Ele não dizia o principal: a oficina busca a bike e devolve pronta em casa.' },
        { t: 'p', text: '**Quem precisa:** quem está com a bike quebrada longe de uma oficina, ou comprou uma bike pela internet, recebeu desmontada e não tem carro. Essas pessoas não sabem que existe uma empresa especializada nisso.' },
        { t: 'p', text: '**A confiança:** sem loja física, o cliente precisa confiar para entregar a bike. Só com posts no Instagram, é difícil mostrar que existe uma empresa séria por trás do serviço.' },
        { t: 'p', text: '**A equipe:** os pedidos chegam pelo WhatsApp e se perdem no meio das conversas. O sistema antigo cobrava mensalidade e limitava o número de ordens de serviço.' },
      ],
    },
    {
      id: 'ideia',
      title: 'A ideia: um site para ser encontrada, um sistema para atender',
      blocks: [
        { t: 'p', text: 'Quem precisa de uma oficina agora procura no Google. Por isso, o site diz o que a oficina faz com as palavras de quem busca, e leva direto ao pedido. O sistema organiza o que vem depois, e o cliente acompanha tudo.' },
        { t: 'p', text: 'O que une os dois é a ordem de serviço, que toda oficina já usa. Aqui, ela nasce no celular do cliente, com número e etapa sempre à vista, e o mesmo cartão segue com ele até a entrega. A equipe trabalha sobre a mesma ordem, no painel, sem copiar nada das conversas.' },
      ],
    },
    {
      id: 'economia',
      title: 'A economia prevista: sem mensalidade',
      blocks: [
        { t: 'p', text: 'O sistema antigo custava R$ 200 por mês, com até 100 ordens de serviço. Para o volume da oficina, seria preciso o plano de R$ 500 por mês, ou R$ 6.000 por ano.' },
        { t: 'p', text: 'O novo sistema não terá mensalidade nem limite de ordens por mês. No volume da oficina, a hospedagem deve caber em um plano gratuito, e o custo fixo será o endereço do site, cerca de R$ 50 por ano. **A estimativa é economizar cerca de R$ 5.950 por ano.**' },
      ],
    },
    {
      id: 'produto',
      title: 'O produto por dentro',
      blocks: [
        { t: 'h3', text: 'A home diz logo o que a oficina faz' },
        { t: 'imagem', src: `${img}/0a-home.webp`, w: 1800, h: 1125, alt: 'Home do site no computador e no celular, com o título “Cuidamos da sua bike sem você sair de casa”.' },
        { t: 'p', text: '“Cuidamos da sua bike sem você sair de casa”: quem chega entende o serviço antes de rolar a página. O pedido está a um toque, e o WhatsApp fica ao lado para quem prefere conversar.' },
        { t: 'p', text: 'O site também existe para dar confiança. A página mostra os serviços, explica cada passo do pedido e da coleta, avisa que nada é feito sem orçamento aprovado e responde às dúvidas mais comuns.' },
        { t: 'h3', text: 'Cada problema da bike leva a uma página' },
        { t: 'imagem', src: `${img}/0b-servicos.webp`, w: 1800, h: 1125, alt: 'Páginas dos serviços de coleta e de montagem de bike nova.' },
        { t: 'p', text: 'Quem precisa de ajuda procura pelo problema, como “montagem de bicicleta” ou “conserto de câmbio de bike em Salvador”. Por isso, cada serviço tem uma página própria, com título para a busca, explicação e dois caminhos: pedir pelo site ou chamar no WhatsApp, com o nome do serviço já na mensagem.' },
        { t: 'p', text: 'Também mostrei à oficina como cadastrar os serviços. Cada serviço novo ganha a sua página, e a equipe pode ajustar, no painel, o título e a descrição que aparecem no Google.' },
        { t: 'h3', text: 'O pedido começa em etapas curtas' },
        { t: 'imagem', src: `${img}/1-pedido.webp`, w: 1800, h: 1125, alt: 'Três celulares com as etapas de dados do cliente, escolha dos serviços e dados da bike.' },
        { t: 'p', text: 'Cada tela trata de um assunto, e a barra no alto mostra quanto falta. O cliente pode marcar mais de um serviço, da montagem de uma bike nova à troca de um pneu, e recebe um orçamento só.' },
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
        { t: 'h3', text: 'A confiança vem do acompanhamento' },
        { t: 'imagem', src: `${img}/5-acompanhar.webp`, w: 1800, h: 1125, alt: 'Três celulares com a página do cliente: bike na oficina, orçamento para aprovar e relatório do mecânico.' },
        { t: 'p', text: 'Quando a bike chega à oficina, o cliente ganha uma página só dele. Ali ele vê a etapa do serviço, o estado em que a bike foi recebida e o que ficou com ela.' },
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
      title: 'Próximo passo',
      blocks: [
        { t: 'p', text: 'A ideia é que o cliente também possa ver a bike na oficina por uma câmera ligada 24 horas, direto da página de acompanhamento.' },
      ],
    },
  ],
};
