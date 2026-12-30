import type { BrandName } from '@/lib/brand-icons';
import type { StudyCover } from '@/components/StudyLink';
import alfa from './alfa.json';
import bahiaVessel from './bahia-vessel.json';
import rafaAndrade from './rafa-andrade.json';
import semcomp from './semcomp.json';

/** Todo o conteúdo do site fica aqui, e só entram informações reais. O que ainda não existe fica vazio e não aparece. */

export const person = {
  name: 'Alex Shyjada',
  linkedin: 'https://www.linkedin.com/in/alexshyjada/',
  instagram: 'https://www.instagram.com/alexshyjada/',
  behance: 'https://www.behance.net/alexshyjada',
  dribbble: 'https://dribbble.com/alexandre-shyjada',
  github: 'https://github.com/AlexShyjada',
  // Opcionais: 'https://wa.me/55DDDNUMERO' e 'voce@dominio.com'. Vazios, não aparecem.
  whatsapp: 'https://wa.me/5571993187966',
  email: 'contato.alexshyjada@gmail.com',
};

/** Contatos do rodapé. O primeiro também é o destino dos botões de contato. */
export const contacts: { icon: BrandName | 'mail'; label: string; href: string }[] = [
  ...(person.whatsapp ? [{ icon: 'whatsapp' as const, label: 'WhatsApp', href: person.whatsapp }] : []),
  ...(person.email ? [{ icon: 'mail' as const, label: person.email, href: `mailto:${person.email}` }] : []),
  { icon: 'linkedin', label: 'LinkedIn', href: person.linkedin },
  { icon: 'instagram', label: 'Instagram', href: person.instagram },
  { icon: 'behance', label: 'Behance', href: person.behance },
  { icon: 'dribbble', label: 'Dribbble', href: person.dribbble },
  { icon: 'github', label: 'GitHub', href: person.github },
];

