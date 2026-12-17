export const profile = {
  name: 'Eduardo Adriano dos Santos',
  role: 'Engenheiro de Software Pleno & Desenvolvedor Full-Stack',
  location: 'São Paulo - SP',
  email: 'eduardo.santos.itpro@gmail.com',
  phone: '(13) 92000-6405',
  summary:
    'Engenheiro de Software Pleno e Desenvolvedor Full-Stack, construindo software de ponta a ponta — do back-end à interface — com IA aplicada. Experiência consolidada na arquitetura de ecossistemas financeiros e aplicações web de alta performance, com engenharia de APIs RESTful em NestJS, Node.js e TypeORM, aliada ao desenvolvimento de interfaces dinâmicas em React e Next.js com TypeScript. Pós-graduando em Engenharia de Inteligência Artificial Aplicada.',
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
      'NestJS, Node.js e TypeORM com PostgreSQL. Criptografia, autenticação por tokens, LGPD e segurança de aplicações em rotas críticas.',
  },
  {
    title: 'Frontend & UX',
    description:
      'Interfaces dinâmicas com React, Next.js e TypeScript. TanStack Query/Table para gestão de estado e dados em tempo real.',
  },
  {
    title: 'IA Aplicada',
    description:
      'Prompt engineering, automação com LLMs e agentes de IA integrados ao fluxo de desenvolvimento para acelerar entregas e qualidade de código.',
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
    period: 'Mar 2025 - Presente',
    points: [
      'Arquitetura e engenharia backend de plataforma financeira de alta performance com NestJS, TypeORM e PostgreSQL.',
      'Desenvolvimento de checkout personalizado com validação internacional (CPF/Passaporte), parcelamento com juros e motor de comissões (afiliados/coprodução).',
      'Camadas de segurança com criptografia e autenticação por tokens em rotas críticas, incluindo fluxos de primeiro acesso e recuperação de senha.',
      'Front-end do painel administrativo com Next.js, React, TanStack Table e TanStack Query.',
      'Testes automatizados com Vitest e Jest, garantindo cobertura e confiabilidade nas entregas.',
    ],
  },
  {
    company: 'PC Com',
    role: 'Desenvolvedor Full-Stack Júnior',
    period: '2024 - 2025',
    points: [
      'Sistema de agendamento de voos panorâmicos com módulo de reservas online e integração com múltiplos gateways de pagamento.',
      'API REST para sistema de PDV com controle transacional de estoque em tempo real e emissão automatizada de NF-e.',
      'Solução de Business Intelligence para indústria alimentícia, elevando em 30% a assertividade das projeções de demanda.',
    ],
  },
  {
    company: 'ETEC Doutora Ruth Cardoso',
    role: 'Desenvolvedor Back-end',
    period: 'Mai 2023 - Nov 2023',
    points: [
      'Reformulação do portal institucional com Strapi (Headless CMS) e Docker para padronização de ambientes.',
      'Otimização de performance com melhoria de 40% no tempo de resposta da plataforma.',
      'Atuação em equipe multidisciplinar com metodologia ágil Scrum.',
    ],
  },
]

export const projects = [
  {
    name: 'Doação Segura',
    period: '2024',
    role: 'Projeto autoral - Desenvolvedor Full-Stack',
    description:
      'Plataforma de arrecadação emergencial com dashboard analítico público que fornece métricas operacionais e publicação de gastos auditados em tempo real.',
  },
  {
    name: 'Associação Renascer - Gleba 2',
    period: 'Jan 2026',
    role: 'Educador Digital Voluntário',
    description:
      'Capacitação de jovens e adultos em lógica computacional e ferramentas digitais, com dinâmicas de gamificação e Scrum para acelerar o aprendizado.',
    image: 'renascer-gleba-2.webp',
    link: '/projetos/renascer-gleba-2',
  },
]

export const education = [
  {
    course: 'Pós-graduação em Engenharia de Inteligência Artificial Aplicada',
    institution: 'UNIPDS',
    period: 'Em andamento',
  },
  {
    course: 'Superior de Tecnologia em Análise e Desenvolvimento de Sistemas',
    institution: 'Universidade Santa Cecília (Unisanta)',
    period: 'Conclusão 12/2026',
  },
  {
    course: 'Técnico em Desenvolvimento de Sistemas',
    institution: 'ETEC Ruth Cardoso',
    period: '07/2021',
  },
  {
    course: 'Ensino Médio Integrado ao Técnico em Eventos',
    institution: 'Instituto Federal de São Paulo (IFSP) - Campus Cubatão',
    period: '12/2023',
  },
]

export const skills = {
  'Linguagens': ['TypeScript', 'JavaScript', 'HTML5', 'CSS3'],
  'Backend': ['Node.js', 'NestJS', 'TypeORM', 'REST APIs'],
  'Frontend': ['React', 'Next.js', 'TanStack Query', 'TanStack Table'],
  'Banco de Dados & Infra': ['PostgreSQL', 'MySQL', 'Docker', 'AWS', 'Git', 'GitHub Actions'],
  'IA Aplicada': ['Prompt Engineering', 'Agentes de IA', 'Automação com LLMs'],
  'Testes': ['Vitest', 'Jest'],
}

export const languages = [
  { name: 'Português', level: 'Nativo' },
  { name: 'Inglês', level: 'Técnico' },
]
