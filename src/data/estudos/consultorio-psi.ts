import type { Study } from './tipos';

const img = '/projetos/consultorio-psi/estudo';

export const consultorioPsi: Study = {
  id: 'consultorio-psi',
  name: 'Consultório Psi',
  tag: 'Sistema de gestão',
  lead: 'O Consultório Psi é uma plataforma de gestão para clínicas de psicologia. Cada clínica contrata uma assinatura e usa o sistema no próprio consultório. Ele reúne agenda, pacientes, prontuário, financeiro, relatórios e treinamentos, e tem uma área própria para o paciente. O redesign deixou as telas mais calmas, deu um padrão único ao sistema e fez com que ele funcionasse bem no celular e no desktop.',
  facts: [
    { label: 'Meu papel', value: 'Design de UI e UX' },
    { label: 'Contexto', value: 'Meu último projeto na InfoJr UFBA. O sistema chegou a ser desenvolvido, e atuei apenas no design' },
    { label: 'Ano', value: 'Design original de 2023, redesign de 2026' },
    { label: 'Telas', value: 'Fora o antes e depois, são do redesign. Todos os nomes, valores e registros são fictícios' },
  ],
  cover: { src: `${img}/capa.webp`, w: 2400, h: 1350, alt: 'Notebook com a agenda e celular com a página inicial do Consultório Psi, sobre uma mesa clara, com parede verde ao fundo.' },
  highlight: { src: `${img}/7-design-system.webp`, w: 1800, h: 1580, alt: 'Grade com o logo, as cores, a tipografia, os botões, os cantos, as etiquetas, o calendário, as listas, os campos e os ícones.' },
  sections: [
    {
      id: 'problema',
      title: 'O problema',
      blocks: [
        { t: 'p', text: 'Na pesquisa do projeto, conversei pessoalmente com profissionais de todas as áreas da clínica, como psicologia, recepção, financeiro e RH.' },
        { t: 'p', text: 'O design de 2023 já cobria a rotina da clínica, mas pedia atenção demais. A revisão das telas encontrou quatro pontos:' },
        { t: 'ul', items: [
          '**Tudo tinha o mesmo peso:** a página inicial mostrava contadores, agenda, lembretes coloridos e aniversários ao mesmo tempo.',
          '**As ações eram difíceis de reconhecer:** cada paciente tinha cinco botões só com ícones, explicados por uma dica que aparece com o mouse e não funciona no toque.',
          '**Os formulários eram longos:** o cadastro de paciente tinha mais de 25 campos em uma página só.',
          '**O celular ficava apertado:** a agenda da semana espremia sete colunas em 360 px.',
        ] },
      ],
    },
    {
      id: 'antes-e-depois',
      title: 'Antes e depois',
      blocks: [
        { t: 'p', text: 'A página inicial agora responde primeiro a uma pergunta: quem é a próxima pessoa, quando e onde. Depois vêm as outras sessões do dia e o que falta resolver.' },
        { t: 'imagem', src: `${img}/2-antes-e-depois.webp`, w: 1800, h: 1730, alt: 'Página inicial do redesign, com uma pessoa em destaque, e página inicial de 2023, com contadores, agenda e lembretes.' },
        { t: 'tabela', legenda: 'Design de 2023 e redesign', head: ['Parte do sistema', '2023', 'Redesign'], rows: [
          ['Início', 'Contadores, agenda, lembretes e aniversários com o mesmo peso', 'Uma pessoa em destaque e duas listas iguais'],
          ['Cor da interface', 'Azul, que não existia no logo', 'Verde e azul-marinho da marca'],
          ['Lista de pacientes', 'Cinco ícones por linha', 'A linha inteira abre o paciente'],
          ['Perfil do paciente', 'Uma página de 2.700 px', 'Resumo fixo e quatro abas'],
          ['Novo paciente', 'Mais de 25 campos juntos', 'Três etapas, com nome e celular obrigatórios'],
          ['Nova sessão', 'Tudo em uma janela', 'Três passos: quem, como e quando'],
          ['Área do paciente', 'Repetia o menu da clínica', 'Só o que é do paciente'],
        ] },
      ],
    },
    {
      id: 'dois-inicios',
      title: 'Um início para a recepção e outro para quem atende',
      blocks: [
        { t: 'p', text: 'A recepção vê as próximas consultas de toda a clínica, com o nome de quem vai atender. A psicóloga vê apenas as suas. As duas podem criar lembretes.' },
        { t: 'imagem', src: `${img}/8-dois-publicos.webp`, w: 1800, h: 1730, alt: 'Página inicial da recepção, com as próximas consultas da clínica e os lembretes, e página inicial da psicóloga, só com as consultas dela.' },
      ],
    },
    {
      id: 'historico',
      title: 'Um só histórico, escrito por toda a equipe',
      blocks: [
        { t: 'p', text: 'A clínica reúne várias especialidades. Psicóloga, psiquiatra e nutricionista registram no mesmo histórico, com o nome de quem escreveu, e só quem escreveu pode editar. Ao lado ficam os profissionais que acompanham o paciente e uma pessoa de confiança para avisar em situação de risco.' },
        { t: 'imagem', src: `${img}/9-historico.webp`, w: 1800, h: 1378, alt: 'Página de uma paciente, com registros da psicóloga, da psiquiatra e do nutricionista, os profissionais que a acompanham e o contato de confiança.' },
      ],
    },
    {
      id: 'gestao',
      title: 'A gestão da clínica inteira no mesmo lugar',
      blocks: [
        { t: 'p', text: 'Equipe, pacientes, recepção e financeiro ficam no mesmo sistema. Quando o pagamento é por Pix, o comprovante é anexado ao registro. Uma área de treinamentos, com aulas curtas em vídeo, ajuda cada pessoa a aprender a usar a plataforma.' },
        { t: 'imagem', src: `${img}/10-gestao.webp`, w: 1800, h: 2392, alt: 'Telas da equipe, do financeiro com o comprovante do Pix anexado e de uma aula em vídeo.' },
      ],
    },
    {
      id: 'decisoes',
      title: 'Decisões',
      blocks: [
        { t: 'h3', text: '1. Calma antes de tudo' },
        { t: 'p', text: 'Entre um atendimento e outro, sobram poucos minutos. Por isso, o Início tem um só destaque, e as pendências usam sempre a mesma linha. A cor aparece quando algo pede atenção, como uma sessão sem confirmação. O que está em ordem fica neutro.' },
        { t: 'h3', text: '2. Um prontuário para documentar de verdade' },
        { t: 'p', text: 'Título e descrição não bastam para contar a história de um paciente. Os campos seguem a Resolução CFP 1/2009, com demanda, evolução e encerramento, e mudam conforme o tipo de registro. O rascunho se salva sozinho e os registros anteriores ficam ao lado de quem escreve.' },
        { t: 'p', text: 'O que a pessoa atendida pode ler fica separado do que é reservado ao psicólogo. Um registro concluído pode ser alterado, e a versão anterior continua guardada, com a data.' },
        { t: 'imagem', src: `${img}/3-notebook.webp`, w: 1800, h: 1469, alt: 'Notebook com a tela de registro do prontuário, com os campos da sessão e os registros anteriores ao lado.' },
        { t: 'h3', text: '3. Uma agenda para cada tamanho de tela' },
        { t: 'p', text: 'No desktop, o dia aparece ao lado do calendário do mês, com o que falta confirmar e os horários livres. No celular, a semana vira uma lista por dia. Quando uma sessão que se repete encontra datas ocupadas, o sistema mostra quais são e marca as outras.' },
        { t: 'h3', text: '4. Cada mudança com o cuidado que merece' },
        { t: 'p', text: 'Nas configurações, a edição abre em uma janela, sem deslocar a página. Trocar o e-mail pede um código enviado ao novo endereço. O registro profissional só pode ser alterado por quem administra o sistema.' },
        { t: 'h3', text: '5. Cada pessoa vê o que é dela' },
        { t: 'p', text: 'A história clínica saiu de perto dos pagamentos, para não expor o relato a quem só cuida da cobrança. As iniciais substituem a foto do paciente. Na área do paciente, ficam apenas a próxima sessão, as receitas, os exames e os pagamentos.' },
      ],
    },
    {
      id: 'tamanhos',
      title: 'Do desktop ao celular',
      blocks: [
        { t: 'p', text: 'No desktop, uma barra lateral leva a todas as áreas e pode ser recolhida.' },
        { t: 'imagem', src: `${img}/4-telas-do-desktop.webp`, w: 1800, h: 1950, alt: 'Seis telas do desktop: agenda da semana, financeiro, paciente, lista de pacientes, treinamentos e configurações.' },
        { t: 'p', text: 'No celular, a barra lateral vira uma barra inferior, com as quatro áreas mais usadas e o menu. O botão de nova sessão continua sempre à vista.' },
        { t: 'imagem', src: `${img}/5-celulares.webp`, w: 1800, h: 1612, alt: 'Três celulares com a agenda, o início e o registro do prontuário.' },
        { t: 'p', text: 'Tabelas viram blocos com os rótulos à vista, e as janelas sobem a partir da base da tela, perto do polegar.' },
        { t: 'imagem', src: `${img}/6-telas-do-celular.webp`, w: 1800, h: 1950, alt: 'Telas do sistema no celular, organizadas em quatro colunas.' },
      ],
    },
    {
      id: 'conferencia',
      title: 'Como foi conferido',
      blocks: [
        { t: 'p', text: 'As telas do redesign foram montadas em código e conferidas em quatro larguras, de 390 a 1.440 px. O verificador automático axe-core não encontrou violações dos níveis A e AA da WCAG em 390 e 1.440 px.' },
      ],
    },
  ],
};