export const nav = [
  { label: 'Início', href: '#topo' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Processo', href: '#processo' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Contato', href: '#contato' },
];

/** Comentário de estratégia ligado à seção do site com data-nota igual a `id`. */
export type SiteNote = { id: string; pagina?: string; titulo: string; texto: string; criterio?: string };

// Cada projeto tem uma imagem no carrossel; as outras ficam no estudo de caso.
// Sem estudo de caso, `shots` aparece no celular e no tablet, no lugar do botão.
// Para o botão "Navegar no site", preencha `site` com o endereço do site ou com uma pasta de public/projetos/.
export const cases: { id: string; bg: string; name: string; tag: string; summary: string; points: string[]; image: string; desk?: string; site?: string; notes?: SiteNote[]; shots?: { src: string; alt: string }[]; study?: string; /** Mesma capa do estudo, para a passagem animada. */ cover?: StudyCover }[] = [
  {
    id: 'alfa',
    bg: '#e9d9d6',
    name: 'Alfa Consultoria Jurídica',
    tag: 'Site institucional',
    summary: 'Empresa júnior de Direito que atende empreendedores em todo o Brasil. Fiz o design do site, em um projeto que começou em dezembro de 2020. Aqui ele aparece em um redesign feito como estudo.',
    points: ['18 serviços organizados em seis situações do dia a dia.', 'Uma ação principal por tela, com contraste suficiente para ser vista.', 'Pedido de orçamento que começa pela situação e só pede nome e e-mail.'],
    image: '/projetos/alfa/capa.webp',
    desk: '/projetos/alfa/desktop.webp',
    cover: { src: '/projetos/alfa/estudo/capa.webp', screen: [0.6693153, -0.01555488, 231.048, -0.04757376, 0.5822864, 264.762, 4.744106e-06, -5.814356e-05, 1.0] },
    study: '/estudos/alfa/',
    site: '/projetos/alfa/index.html',
    notes: alfa.notas,
    shots: [
      { src: '/projetos/alfa/tela-1-inicio.webp', alt: 'Início: a cena de um atendimento, com título, uma frase e um botão.' },
      { src: '/projetos/alfa/tela-2-servicos.webp', alt: 'Serviços: a loja de quem está começando e os serviços agrupados por situação.' },
      { src: '/projetos/alfa/tela-3-registro.webp', alt: 'Detalhe do Registro de marca, com o que costuma entrar no serviço.' },
      { src: '/projetos/alfa/tela-4-blog.webp', alt: 'Blog com o artigo principal em destaque.' },
      { src: '/projetos/alfa/tela-5-contato.webp', alt: 'Pedido de orçamento que começa pela situação, escolhida por imagem.' },
      { src: '/projetos/alfa/tela-6-quem-somos.webp', alt: 'Quem somos: a equipe da Alfa abre a página.' },
    ],
  },
  {
    id: 'bahia-vessel',
    bg: '#cfdbe3',
    name: 'Bahia Vessel Supply',
    tag: 'Site institucional',
    summary: 'Fornecedora de navios na Baía de Todos-os-Santos. Fiz o design do site, que está no ar, e entreguei ao desenvolvedor uma versão já montada. Aqui você navega em uma reprodução, com as páginas internas.',
    points: ['Cobertura dos portos antes dos produtos.', 'Seis frentes de fornecimento em cartões fáceis de comparar.', 'Cotação por WhatsApp ou por formulário com a lista anexada.'],
    image: '/projetos/bahia-vessel/capa.webp',
    desk: '/projetos/bahia-vessel/desktop.webp',
    site: '/projetos/bahia-vessel/index.html',
    notes: bahiaVessel.notas,
    study: '/estudos/bahia-vessel/',
    cover: { src: '/projetos/bahia-vessel/estudo/capa.webp', screen: [0.8458453, 0.1431779, 18.635, -0.001851993, 0.7876974, 174.4434, 1.144062e-05, 0.0001299109, 1] },
    shots: [
      { src: '/projetos/bahia-vessel/tela-1-abertura.webp', alt: 'Abertura no celular, com a frase principal e os botões de cotação e de fornecimento.' },
      { src: '/projetos/bahia-vessel/tela-2-onde-fornecemos.webp', alt: 'Seção Onde fornecemos no celular, com o mapa da Baía de Todos-os-Santos.' },
      { src: '/projetos/bahia-vessel/tela-3-hortifruti.webp', alt: 'Seção de hortifruti no celular, com fotos no meio do título.' },
      { src: '/projetos/bahia-vessel/tela-4-o-que-fornecemos.webp', alt: 'Primeiro cartão de fornecimento no celular: Fornecimento essencial.' },
    ],
  },
  {
    id: 'semcomp',
    bg: '#d9cde6',
    name: 'Semcomp SSA 2021',
    tag: 'Site de evento',
    summary: 'Semana de Computação de Salvador. O site é de 2021 e aparece aqui em um redesign feito como estudo, com a programação daquele ano.',
    points: ['Data, convite e inscrição na primeira tela.', 'Programação em abas por dia, com filtro por área.', 'Abertura animada em estilo de pôster retrofuturista.'],
    image: '/projetos/semcomp/capa.webp',
    desk: '/projetos/semcomp/desktop.webp',
    study: '/estudos/semcomp/',
    cover: { src: '/projetos/semcomp/estudo/capa.webp', screen: [0.6920116, -0.005158436, 376.7682, 0.009779738, 0.6700507, 312.5801, 1.603389e-05, -6.627493e-06, 1.0] },
    site: '/projetos/semcomp/index.html',
    notes: semcomp.notas,
    shots: [
      { src: '/projetos/semcomp/tela-1-inicio.webp', alt: 'Início: a personagem retrofuturista sai de trás do letreiro, com a data do evento.' },
      { src: '/projetos/semcomp/tela-2-programacao.webp', alt: 'Programação por dia, com o tema em cada aba, filtro por área e botão para salvar.' },
      { src: '/projetos/semcomp/tela-3-palestrantes.webp', alt: 'Palestrantes, com biografia e horários logo abaixo da pessoa escolhida.' },
      { src: '/projetos/semcomp/tela-4-inscricao.webp', alt: 'Inscrição com três campos obrigatórios e rótulos sempre visíveis.' },
    ],
  },
  {
    id: 'consultorio-psi',
    bg: '#cfe3da',
    name: 'Consultório Psi',
    tag: 'Sistema de gestão',
    summary: 'Sistema para clínicas de psicologia, com agenda, prontuário e financeiro. Aparece aqui em um redesign feito como estudo, com dados fictícios.',
    points: ['A próxima sessão em primeiro lugar.', 'Agenda que vira lista por dia no celular.', 'Cadastro com só dois campos obrigatórios.'],
    image: '/projetos/consultorio-psi/capa.webp',
    desk: '/projetos/consultorio-psi/desktop.webp',
    // Sem site navegável: só o estudo de caso.
    study: '/estudos/consultorio-psi/',
    cover: { src: '/projetos/consultorio-psi/estudo/capa.webp', screen: [0.8680162, 0.1526497, 24.02712, 0.00863107, 0.8121002, 169.0859, 3.696178e-05, 0.0001460299, 1] },
    shots: [
      { src: '/projetos/consultorio-psi/tela-1-hoje.webp', alt: 'Início: a próxima sessão em primeiro lugar, com horário, sala e prontuário a um toque.' },
      { src: '/projetos/consultorio-psi/tela-2-agenda.webp', alt: 'Agenda do dia, com a semana sempre à vista para trocar de data.' },
      { src: '/projetos/consultorio-psi/tela-3-nova-sessao.webp', alt: 'Nova sessão: horários ocupados riscados e a opção de repetir toda semana.' },
      { src: '/projetos/consultorio-psi/tela-4-paciente.webp', alt: 'Prontuário que começa pela pessoa e resume o acompanhamento.' },
      { src: '/projetos/consultorio-psi/tela-5-financeiro.webp', alt: 'Financeiro: quanto entrou, quanto falta receber e quanto sobra.' },
    ],
  },
  {
    id: 'rafa-andrade',
    bg: '#f0dda6',
    name: 'Rafa Andrade',
    tag: 'Site de campanha',
    summary: 'Candidatura a deputado estadual pelo partido Missão, na Bahia. Fiz o design, os textos e o desenvolvimento do site, que é de 2026 e está no ar.',
    points: ['O mapa da Bahia como a grande forma da abertura.', 'As propostas logo depois da abertura, divididas por tema.', 'Cadastros curtos, cada um só com os dados que usa.'],
    image: '/projetos/rafa-andrade/capa.webp',
    desk: '/projetos/rafa-andrade/desktop.webp',
    site: '/projetos/rafa-andrade/index.html',
    notes: rafaAndrade.notas,
    study: '/estudos/rafa-andrade/',
    cover: { src: '/projetos/rafa-andrade/estudo/abertura.webp', screen: [0.8407425, 0.1348981, 20.11104, -0.002493786, 0.7809761, 174.6864, 7.131758e-06, 0.0001263961, 1] },
    shots: [
      { src: '/projetos/rafa-andrade/tela-1-abertura.webp', alt: 'Abertura: o retrato sobre o mapa da Bahia em amarelo, com o título logo abaixo.' },
      { src: '/projetos/rafa-andrade/tela-2-propostas.webp', alt: 'Propostas divididas por tema, em um carrossel.' },
      { src: '/projetos/rafa-andrade/tela-3-participe.webp', alt: 'Participação: cadastro curto para entrar nos grupos.' },
      { src: '/projetos/rafa-andrade/tela-4-doacao.webp', alt: 'Doação: o motivo para doar e as regras, no mesmo lugar.' },
    ],
  },
  {
    id: 'mais-bikexpress',
    bg: '#e3f2a6',
    name: 'Mais Bikexpress',
    tag: 'Site e sistema de pedidos',
    summary: 'Site e sistema, em desenvolvimento, para uma oficina de Salvador que busca a bike em casa. O site apresenta o serviço e recebe o pedido, e o cliente acompanha tudo em uma página só dele. Os dados das telas são fictícios.',
    points: ['Cada serviço tem uma página própria, para ser encontrado nas buscas.', 'O cliente aprova o orçamento e acompanha cada etapa.', 'A equipe vê todos os pedidos em um único quadro.'],
    image: '/projetos/mais-bikexpress/capa.webp',
    // Sem site navegável: é um sistema com login.
    study: '/estudos/mais-bikexpress/',
    cover: { src: '/projetos/mais-bikexpress/estudo/capa.webp', screen: [0.6322621, 0.1071743, 221.22, -0.001477495, 0.5893232, 173.55, 8.28551e-06, 9.734074e-05, 1.0] },
  },
];

/** Etapas de um projeto freelance. A primeira não tem imagem: mostra as perguntas da conversa inicial. */
/** As quatro imagens mostram o mesmo projeto avançando (src/components/ProcessArt.tsx). */
export const steps: { label: string; title: string; text: string; result: string }[] = [
  {
    label: 'Conversa',
    title: 'Você me conta o que precisa',
    text: 'A conversa começa pelo WhatsApp e pode virar uma chamada de vídeo. Quero entender o que a sua empresa faz, quem vai usar o produto e o que atrapalha essas pessoas hoje.',
    result: 'Uma proposta e um contrato com tudo o que foi combinado.',
  },
  {
    label: 'Estrutura',
    title: 'Organizo o que vem primeiro',
    text: 'Na Bahia Vessel, quem abastece o navio precisa saber logo se o porto é atendido. Por isso essa resposta vem na segunda parte da página.',
    result: 'A estrutura do projeto, com o que vem primeiro em cada tela.',
  },
  {
    label: 'Design',
    title: 'As telas tomam forma com você por perto',
    text: 'Crio as telas no Figma, para computador e celular, a partir da identidade da sua marca. Você acompanha, comenta, e eu ajusto antes de seguir.',
    result: 'As telas aprovadas por você, prontas para virar produto.',
  },
  {
    label: 'Entrega',
    title: 'O projeto sai do Figma',
    text: 'Posso entregar o site pronto, como fiz com o do Rafa Andrade, ou uma versão já montada para o seu desenvolvedor, como fiz na Bahia Vessel.',
    result: 'Um site ou sistema para as pessoas usarem.',
  },
];

/** Exemplo da primeira conversa. O cliente é ilustrativo: não são falas de um cliente real. */
export const firstTalk = [
  { ask: 'O que atrapalha quem usa o seu site hoje?', answer: 'Ninguém acha o que procura, e todo mundo me liga.' },
  { ask: 'E quem são essas pessoas?', answer: 'Clientes com pressa, quase sempre pelo celular.' },
];

export const benefits = [
  { icon: 'time', text: 'Do primeiro esboço à tela pronta em poucas semanas.' },
  { icon: 'brand', text: 'Interfaces que partem da identidade de cada marca.' },
  { icon: 'edit', text: 'Conteúdo que o próprio time atualiza, sem depender de mim.' },
] as const;

export const audiences = ['universidades', 'tecnologia', 'turismo', 'saúde', 'iGaming', 'eventos'];

// Empresas e projetos. Os 8 primeiros aparecem antes, os 8 seguintes entram ao girar.
// Sem `logo`, o nome aparece escrito. `w` e `h` equilibram o peso visual dos logotipos.
export const clients: { name: string; logo?: string; w?: number; h?: number }[] = [
  { name: 'ServiceNet', logo: '/logos/servicenet.webp', w: 120, h: 30 },
  { name: 'Ânima Hub', logo: '/logos/anima-hub.webp', w: 132, h: 24 },
  { name: 'Saltur', logo: '/logos/saltur.webp', w: 124, h: 25 },
  { name: 'Escola de Teatro da UFBA', logo: '/logos/escola-de-teatro-ufba.webp', w: 100, h: 56 },
  { name: 'Bahia Vessel', logo: '/logos/bahia-vessel.webp', w: 134, h: 26 },
  { name: 'KOG Construtora', logo: '/logos/kog-construtora.webp', w: 110, h: 40 },
  { name: 'InfoJr UFBA', logo: '/logos/infojr.webp', w: 102, h: 41 },
  { name: 'Ingenium Systems', logo: '/logos/ingenium-systems.webp', w: 108, h: 48 },
  { name: 'Instituto de Letras da UFBA', logo: '/logos/instituto-de-letras-ufba.webp', w: 105, h: 56 },
  { name: 'Klutch Tecnologia', logo: '/logos/klutch.webp', w: 138, h: 25 },
  { name: 'Edy Bike', logo: '/logos/edy-bike.webp', w: 86, h: 51 },
  { name: 'Semcomp SSA', logo: '/logos/semcomp.webp', w: 138, h: 26 },
  { name: 'Consultório Psi', logo: '/logos/consultorio-psi.webp', w: 138, h: 24 },
  { name: 'AMAD', logo: '/logos/amad.webp', w: 114, h: 26 },
  { name: 'Alfa Consultoria Jurídica', logo: '/logos/alfa.webp', w: 126, h: 35 },
  { name: 'ADV Júnior', logo: '/logos/adv-junior.webp', w: 112, h: 36 },
];

export const about = {
  // Fotos em public/, por exemplo { src: '/alex-1.jpg', caption: 'Legenda' }. Sem fotos, a galeria não aparece.
  photos: [
    { src: '/fotos/alex-mar-notebook.webp', caption: 'Alex Shyjada com o notebook em uma mesa à beira-mar' },
  ] as { src: string; caption: string }[],
  // Valor profissional em poucas linhas: nem relato pessoal, nem processo de trabalho. Sem nomes de empresas.
  intro:
    'O design me acompanha desde a adolescência, e o front-end eu aprendi na universidade, em uma empresa júnior. De lá para cá, foram seis anos de UI/UX em plataformas para instituições públicas, sistemas de atendimento e de gestão de crédito e produtos para saúde e turismo: operações cheias de regras, que entrego em interfaces claras e fáceis de usar.',
  facts: [
    { title: 'Ensino:', text: 'já ensinei UI/UX e Figma a estudantes, em trabalho voluntário.' },
    { title: 'Formação:', text: 'pós-graduação em User Experience Design na PUCRS e graduação em Design Gráfico na Universidade Salvador, em andamento.' },
  ],
  // Frase escolhida por Alex: usar como está.
  closing: 'Hoje projeto produtos digitais do Figma ao código, para educação, iGaming e outros mercados.',
};

export const jobs = [
  { company: 'ServiceNet', role: 'Product Designer Pleno', period: '2022 até hoje', text: 'Projeto plataformas white-label de iGaming, web e mobile, adaptadas à marca de cada instituição pública. Criei e mantenho o design system desses produtos, com a acessibilidade como um dos focos.' },
  { company: 'Ingenium Systems', role: 'Product Designer Júnior', period: '2020 a 2022', text: 'Fui responsável por todas as telas de três sistemas de atendimento e de gestão de equipes de suporte, por voz, chat e bots. Planejei os relatórios com quem iria usá-los.' },
  { company: 'Klutch Tecnologia', role: 'Product Designer Júnior', period: '2021', text: 'Comecei no front-end e migrei para Product Design. Assumi o design de um sistema de gestão para agências de crédito e criei boa parte das telas, para desktop e celular.' },
  { company: 'Saltur', role: 'Estágio em Tecnologia', period: '2020', text: 'Trabalhei na intranet da empresa do Figma ao código, com Next.js e Prismic CMS, e apoiei a infraestrutura de TI.' },
];

export const volunteering =
  'No Ânima Hub, rede de laboratórios de inovação da Ânima Educação, projetei telas para estudantes encontrarem squads e criei o design system. Na InfoJr, empresa júnior de informática da UFBA, estruturei e liderei o primeiro time de UX/UI.';
