import type { BrandName } from '@/lib/brand-icons';
import alfa from './alfa.json';

/**
 * Todo o conteúdo do site fica aqui.
 * Itens marcados com PROVISÓRIO precisam ser trocados pelos seus dados reais.
 */

export const person = {
  name: 'Alex Shyjada',
  // PROVISÓRIO: preencha `href` com 'https://wa.me/55DDDNUMERO' e 'mailto:voce@dominio.com'.
  whatsapp: { label: '(00) 00000-0000', href: '' },
  email: { label: 'contato@seudominio.com.br', href: '' },
};

// PROVISÓRIO: sem `href`, o item aparece, mas não vira link.
export const social: { icon: BrandName; label: string; href: string }[] = [
  { icon: 'linkedin', label: 'LinkedIn', href: '' },
  { icon: 'instagram', label: 'Instagram', href: '' },
  { icon: 'behance', label: 'Behance', href: '' },
  { icon: 'dribbble', label: 'Dribbble', href: '' },
  { icon: 'x', label: 'X', href: '' },
  { icon: 'github', label: 'GitHub', href: 'https://github.com/AlexShyjada' },
];

// PROVISÓRIO: páginas ainda não escritas.
export const legal = [
  { label: 'Política de privacidade', href: '' },
  { label: 'Termos de uso', href: '' },
  { label: 'Política de cookies', href: '' },
];

/** Para onde vão os botões de contato: WhatsApp, depois e-mail, depois o rodapé. */
export const contactHref = person.whatsapp.href || person.email.href || '#contato';

