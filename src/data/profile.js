export const profile = {
  name: 'Eduardo Adriano dos Santos',
  role: 'Engenheiro de Software & Desenvolvedor Full-Stack',
  location: 'São Paulo - SP',
  email: 'eduardo.santos.itpro@gmail.com',
  phone: '(13) 92000-6405',
  summary:
    'Engenheiro de Software e Desenvolvedor Full-Stack com trajetória consolidada na arquitetura de ecossistemas financeiros e aplicações web de alta performance. Experiente na engenharia de APIs RESTful utilizando NestJS, Node.js e PHP, aliada ao desenvolvimento de interfaces dinâmicas em React e Next.js. Profissional focado em escalabilidade e governança técnica, aplicando rigorosamente as cerimônias do Scrum para converter requisitos complexos em soluções tecnológicas de alto impacto.',
}

export const competencies = [
  {
    title: 'Engenharia de Software',
    description:
      'Arquitetura Full-Stack, design de APIs escaláveis e governança do ciclo de vida de software.',
  },
  {
    title: 'Backend & Segurança',
    description:
      'Domínio em NestJS, Node.js e PHP, com foco em criptografia, tokens de autenticação e persistência via ORM.',
  },
  {
    title: 'Frontend & UX',
    description:
      'Engenharia de interfaces dinâmicas com React e Next.js, utilizando TypeScript, ShadcnUI e gestão rigorosa de estados.',
  },
  {
    title: 'Dados & Analytics',
    description:
      'Implementação de soluções de Business Intelligence, modelagem relacional de dados e otimização de performance transacional.',
  },
  {
    title: 'Fintech & Integrações',
    description:
      'Desenvolvimento de checkout, integração de gateways de pagamento e motores complexos para faturamento e comissionamento.',
  },
]

export const experience = [
  {
    company: 'Bilion',
    role: 'Desenvolvedor Full-Stack',
    period: '2025',
    points: [
      'Atuação na arquitetura técnica e engenharia backend de uma plataforma financeira e de infoprodutos focada em alta performance e escalabilidade.',
      'Mapeamento de endpoints com NestJS e TypeORM, aprimorando rotas de requisições, paginação e persistência em banco de dados.',
      'Camadas de segurança com criptografia e autenticação por tokens em rotas críticas, tratando fluxos de primeiro acesso e recuperação de senha via AuthStore.',
      'Checkout personalizado com validação dinâmica internacional (CPF/Passaporte), parcelamento complexo com juros e motor de relatórios de comissões (afiliados/coprodução).',
    ],
  },
  {
    company: 'PC Com',
    role: 'Desenvolvedor Full-Stack Júnior',
    period: '2024 - 2025',
    points: [
      'Engenharia de ponta a ponta de sistema de agendamento de voos panorâmicos, com módulo de reservas online e integração com múltiplos gateways de pagamento.',
      'API REST para sistema de PDV com controle transacional de estoque em tempo real e emissão automatizada de NF-e.',
      'Solução customizada de Business Intelligence para indústria alimentícia, elevando em 30% a assertividade das projeções de demanda.',
    ],
  },
  {
    company: 'ETEC Doutora Ruth Cardoso',
    role: 'Desenvolvedor Back-end',
    period: 'Mai 2023 - Nov 2023',
    points: [
      'Reformulação completa do portal institucional com Strapi (Headless CMS) e Docker para padronização de ambientes.',
      'Otimização de performance com melhoria de 40% no tempo de resposta da plataforma.',
      'Atuação em equipe multidisciplinar seguindo as cerimônias e práticas da metodologia ágil Scrum.',
    ],
  },
]

export const projects = [
  {
    name: 'Doação Segura',
    period: '2024',
    role: 'Projeto autoral - Desenvolvedor Full-Stack',
    description:
      'Plataforma de arrecadação emergencial utilizando PHP e MySQL, com dashboard analítico público que fornece métricas operacionais e publicação de gastos auditados em tempo real.',
  },
  {
    name: 'Associação Renascer - Gleba 2',
    period: 'Jan 2026',
    role: 'Educador Digital Voluntário',
    description:
      'Facilitação e capacitação técnica de jovens e adultos em lógica computacional e ferramentas digitais, com dinâmicas de gamificação e Scrum para acelerar o aprendizado.',
    image: 'renascer-gleba-2.webp',
    link: '/projetos/renascer-gleba-2',
  },
]

export const education = [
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
  'Linguagens & Frameworks': [
    'JavaScript',
    'TypeScript',
    'React',
    'Next.js',
    'Node.js',
    'NestJS',
    'PHP',
    'C#',
    'Express',
    'jQuery',
  ],
  'Bancos de Dados & ORM': ['MySQL', 'PostgreSQL', 'TypeORM', 'Xano', 'MER'],
  'Infraestrutura & Ferramentas': [
    'AWS',
    'Docker',
    'Git',
    'GitHub',
    'ClickUp',
    'Strapi',
    'ShadcnUI',
    'Zod',
    'React Query',
  ],
  'Notificações & CRM': ['Brevo', 'ActiveCampaign'],
  Metodologias: ['Scrum', 'Kanban'],
}

export const languages = [
  { name: 'Português', level: 'Nativo' },
  { name: 'Inglês', level: 'Técnico' },
  { name: 'Espanhol', level: 'Básico' },
]
