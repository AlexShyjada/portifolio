import type { Study } from './tipos';

const img = '/projetos/mais-bikexpress/estudo';

export const maisBikexpress: Study = {
  id: 'mais-bikexpress',
  name: 'Mais Bikexpress',
  tag: 'Sistema de pedidos',
  lead: 'A Mais Bikexpress é uma oficina de bicicletas em Salvador que busca a bike na casa do cliente e devolve pronta. O projeto reúne o site com o pedido on-line, a página em que o cliente acompanha o serviço e o sistema em que a equipe organiza tudo.',
  // Alex, 2026-12-30: ainda não está no ar. Sem data de lançamento.
  facts: [{ label: 'Meu papel', value: 'Design e desenvolvimento do site e do sistema de gestão de pedidos' }, { label: 'Situação', value: 'Em desenvolvimento, ainda não está no ar' }, { label: 'Sobre as telas', value: 'A estrutura está pronta, e os dados são exemplos: serviços, preços, clientes e equipe são fictícios. A oficina vai cadastrar os próprios serviços' }],
  cover: { src: `${img}/capa.webp`, w: 2400, h: 1350, alt: 'Notebook com o quadro de pedidos e celular com a escolha de horário, sobre uma mesa clara diante de uma parede verde-limão.' },
  highlight: { src: `${img}/design-system.webp`, w: 1800, h: 1450, alt: 'Peças da interface: logo, orçamento aprovado, horários, cartões de pedido, opção de coleta, ícone do aplicativo e agenda.' },
  sections: [
    {
      id: 'problema',
      title: 'O problema',
      blocks: [
        { t: 'p', text: '**Para a equipe:** os pedidos chegam pelo WhatsApp e se perdem no meio das conversas. O sistema antigo cobrava mensalidade e limitava o número de ordens de serviço.' },
        { t: 'p', text: '**Para o cliente:** quem compra uma bicicleta pela internet costuma recebê-la desmontada. Levar a bike até uma oficina pede tempo e, muitas vezes, um carro. E é difícil encontrar uma oficina que busque em casa.' },
        { t: 'p', text: '**Para os dois:** sem loja física, o cliente precisa confiar para entregar a bike.' },
      ],
    },
    {
      id: 'ideia',
      title: 'A ideia: uma ordem de serviço que o cliente acompanha',
      blocks: [
        { t: 'p', text: 'Toda oficina trabalha com uma ordem de serviço. Aqui, ela nasce no celular do cliente, com número e etapa sempre à vista, e o mesmo cartão segue com ele até a entrega. A equipe trabalha sobre a mesma ordem, no painel, sem copiar nada das conversas.' },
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
