/**
 * Todo o conteúdo do site fica aqui.
 * Itens marcados com PROVISÓRIO precisam ser trocados pelos seus dados reais.
 */

export const person = {
  name: 'Alex Shyjada',
  role: 'Designer de UI e UX',
  // PROVISÓRIO: coloque 'https://wa.me/55DDDNUMERO' e seu e-mail.
  whatsapp: '',
  email: '',
  social: [
    { label: 'GitHub', note: 'Código', href: 'https://github.com/AlexShyjada' },
    // PROVISÓRIO: preencha os endereços.
    { label: 'LinkedIn', note: 'Trajetória', href: '' },
    { label: 'Behance', note: 'Projetos', href: '' },
    { label: 'Dribbble', note: 'Telas', href: '' },
  ],
};

/** Para onde vão os botões de contato: WhatsApp, depois e-mail, depois o rodapé. */
export const contactHref =
  person.whatsapp || (person.email ? `mailto:${person.email}` : '#contato');

export const nav = [
  { label: 'Projetos', href: '#projetos' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Processo', href: '#processo' },
];

export type ScreenKind = 'campus' | 'lobby' | 'matricula' | 'limites' | 'sistema' | 'boletim';

// PROVISÓRIO: projetos de exemplo, com telas desenhadas em código.
// Para usar uma imagem sua, salve em public/ e preencha `image` com '/arquivo.jpg'.
export const cases: {
  kind: ScreenKind;
  name: string;
  tag: string;
  summary: string;
  points: string[];
  image?: string;
}[] = [
  {
    kind: 'campus',
    name: 'Portal do aluno',
    tag: 'Universidade',
    summary: 'Projeto de exemplo. Um painel que mostra primeiro o que vence hoje e deixa o restante a um toque.',
    points: ['Aulas, prazos e notas na mesma tela.', 'Hierarquia por urgência.', 'Leitura confortável no celular.'],
  },
  {
    kind: 'lobby',
    name: 'Lobby de jogos',
    tag: 'Cassino',
    summary: 'Projeto de exemplo. Um catálogo grande que continua fácil de percorrer, com regras e saldo sempre à vista.',
    points: ['Busca e filtros por tipo de mesa.', 'Saldo separado de bônus.', 'Limites de jogo acessíveis em toda tela.'],
  },
  {
    kind: 'matricula',
    name: 'Matrícula on-line',
    tag: 'Universidade',
    summary: 'Projeto de exemplo. Um formulário longo dividido em etapas curtas, que salva o que já foi preenchido.',
    points: ['Uma decisão por etapa.', 'Erros explicados ao lado do campo.', 'Retomada de onde a pessoa parou.'],
  },
  {
    kind: 'limites',
    name: 'Carteira e limites',
    tag: 'Cassino',
    summary: 'Projeto de exemplo. Depósitos, saques e limites pessoais explicados em linguagem direta.',
    points: ['Custos e prazos antes da confirmação.', 'Limite diário editável.', 'Pausa de conta sem labirinto.'],
  },
  {
    kind: 'sistema',
    name: 'Design system',
    tag: 'Sistema',
    summary: 'Projeto de exemplo. Componentes e tokens compartilhados entre produtos com marcas diferentes.',
    points: ['Temas por marca.', 'Estados documentados.', 'Contraste conferido em cada par de cores.'],
  },
  {
    kind: 'boletim',
    name: 'App de notas',
    tag: 'Universidade',
    summary: 'Projeto de exemplo. O semestre inteiro em um gráfico simples, com a média necessária para passar.',
    points: ['Resposta direta para “quanto eu preciso tirar?”.', 'Avisos configuráveis.', 'Funciona com texto ampliado.'],
  },
];

export const benefits = [
  { icon: 'route', text: 'Fluxos longos divididos em passos que cabem na cabeça.' },
  { icon: 'components', text: 'Componentes prontos para o time de desenvolvimento.' },
  { icon: 'accessibility', text: 'Acessibilidade tratada desde o primeiro rascunho.' },
] as const;

export const audiences = ['universidades', 'alunos', 'professores', 'cassinos on-line', 'jogadores', 'times de produto'];

// PROVISÓRIO: troque pelos nomes dos seus clientes, ou por logos em public/.
export const clients = Array.from({ length: 8 }, (_, i) => `Cliente ${i + 1}`);

export const manifesto = [
  'Ninguém abre um sistema para admirar a tela.',
  'O aluno quer saber a nota.',
  'O jogador quer saber o saldo.',
  'Os dois têm pressa.',
  'Os dois merecem uma resposta clara.',
  'O seu produto responde na primeira visita?',
];

export const manifestoReply = [
  'Trabalho com dois mundos que parecem distantes. Uma plataforma universitária e um cassino on-line lidam com regras densas, dinheiro, prazos e gente com pouco tempo.',
  'Nos dois, o meu trabalho é o mesmo: colocar a informação certa na frente, explicar a regra antes da decisão e não esconder a saída.',
];

export const standards = [
  {
    label: 'Toque no iOS',
    value: 44,
    decimals: 0,
    unit: 'pt',
    text: 'É a área de toque que a Apple recomenda para um botão. Vale para o botão de saque e para o de entregar a prova.',
    source: 'Apple, Human Interface Guidelines.',
  },
  {
    label: 'Toque no Android',
    value: 48,
    decimals: 0,
    unit: 'dp',
    text: 'É o alvo de toque recomendado, mesmo quando o ícone desenhado é menor do que isso.',
    source: 'Google, Material Design.',
  },
  {
    label: 'Contraste',
    value: 4.5,
    decimals: 1,
    unit: ':1',
    text: 'É o contraste mínimo entre texto comum e fundo para a leitura funcionar também com baixa visão.',
    source: 'W3C, WCAG 2.2, critério 1.4.3.',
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
    'O suporte responde sempre as mesmas perguntas.',
    'Cada tela nova começa do zero.',
    'O time discute gosto, sem critério.',
    'A acessibilidade fica para depois.',
  ],
  after: [
    'A interface responde antes de o suporte ser chamado.',
    'Telas novas saem de peças que já existem.',
    'As decisões partem de teste e de diretriz.',
    'Contraste, foco e toque já entram resolvidos.',
  ],
};

// PROVISÓRIO: não publique antes de trocar por depoimentos reais e autorizados.
export const testimonials = Array.from({ length: 4 }, (_, i) => ({
  company: `Cliente ${i + 1}`,
  person: 'Nome da pessoa',
  role: 'Cargo, empresa',
  quote:
    'Espaço para um depoimento real. Os melhores contam qual era o problema, o que mudou no produto e como foi trabalhar com você.',
}));

export const services: { title: string; text: string; kind: ScreenKind; path: string; note: string; items: string[] }[] = [
  {
    title: 'Entender',
    text: 'Pesquisa e testes de usabilidade para descobrir onde as pessoas travam e por quê.',
    kind: 'boletim',
    path: 'pesquisa',
    note: 'O que você recebe',
    items: ['Roteiro', 'Entrevistas', 'Achados'],
  },
  {
    title: 'Organizar',
    text: 'Fluxos e arquitetura de informação para produtos com muitas regras e muitos perfis.',
    kind: 'matricula',
    path: 'fluxos',
    note: 'O que você recebe',
    items: ['Mapa', 'Fluxos', 'Protótipo'],
  },
  {
    title: 'Desenhar',
    text: 'Interfaces completas para web, iOS e Android, seguindo as convenções de cada plataforma.',
    kind: 'lobby',
    path: 'interface',
    note: 'O que você recebe',
    items: ['Telas', 'Estados', 'Entrega'],
  },
  {
    title: 'Sistematizar',
    text: 'Design systems com tokens, componentes e documentação que o time consegue manter.',
    kind: 'sistema',
    path: 'design-system',
    note: 'O que você recebe',
    items: ['Tokens', 'Biblioteca', 'Guia'],
  },
];

export const about = {
  // PROVISÓRIO: salve suas fotos em public/ e liste em `photos`, por exemplo ['/alex-1.jpg'].
  photos: [] as string[],
  intro:
    'Desenho produtos digitais para universidades e para cassinos on-line. São áreas em que uma tela confusa custa caro, então cuido tanto da regra de negócio quanto do espaçamento.',
  facts: [
    { title: 'Educação', text: 'portais, matrícula, notas e ambientes de aula para quem estuda e para quem ensina.' },
    { title: 'Cassino', text: 'lobby, carteira e jogo responsável, com regras visíveis antes da aposta.' },
    { title: 'Referências', text: 'Apple Human Interface Guidelines, Material Design e Atlassian Design System.' },
  ],
  // PROVISÓRIO: preencha com seus números reais.
  numbers: [
    { value: '00', label: 'anos de\nexperiência' },
    { value: '00', label: 'projetos\nentregues' },
    { value: '00', label: 'produtos\nno ar' },
  ],
};

export const strengths = [
  { icon: 'messages', title: 'Conversa direta', text: 'Você fala com quem desenha, do primeiro contato até a entrega.' },
  { icon: 'list', title: 'Decisão explicada', text: 'Cada escolha chega com o motivo, para o time poder discordar com base.' },
  { icon: 'components', title: 'Entrega que vira código', text: 'Medidas, estados e tokens com os nomes que o desenvolvimento usa.' },
  { icon: 'accessibility', title: 'Acesso para todos', text: 'Teclado, leitor de tela e texto ampliado fazem parte do escopo.' },
] as const;

export const steps = [
  { title: 'Entender o problema', text: 'Conversamos sobre o produto, quem usa e o que precisa mudar. Saio com perguntas e hipóteses.' },
  { title: 'Desenhar o caminho', text: 'Organizo o fluxo em baixa fidelidade para errar rápido e barato.' },
  { title: 'Construir a interface', text: 'Transformo o fluxo aprovado em telas, estados e componentes.' },
  { title: 'Testar e entregar', text: 'Testo com pessoas, corrijo o que travou e acompanho o desenvolvimento.' },
];

// PROVISÓRIO: confira se as respostas combinam com a forma como você trabalha.
export const faq = [
  { q: 'Quanto custa um projeto?', a: 'Depende do número de fluxos, das plataformas e do que já existe. Depois da primeira conversa você recebe uma proposta com escopo, prazo e valor.' },
  { q: 'Quanto tempo leva?', a: 'O prazo acompanha o escopo. A proposta traz um calendário por etapa, para você saber quando cada parte chega.' },
  { q: 'Você trabalha com um design system que já existe?', a: 'Sim. Começo pelo que o time já usa e só crio peças novas quando nenhuma resolve o caso.' },
  { q: 'Você também escreve o código?', a: 'A entrega principal é o design, com especificação e tokens. Se o projeto precisar de código, combinamos isso no escopo.' },
  { q: 'Como você trata jogo responsável?', a: 'Como requisito do produto. Limites, histórico e pausa de conta ficam fáceis de achar, com o mesmo cuidado visual do restante.' },
  { q: 'O que acontece depois da entrega?', a: 'Acompanho a implementação, tiro dúvidas do time e reviso o que foi ao ar.' },
];