export const nav = [
  { label: 'Projetos', href: '#projetos' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Processo', href: '#processo' },
];

/** Comentário de estratégia ligado à seção do site com data-nota igual a `id`. */
export type SiteNote = { id: string; pagina: string; titulo: string; texto: string; criterio?: string };

export type ScreenKind = 'campus' | 'lobby' | 'matricula' | 'limites' | 'sistema' | 'boletim';

// PROVISÓRIO: a partir do segundo, são projetos de exemplo, com telas desenhadas em código.
// Para usar uma imagem sua, salve em public/ e preencha `image` com '/arquivo.jpg'.
// No celular e no tablet, no lugar do botão aparecem as capturas de `shots`.
// Para o botão "Navegar no site", preencha `site` com o endereço do site ou com uma pasta de public/projetos/.
export const cases: { id: string; kind?: ScreenKind; bg?: string; name: string; tag: string; summary: string; points: string[]; image?: string; site?: string; notes?: SiteNote[]; shots?: { src: string; alt: string }[] }[] = [
  {
    id: 'alfa',
    bg: '#e9d9d6',
    name: 'Alfa Consultoria Jurídica',
    tag: 'Site institucional',
    summary: 'Empresa júnior de Direito que atende empreendedores em todo o Brasil. O site é de 2020, foi atualizado depois e aparece aqui em um redesenho feito como estudo.',
    points: ['18 serviços organizados em seis situações do dia a dia.', 'Uma ação principal por tela, com contraste suficiente para ser vista.', 'Pedido de orçamento com três campos obrigatórios.'],
    image: '/projetos/alfa/capa.webp',
    site: '/projetos/alfa/index.html',
    notes: alfa.notas,
    shots: [
      { src: '/projetos/alfa/tela-1-inicio.webp', alt: 'Início: a promessa da Alfa e o botão de orçamento em branco sobre vinho.' },
      { src: '/projetos/alfa/tela-2-servicos.webp', alt: 'Serviços agrupados pela situação de quem procura ajuda, um grupo aberto por vez.' },
      { src: '/projetos/alfa/tela-3-registro.webp', alt: 'Detalhe do Registro de marca, com o que costuma entrar no serviço.' },
      { src: '/projetos/alfa/tela-4-blog.webp', alt: 'Blog com o artigo principal em destaque.' },
      { src: '/projetos/alfa/tela-5-contato.webp', alt: 'Pedido de orçamento com rótulos sempre visíveis.' },
    ],
  },
  {
    id: 'campus',
    kind: 'campus',
    name: 'Portal do aluno',
    tag: 'Universidade',
    summary: 'Projeto de exemplo. Um painel que mostra primeiro o que vence hoje e deixa o restante do semestre a um toque de distância.',
    points: ['Aulas, prazos e notas reunidos na mesma tela.', 'Hierarquia definida pela urgência de cada tarefa.', 'Leitura confortável no celular, onde a maioria dos alunos consulta o portal.'],
  },
  {
    id: 'lobby',
    kind: 'lobby',
    name: 'Lobby de jogos',
    tag: 'Cassino',
    summary: 'Projeto de exemplo. Um catálogo grande que continua fácil de percorrer.',
    points: ['Busca e filtros por tipo de mesa.', 'Saldo separado de bônus.', 'Limites de jogo acessíveis em todas as telas.'],
  },
  {
    id: 'matricula',
    kind: 'matricula',
    name: 'Matrícula on-line',
    tag: 'Universidade',
    summary: 'Projeto de exemplo. Um formulário longo dividido em etapas curtas, que guarda o que a pessoa já preencheu.',
    points: ['Uma decisão por etapa.', 'Erros explicados ao lado do campo.', 'Retomada do ponto em que a pessoa parou.'],
  },
  {
    id: 'limites',
    kind: 'limites',
    name: 'Carteira e limites',
    tag: 'Cassino',
    summary: 'Projeto de exemplo. Depósitos, saques e limites pessoais explicados em linguagem direta.',
    points: ['Custos e prazos antes da confirmação.', 'Limite diário fácil de editar.', 'Pausa de conta sem labirinto.'],
  },
  {
    id: 'sistema',
    kind: 'sistema',
    name: 'Design system',
    tag: 'Sistema',
    summary: 'Projeto de exemplo. Componentes e tokens compartilhados entre produtos com marcas diferentes.',
    points: ['Um tema para cada marca.', 'Estados documentados.', 'Contraste conferido em cada par de cores.'],
  },
  {
    id: 'boletim',
    kind: 'boletim',
    name: 'App de notas',
    tag: 'Universidade',
    summary: 'Projeto de exemplo. O semestre inteiro em um gráfico simples, com a nota necessária para passar.',
    points: ['Resposta direta para “quanto eu preciso tirar?”.', 'Avisos configuráveis.', 'Funciona com texto ampliado.'],
  },
];

export const benefits = [
  { icon: 'route', text: 'Fluxos longos divididos em passos curtos.' },
  { icon: 'palette', text: 'Interfaces desenhadas sob medida para a sua marca.' },
  { icon: 'edit', text: 'Componentes prontos para o time de desenvolvimento.' },
] as const;

export const audiences = ['universidades', 'cassinos on-line', 'alunos', 'jogadores', 'professores', 'edtechs', 'times de produto'];

// PROVISÓRIO: troque pelos nomes dos seus clientes. Os 8 primeiros aparecem antes, os 8 seguintes entram ao girar.
export const clients = Array.from({ length: 16 }, (_, i) => `Cliente ${i + 1}`);

export const standards = [
  {
    label: 'Toque no iOS',
    value: 44,
    decimals: 0,
    unit: 'pt',
    text: 'É a área de toque que a Apple recomenda para um botão. Vale para o botão de saque do cassino e para o que entrega a prova na plataforma da faculdade.',
    source: 'Fonte: Apple, Human Interface Guidelines.',
  },
  {
    label: 'Toque no Android',
    value: 48,
    decimals: 0,
    unit: 'dp',
    text: 'É o alvo de toque recomendado no Android, mesmo quando o ícone desenhado na tela é bem menor do que isso.',
    source: 'Fonte: Google, Material Design.',
  },
  {
    label: 'Contraste',
    value: 4.5,
    decimals: 1,
    unit: ':1',
    text: 'É o contraste mínimo entre um texto comum e o fundo, para que mais gente leia.',
    source: 'Fonte: W3C, WCAG 2.2, critério 1.4.3.',
  },
];

export const problems = [
  { title: 'Informação demais', text: 'Tudo aparece com o mesmo peso e nada parece importante.' },
  { title: 'Regra escondida', text: 'A condição só aparece depois que a pessoa já decidiu.' },
  { title: 'Telas sem parentesco', text: 'Cada área do produto resolve o mesmo botão de um jeito.' },
  { title: 'Fluxo sem volta', text: 'Um erro no último passo faz a pessoa começar de novo.' },
];

export const comparison = {
  before: [
    'O suporte responde às mesmas perguntas.',
    'Cada tela nova começa do zero.',
    'O time discute gosto, sem critério.',
    'A acessibilidade fica para depois.',
    'As decisões dependem de quem fala mais alto na reunião.',
  ],
  after: [
    'A interface responde antes de a pessoa abrir um chamado.',
    'Telas novas partem de componentes já aprovados.',
    'As decisões se apoiam em testes e em diretrizes.',
    'Contraste, foco e toque chegam resolvidos ao código.',
    'O time inteiro sabe explicar o porquê de cada tela.',
  ],
};

// PROVISÓRIO: não publique antes de trocar por depoimentos reais e autorizados.
const sampleQuote =
  'Espaço para um depoimento real. Os melhores contam qual era o problema antes do projeto, o que mudou no produto depois da entrega e como foi trabalhar com você no dia a dia.';
export const testimonials = [
  {
    company: 'Cliente 1',
    person: 'Nome da pessoa',
    role: 'Empresa',
    quote: `${sampleQuote} Peça exemplos concretos, como uma dúvida que parou de chegar ao suporte ou uma tarefa que ficou mais rápida. Um texto com cerca de sete linhas preenche bem este espaço e ainda se lê em poucos segundos, sem cansar quem está conhecendo o seu trabalho.`,
  },
  {
    company: 'Cliente 2',
    person: 'Nome da pessoa',
    role: 'Empresa',
    quote:
      'Espaço para um depoimento real. Este fala da entrega: o que ficou pronto, como o time recebeu os arquivos e o que mudou para quem usa o produto. Peça para a pessoa citar uma tela ou uma tarefa específica, porque um exemplo convence mais do que um elogio.',
  },
  {
    company: 'Cliente 3',
    person: 'Nome da pessoa',
    role: 'Empresa',
    quote:
      'Espaço para um depoimento real. Este fala do processo: como foram as conversas, se os prazos ficaram claros e como as mudanças de rumo foram resolvidas. É o texto que ajuda quem ainda não sabe como é contratar um trabalho de design.',
  },
  {
    company: 'Cliente 4',
    person: 'Nome da pessoa',
    role: 'Empresa',
    quote: 'Espaço para um depoimento real. Este pode ser curto, com uma frase que resuma por que a pessoa indicaria o seu trabalho.',
  },
];

export const services = [
  { title: 'Entender', text: 'Pesquisa e testes de usabilidade para descobrir onde as pessoas travam no produto.' },
  { title: 'Organizar', text: 'Fluxos e arquitetura de informação para produtos com muitas regras e muitos perfis.' },
  { title: 'Desenhar', text: 'Interfaces para web, iOS e Android que seguem as convenções de cada plataforma.' },
  { title: 'Sistematizar', text: 'Design systems com tokens, componentes e documentação que o time consegue manter.' },
];

export const about = {
  // PROVISÓRIO: salve suas fotos em public/ e preencha `src`, por exemplo '/alex-1.jpg'.
  photos: Array.from({ length: 8 }, (_, i) => ({ src: '', caption: `Legenda da foto ${i + 1}` })),
  intro:
    'Desenho produtos digitais para universidades e para cassinos on-line. São duas áreas em que uma tela confusa custa caro: o aluno perde um prazo e o jogador perde dinheiro. Por isso cuido tanto da regra de negócio quanto do espaçamento, e só dou uma tela por pronta quando quem vai usar entende o que cada botão faz. Trabalho perto de produto e de desenvolvimento, do rascunho ao que vai ao ar.',
  facts: [
    { title: 'Educação:', text: 'portais do aluno, matrícula, notas e ambientes de aula, pensados para quem estuda, para quem ensina e para quem cuida da secretaria.' },
    { title: 'Cassino:', text: 'lobby, carteira e jogo responsável, com regras e limites visíveis antes de cada aposta.' },
    { title: 'Referências:', text: 'Apple Human Interface Guidelines, Material Design e Atlassian Design System, usadas como critério e adaptadas ao contexto de cada produto.' },
  ],
  // PROVISÓRIO: preencha com seus números reais.
  numbers: [
    { value: 0, label: ['anos na', 'área criativa'] },
    { value: 0, label: ['projetos', 'entregues'] },
    { value: 0, label: ['produtos', 'no ar'] },
  ],
};

export const strengths = [
  { icon: 'messages', title: 'Conversa direta', text: 'Você fala com quem desenha, do primeiro contato até a entrega, sem passar por intermediários nem repetir o contexto.' },
  { icon: 'list', title: 'Decisão explicada', text: 'Cada escolha chega com o motivo por trás dela, para o time poder discordar com base.' },
  { icon: 'key', title: 'Entrega que vira código', text: 'Medidas, estados e tokens chegam com os mesmos nomes que o desenvolvimento já usa.' },
  { icon: 'support', title: 'Apoio na implementação', text: 'Acompanho o desenvolvimento, tiro dúvidas e reviso as telas antes de irem ao ar.' },
] as const;

export const steps = [
  { title: 'Entender o problema', text: 'Converso com você e com quem usa o produto para saber o que precisa mudar.' },
  { title: 'Conteúdo e estrutura', text: 'Organizo as informações, a hierarquia das telas e o caminho entre elas.' },
  { title: 'Interface e protótipo', text: 'Transformo o fluxo aprovado em telas, estados e componentes.' },
  { title: 'Teste e acompanhamento', text: 'Testo com pessoas, corrijo e acompanho a entrega.' },
];

// PROVISÓRIO: confira se as respostas combinam com a forma como você trabalha.
export const faq = [
  { q: 'Quanto custa um projeto?', a: 'O valor depende da quantidade de fluxos, das plataformas e do que já existe pronto. Depois de uma conversa sobre o seu objetivo, envio uma proposta com escopo, prazo e investimento definidos. Se o orçamento for menor do que o escopo, sugiro começar pelo que mais atrapalha hoje.' },
  { q: 'Quanto tempo leva para desenhar um produto?', a: 'O prazo acompanha o escopo e o número de pessoas que precisam aprovar cada etapa. A proposta traz um calendário completo, para você saber quando cada parte chega e quando preciso da sua resposta para seguir.' },
  { q: 'Preciso ter os textos da interface prontos?', a: 'Não. Escrevo os textos junto com o desenho, porque os dois se resolvem ao mesmo tempo. Depois você revisa os termos que são próprios do seu negócio.' },
  { q: 'O projeto vai funcionar no celular?', a: 'Sim. Começo pela tela menor e confiro toque e leitura antes de ampliar.' },
  { q: 'Você trabalha com um design system pronto?', a: 'Sim. Começo pelo que o time já usa e só crio um componente novo quando nenhum dos existentes resolve o caso.' },
  { q: 'Como você trata jogo responsável em produtos de cassino?', a: 'Como requisito do produto, e não como rodapé. Limites, histórico e pausa de conta ficam fáceis de achar, com o mesmo cuidado visual de todo o restante.' },
  { q: 'O que acontece depois que o design é entregue?', a: 'Acompanho a implementação, tiro dúvidas do time e reviso o que foi ao ar. Se algo mudar no caminho, ajustamos os componentes juntos.' },
  { q: 'Posso contratar apenas uma das etapas?', a: 'Pode. Pesquisa, revisão de um fluxo ou criação de um design system podem ser contratados separadamente, com proposta própria.' },
];

export const aiPrompt = `Quem é ${person.name}, designer de UI e UX? Em que tipo de produto essa pessoa trabalha?`;
export const aiLinks: { icon: BrandName; label: string; href: string; copy?: boolean }[] = [
  { icon: 'perplexity', label: 'Perplexity', href: `https://www.perplexity.ai/search?q=${encodeURIComponent(aiPrompt)}` },
  { icon: 'claude', label: 'Claude', href: `https://claude.ai/new?q=${encodeURIComponent(aiPrompt)}` },
  { icon: 'gemini', label: 'Gemini', href: 'https://gemini.google.com/app', copy: true },
  { icon: 'google', label: 'Google', href: `https://www.google.com/search?q=${encodeURIComponent(aiPrompt)}` },
];
