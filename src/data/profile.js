export const profile = {
  name: 'Eduardo Adriano dos Santos',
  role: 'Engenheiro de Software Pleno & Desenvolvedor Full-Stack',
  location: 'São Paulo - SP',
  email: 'eduardo.santos.itpro@gmail.com',
  phone: '(13) 92000-6405',
  summary:
    'Engenheiro de Software Pleno e Desenvolvedor Full-Stack com experiência em produto financeiro: checkout, integração de pagamentos, recorrência, comissões e painéis administrativos. No back-end, trabalho com Node.js, NestJS, TypeORM e PostgreSQL em APIs REST. No front-end, uso React, Next.js e TypeScript. Atuo com segurança de aplicações, LGPD e testes automatizados. Curso pós-graduação em Engenharia de Inteligência Artificial Aplicada e uso IA generativa, LLMs e agentes de IA no desenvolvimento, sempre com revisão humana.',
}

export const competencies = [
  {
    title: 'Engenharia de Software',
    description:
      'Arquitetura Full-Stack, design de APIs escaláveis e governança do ciclo de vida de software com foco em qualidade e testes automatizados.',
  },
  {
    title: 'Backend & Segurança',
    description:
      'NestJS, Node.js e TypeORM com PostgreSQL. Criptografia, autenticação por tokens, LGPD, KYC e segurança de aplicações em rotas críticas.',
  },
  {
    title: 'Frontend & UX',
    description:
      'Interfaces dinâmicas com React, Next.js e TypeScript. React Query, Zod e ShadcnUI para gestão de estado, validação e componentes.',
  },
  {
    title: 'IA Aplicada',
    description:
      'IA generativa, LLMs, agentes de IA e engenharia de prompts integrados ao fluxo de desenvolvimento, sempre com revisão humana.',
  },
  {
    title: 'Fintech & Integrações',
    description:
      'Checkout de pagamentos, integração com gateways, recorrência, faturamento e motores de comissionamento em plataformas financeiras.',
  },
]

export const experience = [
  {
    company: 'Bilion',
    role: 'Engenheiro de Software Pleno',
    period: '09/2026 – Atual',
    location: 'Remoto',
    points: [
      'Integração de pagamentos com confirmação de eventos na origem e proteção contra processamento duplicado.',
      'Rotina automática de reconciliação de pedidos parados.',
      'Autenticação reforçada (hash de senhas e limite de tentativas) e controle de acesso com permissões negadas por padrão em toda a API, com trilha de auditoria.',
      'Verificação de identidade (KYC) antes de vender, se afiliar ou coproduzir.',
      'Painéis administrativos de financeiro, afiliados e integrações, e monitoramento de checkout com alertas.',
    ],
  },
  {
    company: 'Bilion',
    role: 'Engenheiro de Software Júnior',
    period: '10/2025 – 08/2026',
    location: 'Remoto',
    points: [
      'Painel do produtor com produtos, ofertas, cupons, order bump e área de membros, incluindo a versão mobile em mais de 15 telas.',
      'Juros no parcelamento, cobrança recorrente e relatório de inadimplentes.',
      'Login sem senha por código enviado ao e-mail e comprovante de reembolso em PDF gerado no servidor.',
      'Revisão de mais de 35 e-mails transacionais e remoção de dados pessoais dos logs, em adequação à LGPD.',
    ],
  },
  {
    company: 'PC Com Soluções em T.I.',
    role: 'Engenheiro de Software Júnior',
    period: '02/2024 – 04/2025',
    location: 'Santos - SP',
    points: [
      'Sistema de agendamento de voos panorâmicos com reservas online e integração com gateways de pagamento.',
      'API REST de ponto de venda (PDV) com controle de estoque em tempo real e emissão de NF-e.',
      'Dashboard de Business Intelligence (BI) que aumentou em 30% a assertividade da previsão de demanda de uma indústria alimentícia.',
    ],
  },
]

export const projects = [
  {
    name: 'Associação Renascer - Gleba 2',
    period: '03/2026 – Atual',
    role: 'Instrutor de letramento digital (voluntário)',
    description:
      'Cursos de capacitação digital para adultos (e-mail, editor de texto, planilhas e design básico) e crianças (lógica de programação em blocos). Material didático produzido com apoio de IA generativa.',
    image: 'renascer-gleba-2.webp',
    link: '/projetos/renascer-gleba-2',
  },
  {
    name: 'ETEC Doutora Ruth Cardoso',
    period: '05/2023 – 11/2023',
    role: 'Desenvolvedor Back-end (voluntário)',
    description:
      'Primeira versão do site oficial da escola, com Strapi (Headless CMS) e Docker. Otimizações que melhoraram em 40% o tempo de resposta da plataforma.',
  },
  {
    name: 'Doação Segura',
    period: '2024',
    role: 'Desenvolvedor Full-Stack (projeto autoral)',
    description:
      'Plataforma de arrecadação emergencial em PHP e MySQL, com dashboard público de gastos auditados em tempo real.',
  },
]

export const education = [
  {
    course: 'Pós-graduação em Engenharia de Inteligência Artificial Aplicada',
    institution: 'UNIPDS',
    period: '08/2026 – 08/2027 (em andamento)',
  },
  {
    course: 'Tecnologia em Análise e Desenvolvimento de Sistemas',
    institution: 'Universidade Santa Cecília (Unisanta)',
    period: '06/2024 – 12/2026',
  },
  {
    course: 'Técnico em Desenvolvimento de Sistemas',
    institution: 'ETEC Doutora Ruth Cardoso',
    period: '01/2020 – 07/2021',
  },
  {
    course: 'Ensino Médio Integrado ao Técnico em Eventos',
    institution: 'IFSP, Campus Cubatão',
    period: '01/2020 – 12/2023',
  },
]

export const skills = {
  'Linguagens': ['TypeScript', 'JavaScript', 'SQL'],
  'Marcação & Estilo': ['HTML', 'CSS'],
  'Backend': ['Node.js', 'NestJS', 'Express', 'REST APIs', 'TypeORM'],
  'Frontend': ['React', 'Next.js', 'React Query', 'Zod', 'ShadcnUI'],
  'Banco de Dados & Infra': ['PostgreSQL', 'MySQL', 'Docker', 'AWS', 'Git', 'GitHub'],
  'IA Aplicada': ['IA generativa', 'LLMs', 'Agentes de IA', 'Engenharia de prompts'],
  'Segurança': ['Segurança de aplicações', 'LGPD', 'KYC'],
  'Testes': ['Jest', 'Vitest'],
  'Metodologias': ['Scrum', 'Kanban'],
}

export const languages = [
  { name: 'Português', level: 'Nativo' },
  { name: 'Inglês', level: 'Técnico (leitura de documentação)' },
  { name: 'Espanhol', level: 'Básico' },
]
