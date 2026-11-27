// import portfolioImage from '@/assets/imgProjetos/projeto5.png';
// import medicalImage from '@/assets/imgProjetos/projeto6.png';
// import pokemonImage from '@/assets/imgProjetos/projeto7.png';
// import medicationImage from '@/assets/imgProjetos/projeto8.png';
// import membersImage from '@/assets/imgProjetos/projeto1.png';
// import catalogImage from '@/assets/imgProjetos/projeto2.jpeg';
// import memoryGameImage from '@/assets/imgProjetos/projeto3.png';
// import managementImage from '@/assets/imgProjetos/projeto4.png';
// import type { Project, ProjectCategory } from '@/types/portfolio';

// export const projectCategories: Array<'Todos' | ProjectCategory> = [
//   'Todos',
//   'Full Stack',
//   'Front-end',
//   'Back-end',
//   'Sistemas',
//   'Acadêmicos',
//   'Mobile',
// ];

// export const projects: Project[] = [
//   {
//     id: 'gestao-medica',
//     title: 'Gestão Médica Municipal',
//     summary:
//       'Plataforma de saúde municipal que conecta regulação, atendimento, prontuário integrado e retorno clínico em uma única jornada.',
//     description:
//       'O SGMM evoluiu de uma solução concentrada em cadastro e regulação para uma plataforma que acompanha toda a linha assistencial. O mesmo atendimento preserva os vínculos entre paciente, município, instituto, profissional, agenda, prontuário, documentos e conclusão clínica, incluindo operação itinerante em locais com conectividade limitada.',
//     image: medicalImage,
//     imageAlt: 'Dashboard institucional do Sistema de Gestão Médica Municipal',
//     technologies: [
//       'Next.js',
//       'Node.js',
//       'Express.js',
//       'TypeScript',
//       'Prisma ORM',
//       'DigitalOcean Spaces',
//     ],
//     categories: ['Full Stack', 'Sistemas'],
//     status: 'Privado',
//     featured: true,
//     primary: true,
//     highlights: [
//       'Regulação, autorização e agenda integradas',
//       'Prontuário clínico e contrarreferência',
//       'Documentos, PDFs e assinaturas',
//       'Atendimento itinerante offline',
//       'Sincronização segura sem duplicidade',
//       'Relatórios, auditoria e governança',
//     ],
//   },
//   {
//     id: 'centro-pokemon',
//     title: 'Centro Pokémon — Sistema de Gestão',
//     summary: 'Pokédex full stack com autenticação, CRUD, paginação e filtros dinâmicos.',
//     description:
//       'Solução para treinadores autenticados gerenciarem uma Pokédex global. O back-end utiliza NestJS, PostgreSQL, TypeORM, JWT e Swagger; a interface em Next.js aplica filtros, perfil gamificado e um design baseado em protótipo Figma.',
//     image: pokemonImage,
//     imageAlt: 'Dashboard do Centro Pokémon com indicadores e filtros da Pokédex',
//     technologies: [
//       'Next.js',
//       'NestJS',
//       'TypeScript',
//       'PostgreSQL',
//       'TypeORM',
//       'Tailwind CSS',
//       'JWT',
//     ],
//     categories: ['Full Stack', 'Sistemas'],
//     repositoryUrl: 'https://github.com/marcosvitordev/pokemon-management-system',
//     status: 'Concluído',
//     featured: true,
//     highlights: [
//       'Autenticação JWT',
//       'CRUD completo',
//       'Paginação',
//       'Documentação Swagger',
//       'Filtros por espécie',
//     ],
//   },
//   {
//     id: 'medication-scheduler',
//     title: 'Medication Scheduler System',
//     summary: 'Aprazamento de medicamentos guiado pela rotina do paciente e regras clínicas.',
//     description:
//       'Sistema full stack que gera calendários posológicos, calcula intervalos e previne conflitos com jejum e refeições. A API inclui autenticação, auditoria e controle de sessão; o front-end oferece um workspace operacional.',
//     image: medicationImage,
//     imageAlt: 'Dashboard do Sistema AT com pacientes, rotinas, prescrições e calendário',
//     technologies: [
//       'Next.js',
//       'NestJS',
//       'TypeScript',
//       'PostgreSQL',
//       'TypeORM',
//       'Tailwind CSS',
//       'JWT',
//     ],
//     categories: ['Full Stack', 'Sistemas'],
//     repositoryUrl: 'https://github.com/marcosvitordev/medication-scheduler-system',
//     status: 'Em evolução',
//     featured: true,
//     highlights: [
//       'Motor de aprazamento',
//       'Calendário posológico',
//       'Auditoria',
//       'Controle de sessão',
//     ],
//   },
//   {
//     id: 'gestao-socios',
//     title: 'Sistema de Sócios',
//     summary: 'Gestão de associados com carteirinhas em PDF e validação por QR Code.',
//     description:
//       'Plataforma para sindicatos e associações organizarem cadastros, emitirem documentos de identificação e validarem carteirinhas online.',
//     image: membersImage,
//     imageAlt: 'Tela do sistema de gestão de sócios',
//     technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
//     categories: ['Full Stack', 'Sistemas'],
//     status: 'Privado',
//     featured: false,
//     highlights: ['Geração de PDF', 'QR Code', 'Validação online'],
//   },
//   {
//     id: 'catalogo-produtos',
//     title: 'Catálogo de Produtos Web',
//     summary: 'Projeto acadêmico de catálogo com CRUD de produtos e banco relacional.',
//     description:
//       'Projeto final da WebAcademy EAD, realizada em parceria com UFAC, Motorola, Flextronics e Fundape, com back-end Node.js/Express, MySQL e interface Alpine.js.',
//     image: catalogImage,
//     imageAlt: 'Interface do catálogo de produtos desenvolvido na WebAcademy',
//     technologies: ['Node.js', 'Express.js', 'MySQL', 'JavaScript', 'Alpine.js', 'Scrum'],
//     categories: ['Full Stack', 'Acadêmicos'],
//     repositoryUrl: 'https://github.com/webacademyufac/hands-on-ead-moto-g',
//     status: 'Concluído',
//     featured: false,
//     highlights: ['CRUD de produtos', 'Banco MySQL', 'Trabalho em equipe com Scrum'],
//   },
//   {
//     id: 'jogo-memoria-2022',
//     title: 'Jogo da Memória — Copa 2022',
//     summary: 'Aplicativo Android criado em equipe para exercitar lógica e interfaces mobile.',
//     description:
//       'Jogo da memória temático desenvolvido em Java e Android Studio, com manipulação de componentes visuais, eventos e lógica de correspondência de cartas.',
//     image: memoryGameImage,
//     imageAlt: 'Tela do jogo da memória com tema da Copa do Mundo de 2022',
//     technologies: ['Java', 'Android Studio', 'XML'],
//     categories: ['Mobile', 'Acadêmicos'],
//     repositoryUrl: 'https://github.com/Solar-Software-Laboratory/Qatar-2022-Jogo-da-Memoria',
//     status: 'Concluído',
//     year: 2022,
//     featured: false,
//     highlights: ['Lógica de jogo', 'Interface Android', 'Desenvolvimento em equipe'],
//   },
//   {
//     id: 'gestao-python',
//     title: 'Átrio Gestão — Patrimônio e Equipamentos',
//     summary:
//       'Sistema desktop para gestão patrimonial com dashboard, manutenções, relatórios e backups.',
//     description:
//       'Aplicação desenvolvida em Python com interface moderna em CustomTkinter e persistência em SQLite. Oferece sete telas para gerenciar patrimônios, movimentações, manutenções, relatórios, backups e configurações. Inclui fotos dos equipamentos, responsáveis, garantias, histórico de alterações, exportação em PDF e CSV, além de executável para Windows e ambiente de demonstração independente.',
//     image: managementImage,
//     imageAlt:
//       'Dashboard do Átrio Gestão com indicadores patrimoniais, gráficos e navegação lateral',
//     technologies: ['Python', 'CustomTkinter', 'SQLite', 'Pillow', 'ReportLab', 'PyInstaller'],
//     categories: ['Desktop', 'Sistemas'],
//     repositoryUrl: 'https://github.com/marcosvitordev/Sistema_de_gestao_python',
//     status: 'Concluído',
//     featured: true,
//     highlights: [
//       'Dashboard com indicadores e gráficos',
//       'Gestão de patrimônios com fotos e histórico',
//       'Controle de movimentações e manutenções',
//       'Relatórios em PDF e CSV',
//       'Backup e restauração de dados',
//       'Executável Windows e modo de demonstração',
//       '17 testes automatizados',
//     ],
//   },
//   {
//     id: 'portfolio-react',
//     title: 'Portfólio Pessoal',
//     summary: 'Experiência web responsiva para apresentar trajetória, tecnologias e projetos.',
//     description:
//       'Este portfólio reúne projetos, formação e canais de contato em uma interface acessível, responsiva e preparada para temas claro e escuro.',
//     image: portfolioImage,
//     imageAlt: 'Versão anterior do portfólio pessoal de Marcos Vitor',
//     technologies: ['React', 'TypeScript', 'Vite', 'CSS', 'EmailJS'],
//     categories: ['Front-end'],
//     repositoryUrl: 'https://github.com/marcosvitordev/portifolio-react',
//     demoUrl: 'https://marcosvitordev.netlify.app/',
//     status: 'Em evolução',
//     featured: true,
//     highlights: ['Design responsivo', 'Acessibilidade', 'SEO', 'Formulário com EmailJS'],
//   },
// ];



import portfolioImage from '@/assets/imgProjetos/projeto5.png';
import medicalImage from '@/assets/imgProjetos/projeto6.png';
import medicationImage from '@/assets/imgProjetos/projeto8.png';
import sySocioImage from '@/assets/imgProjetos/projeto1.png';
import catalogImage from '@/assets/imgProjetos/projeto2.jpeg';
import memoryGameImage from '@/assets/imgProjetos/projeto3.png';
import managementImage from '@/assets/imgProjetos/projeto4.png';
import educationImage from '@/assets/imgProjetos/projeto9.png';
import axionLojasImage from '@/assets/imgProjetos/projeto10.png';
import senaDeliveryImage from '@/assets/imgProjetos/projeto11.png';
import doceGestaoImage from '@/assets/imgProjetos/projeto12.png';


// import portfolioImage from '@/assets/imgProjetos/projeto1.png';
// import medicalImage from '@/assets/imgProjetos/projeto1.png';
// import medicationImage from '@/assets/imgProjetos/projeto1.png';
// import membersImage from '@/assets/imgProjetos/projeto1.png';
// import catalogImage from '@/assets/imgProjetos/projeto1.png';
// import memoryGameImage from '@/assets/imgProjetos/projeto1.png';
// import managementImage from '@/assets/imgProjetos/projeto1.png';
// import educationImage from '@/assets/imgProjetos/projeto1.png';
// import axionLojasImage from '@/assets/imgProjetos/projeto1.png';
// import senaDeliveryImage from '@/assets/imgProjetos/projeto1.png';
// import doceGestaoImage from '@/assets/imgProjetos/projeto1.png';



import type { Project, ProjectCategory } from '@/types/portfolio';

export const projectCategories: Array<'Todos' | ProjectCategory> = [
  'Todos',
  'Full Stack',
  'Front-end',
  'Back-end',
  'Sistemas',
  'Acadêmicos',
  'Mobile',
  'Desktop',
];

export const projects: Project[] = [
  {
    id: 'gestao-medica',
    title: 'Gestão Médica Municipal',
    summary:
      'Plataforma de saúde municipal que conecta regulação, atendimento, prontuário integrado e retorno clínico em uma única jornada.',
    description:
      'O SGMM evoluiu de uma solução concentrada em cadastro e regulação para uma plataforma que acompanha toda a linha assistencial. O mesmo atendimento preserva os vínculos entre paciente, município, instituto, profissional, agenda, prontuário, documentos e conclusão clínica, incluindo operação itinerante em locais com conectividade limitada.',
    image: medicalImage,
    imageAlt:
      'Dashboard institucional do Sistema de Gestão Médica Municipal',
    technologies: [
      'Next.js',
      'Node.js',
      'Express.js',
      'TypeScript',
      'Prisma ORM',
      'DigitalOcean Spaces',
    ],
    categories: ['Full Stack', 'Sistemas'],
    status: 'Privado',
    featured: true,
    primary: true,
    highlights: [
      'Regulação, autorização e agenda integradas',
      'Prontuário clínico e contrarreferência',
      'Documentos, PDFs e assinaturas',
      'Atendimento itinerante offline',
      'Sincronização segura sem duplicidade',
      'Relatórios, auditoria e governança',
    ],
  },

  {
    id: 'sena-delivery',
    title: 'Sena Delivery — Plataforma de Delivery Multilojas',
    summary:
      'Ecossistema de delivery que conecta consumidores, estabelecimentos comerciais e entregadores, com pedidos online e acompanhamento de entregas.',
    description:
      'Plataforma de delivery em desenvolvimento pela Axion Software para atender inicialmente o município de Sena Madureira, no Acre. O projeto tem como objetivo digitalizar o comércio local, conectando consumidores, restaurantes, lanchonetes e entregadores em um único ecossistema. A solução contempla o planejamento de aplicativos móveis, painéis administrativos independentes, gerenciamento de cardápios, acompanhamento de pedidos, rastreamento geográfico de entregas e pagamentos digitais com divisão de valores entre os estabelecimentos e a plataforma.',
    image: senaDeliveryImage,
    imageAlt:
      'Interface do aplicativo Sena Delivery com estabelecimentos, produtos e acompanhamento de pedidos',
    technologies: [
      'React Native',
      'Expo',
      'Next.js',
      'NestJS',
      'TypeScript',
      'PostgreSQL',
      'REST API',
    ],
    categories: ['Full Stack', 'Sistemas', 'Mobile'],
    status: 'Em evolução',
    year: 2026,
    featured: true,
    highlights: [
      'Marketplace de estabelecimentos comerciais',
      'Aplicativo mobile para consumidores',
      'Aplicativo mobile para entregadores',
      'Painel administrativo para estabelecimentos',
      'Painel central de administração da plataforma',
      'Gerenciamento de cardápios e produtos',
      'Carrinho de compras e pedidos online',
      'Rastreamento geográfico de entregas planejado',
      'Acompanhamento de pedidos em tempo real',
      'Planejamento de pagamentos digitais e split',
      'Gerenciamento de entregadores próprios',
      'Arquitetura multiestabelecimento',
      'Digitalização e valorização do comércio local',
    ],
  },

  {
    id: 'axion-lojas',
    title: 'Axion Lojas — Plataforma SaaS de E-commerce',
    summary:
      'Plataforma SaaS multi-tenant para criação e gerenciamento de lojas virtuais independentes, com estoque, vendas e atendimento em tempo real.',
    description:
      'Plataforma de comércio eletrônico desenvolvida pela Axion Software para permitir que empreendedores criem e gerenciem suas próprias lojas virtuais. Utiliza uma arquitetura multi-tenant com identificação por domínio verificado e isolamento de dados entre lojistas. O sistema centraliza catálogo de produtos, variantes, estoque transacional, reservas, carrinho, pedidos, cupons, negociações, atendimento em tempo real e gestão de equipes. Conta com painel administrativo para gerenciamento de lojas, assinaturas e relatórios, além de um adaptador de integração com Mercado Pago por lojista, sujeito à configuração e homologação. Sua arquitetura utiliza processamento assíncrono, comunicação em tempo real, controle de concorrência e testes automatizados.',
    image: axionLojasImage,
    imageAlt:
      'Dashboard administrativo e vitrine virtual da plataforma Axion Lojas',
    technologies: [
      'Next.js',
      'React',
      'NestJS',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Prisma ORM',
      'Redis',
      'BullMQ',
      'Socket.IO',
      'Tailwind CSS',
      'shadcn/ui',
      'TanStack Query',
      'React Hook Form',
      'Zod',
      'Mercado Pago',
      'Docker',
      'Nginx',
      'Swagger',
      'Playwright',
    ],
    categories: ['Full Stack', 'Sistemas'],
    repositoryUrl:
      'https://github.com/marcosvitordev/axion-lojas',
    status: 'Em evolução',
    year: 2026,
    featured: true,
    highlights: [
      'Arquitetura SaaS multi-tenant',
      'Lojas independentes com identificação por domínio',
      'Isolamento de dados entre lojistas',
      'Vitrines virtuais independentes',
      'Catálogo de produtos e variantes',
      'Estoque transacional e reservas',
      'Carrinho de compras e gestão de pedidos',
      'Chat em tempo real com envio de imagens',
      'Negociação comercial e cupons de desconto',
      'Adaptador Mercado Pago por lojista',
      'Gestão de equipes e permissões',
      'Gerenciamento de assinaturas e faturamento manual',
      'Painel administrativo central da Axion',
      'Relatórios e indicadores comerciais',
      'Processamento assíncrono com Redis e BullMQ',
      'Controle de concorrência e integridade de dados',
      'Documentação da API REST com Swagger',
      'Testes automatizados de integração e E2E',
      'Integração contínua',
      'Infraestrutura Docker e Nginx',
    ],
  },

  {
    id: 'doce-gestao',
    title: 'Doce Gestão — Plataforma SaaS para Confeitarias',
    summary:
      'Plataforma SaaS especializada na gestão de confeitarias, integrando pedidos, produção, estoque, finanças, custos e rentabilidade.',
    description:
      'Sistema de gestão empresarial desenvolvido pela Axion Software para atender às necessidades operacionais e financeiras de confeitarias e docerias. A plataforma utiliza uma arquitetura SaaS multi-tenant, com isolamento de dados entre empresas e API estruturada como monólito modular. Centraliza o gerenciamento de clientes, produtos, pedidos, agenda, produção, fornecedores e insumos. Possui controle avançado de estoque, conversão automática de unidades de medida, fichas técnicas versionadas, previsão de consumo de ingredientes e integração do estoque com a produção. O módulo financeiro permite registrar pagamentos, despesas, receitas, custos operacionais e analisar a rentabilidade individual dos produtos. A solução também oferece dashboards gerenciais, relatórios, exportação de documentos e diferentes modos de operação, adaptando-se às necessidades de cada empreendimento.',
    image: doceGestaoImage,
    imageAlt:
      'Dashboard do Doce Gestão com indicadores financeiros, pedidos, produção e controle de estoque',
    technologies: [
      'Node.js',
      'TypeScript',
      'Express.js',
      'PostgreSQL',
      'Prisma ORM',
      'Vite',
      'REST API',
      'OpenAPI',
      'Pino',
      'Docker',
      'Docker Compose',
      'Nginx',
      'pnpm',
    ],
    categories: ['Full Stack', 'Sistemas'],
    repositoryUrl:
      'https://github.com/AxionSoftware-Org/doce-gestao',
    status: 'Em evolução',
    year: 2026,
    featured: true,
    highlights: [
      'Arquitetura SaaS multi-tenant',
      'Isolamento de dados entre empresas',
      'Arquitetura de monólito modular',
      'Dashboard com indicadores financeiros e operacionais',
      'Gestão de clientes, produtos e fornecedores',
      'Gerenciamento de pedidos e encomendas',
      'Agenda de produção e entregas',
      'Controle avançado de estoque e insumos',
      'Conversão automática de unidades de medida',
      'Fichas técnicas versionadas e gestão de receitas',
      'Previsão e consumo de ingredientes',
      'Controle de perdas, ajustes e estornos de estoque',
      'Cálculo de custos operacionais',
      'Análise de lucratividade por produto',
      'Gestão financeira e contas a receber',
      'Registro de pagamentos parciais e parcelados',
      'Relatórios gerenciais com filtros por período',
      'Exportação de relatórios em PDF e CSV',
      'Controle de acesso por perfil de usuário',
      'Testes automatizados de API e interface',
      'Documentação técnica e decisões arquiteturais',
      'Infraestrutura baseada em Docker',
    ],
  },

  {
    id: 'aprender-educacional',
    title: 'Aprender — Plataforma Educacional',
    summary:
      'Plataforma educacional com apostilas interativas, avaliações digitais, aulas ao vivo e gestão do desempenho acadêmico.',
    description:
      'Ambiente virtual de aprendizagem desenvolvido para modernizar a gestão educacional e a interação entre professores, alunos e instituições. A plataforma centraliza o gerenciamento de cursos, turmas, aulas, materiais didáticos e avaliações. Possui um editor interativo de PDF que permite aos alunos responder diretamente nas apostilas, com salvamento automático, sincronização e exportação dos documentos preenchidos. Inclui transmissão de aulas ao vivo, importação de avaliações do Google Forms, correção automática de questões objetivas, caderneta digital com médias ponderadas, acompanhamento individual do desempenho e controle de acesso por perfil. Sua arquitetura prioriza segurança, integridade dos dados e responsividade.',
    image: educationImage,
    imageAlt:
      'Dashboard da plataforma Aprender com turmas, apostilas interativas, avaliações e desempenho acadêmico',
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Prisma ORM',
      'REST API',
      'LiveKit',
      'WebRTC',
      'Docker',
      'Zod',
      'Playwright',
      'Google Forms API',
    ],
    categories: ['Full Stack', 'Sistemas'],
    repositoryUrl:
      'https://github.com/marcosvitordev/sistema-escola',
    status: 'Em evolução',
    year: 2026,
    featured: true,
    highlights: [
      'Gestão de instituições, professores, alunos e turmas',
      'Ambiente virtual de aprendizagem (AVA)',
      'Editor interativo de apostilas em PDF',
      'Anotações individuais com salvamento automático',
      'Transmissão de aulas ao vivo com áudio e vídeo',
      'Compartilhamento de tela durante as aulas',
      'Provas e atividades com oito tipos de questões',
      'Importação de avaliações do Google Forms e JSON',
      'Correção automática e manual de avaliações',
      'Caderneta digital com médias ponderadas',
      'Acompanhamento individual do desempenho acadêmico',
      'Exportação de documentos em PDF e relatórios CSV',
      'Controle de acesso e permissões por perfil',
      'Proteção contra conflitos de sincronização',
      'Testes automatizados de integração e interface',
      'Interface responsiva com temas claro e escuro',
    ],
  },

  {
    id: 'medication-scheduler',
    title: 'Medication Scheduler System',
    summary:
      'Aprazamento de medicamentos guiado pela rotina do paciente e regras clínicas.',
    description:
      'Sistema full stack que gera calendários posológicos, calcula intervalos e previne conflitos com jejum e refeições. A API inclui autenticação, auditoria e controle de sessão; o front-end oferece um workspace operacional.',
    image: medicationImage,
    imageAlt:
      'Dashboard do Sistema AT com pacientes, rotinas, prescrições e calendário',
    technologies: [
      'Next.js',
      'NestJS',
      'TypeScript',
      'PostgreSQL',
      'TypeORM',
      'Tailwind CSS',
      'JWT',
    ],
    categories: ['Full Stack', 'Sistemas'],
    repositoryUrl:
      'https://github.com/marcosvitordev/medication-scheduler-system',
    status: 'Em evolução',
    featured: true,
    highlights: [
      'Motor de aprazamento',
      'Calendário posológico',
      'Auditoria',
      'Controle de sessão',
    ],
  },

  {
    id: 'gestao-python',
    title: 'Átrio Gestão — Patrimônio e Equipamentos',
    summary:
      'Sistema desktop para gestão patrimonial com dashboard, manutenções, relatórios e backups.',
    description:
      'Aplicação desenvolvida em Python com interface moderna em CustomTkinter e persistência em SQLite. Oferece sete telas para gerenciar patrimônios, movimentações, manutenções, relatórios, backups e configurações. Inclui fotos dos equipamentos, responsáveis, garantias, histórico de alterações, exportação em PDF e CSV, além de executável para Windows e ambiente de demonstração independente.',
    image: managementImage,
    imageAlt:
      'Dashboard do Átrio Gestão com indicadores patrimoniais, gráficos e navegação lateral',
    technologies: [
      'Python',
      'CustomTkinter',
      'SQLite',
      'Pillow',
      'ReportLab',
      'PyInstaller',
    ],
    categories: ['Desktop', 'Sistemas'],
    repositoryUrl:
      'https://github.com/marcosvitordev/Sistema_de_gestao_python',
    status: 'Concluído',
    featured: true,
    highlights: [
      'Dashboard com indicadores e gráficos',
      'Gestão de patrimônios com fotos e histórico',
      'Controle de movimentações e manutenções',
      'Relatórios em PDF e CSV',
      'Backup e restauração de dados',
      'Executável Windows e modo de demonstração',
      '17 testes automatizados',
    ],
  },

  {
    id: 'sysocio',
    title: 'SySocio — Plataforma de Gestão Sindical',
    summary:
      'Plataforma SaaS para sindicatos e associações, integrando gestão de associados, emissão de documentos, pagamentos digitais e controle financeiro.',
    description:
      'Sistema de gestão sindical desenvolvido pela Axion Software, especializado no atendimento de sindicatos e associações de pescadores. A plataforma utiliza uma arquitetura SaaS multi-tenant, garantindo o isolamento de dados, usuários, associados e movimentações financeiras entre entidades. Centraliza o cadastro de pescadores, gerenciamento de filiações, emissão de carteirinhas com QR Code, declarações personalizadas, talões de pesca e recibos. Possui integração com Mercado Pago para cobranças via Pix, cartão e boleto, autorização OAuth, processamento de webhooks e divisão de pagamentos entre sindicatos e plataforma. Oferece controle de caixa, gestão de mensalidades, planos de associação, descontos, comissões e relatórios financeiros. Conta ainda com um painel administrativo centralizado, controle de permissões, auditoria, proteção de dados sensíveis e infraestrutura de produção baseada em containers Docker com HTTPS.',
    image: sySocioImage,
    imageAlt:
      'Dashboard do SySocio com gerenciamento de associados, documentos, cobranças e indicadores financeiros',
    technologies: [
      'Next.js 15',
      'React 18',
      'NestJS 11',
      'Node.js 24',
      'TypeScript',
      'PostgreSQL 17',
      'TypeORM',
      'Tailwind CSS',
      'React Hook Form',
      'TanStack Query',
      'Zod',
      'Class Validator',
      'JWT',
      'OAuth 2.0',
      'Mercado Pago',
      'Webhooks',
      'REST API',
      'pdf-lib',
      'PDF.js',
      'QR Code',
      'Docker',
      'Docker Compose',
      'Caddy',
    ],
    categories: ['Full Stack', 'Sistemas'],
    demoUrl: 'https://sindpescasena.com',
    status: 'Em evolução',
    year: 2026,
    featured: true,
    highlights: [
      'Arquitetura SaaS multi-tenant',
      'Isolamento de dados entre sindicatos',
      'Painel administrativo central da Axion Software',
      'Gestão de sindicatos, presidentes e secretários',
      'Cadastro de associados em múltiplas etapas',
      'Identificação automática dos associados',
      'Emissão de carteirinhas em PDF com frente e verso',
      'Validação pública de carteirinhas por QR Code',
      'Editor de posicionamento de documentos PDF',
      'Emissão de declarações de residência e filiação',
      'Gerenciamento de talões de pesca',
      'Planos de associação mensais e anuais',
      'Integração com Mercado Pago',
      'Cobranças via Pix, cartão e boleto',
      'Autorização de contas recebedoras via OAuth',
      'Split de pagamentos mediante configuração',
      'Confirmação de pagamentos via webhooks',
      'Gerenciamento de descontos e comissões',
      'Controle de mensalidades de utilização do SaaS',
      'Controle de acesso vinculado à regularidade financeira',
      'Emissão e personalização de recibos',
      'Gestão de caixa, entradas e saídas',
      'Histórico financeiro e exportação CSV',
      'Autenticação e controle de acesso por perfil',
      'Criptografia de dados sensíveis e auditoria',
      'Testes automatizados de integração',
      'Implantação em VPS com Docker e HTTPS',
    ],
  },

  {
    id: 'portfolio-react',
    title: 'Portfólio Pessoal',
    summary:
      'Experiência web responsiva para apresentar trajetória, tecnologias e projetos.',
    description:
      'Este portfólio reúne projetos, formação e canais de contato em uma interface acessível, responsiva e preparada para temas claro e escuro.',
    image: portfolioImage,
    imageAlt:
      'Versão anterior do portfólio pessoal de Marcos Vitor',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'CSS',
      'EmailJS',
    ],
    categories: ['Front-end'],
    repositoryUrl:
      'https://github.com/marcosvitordev/portifolio-react',
    demoUrl:
      'https://marcosvitordev.netlify.app/',
    status: 'Em evolução',
    featured: true,
    highlights: [
      'Design responsivo',
      'Acessibilidade',
      'SEO',
      'Formulário com EmailJS',
    ],
  },

  {
    id: 'catalogo-produtos',
    title: 'Catálogo de Produtos Web',
    summary:
      'Projeto acadêmico de catálogo com CRUD de produtos e banco relacional.',
    description:
      'Projeto final da WebAcademy EAD, realizada em parceria com UFAC, Motorola, Flextronics e Fundape, com back-end Node.js/Express, MySQL e interface Alpine.js.',
    image: catalogImage,
    imageAlt:
      'Interface do catálogo de produtos desenvolvido na WebAcademy',
    technologies: [
      'Node.js',
      'Express.js',
      'MySQL',
      'JavaScript',
      'Alpine.js',
      'Scrum',
    ],
    categories: ['Full Stack', 'Acadêmicos'],
    repositoryUrl:
      'https://github.com/webacademyufac/hands-on-ead-moto-g',
    status: 'Concluído',
    featured: false,
    highlights: [
      'CRUD de produtos',
      'Banco MySQL',
      'Trabalho em equipe com Scrum',
    ],
  },

  {
    id: 'jogo-memoria-2022',
    title: 'Jogo da Memória — Copa 2022',
    summary:
      'Aplicativo Android criado em equipe para exercitar lógica e interfaces mobile.',
    description:
      'Jogo da memória temático desenvolvido em Java e Android Studio, com manipulação de componentes visuais, eventos e lógica de correspondência de cartas.',
    image: memoryGameImage,
    imageAlt:
      'Tela do jogo da memória com tema da Copa do Mundo de 2022',
    technologies: [
      'Java',
      'Android Studio',
      'XML',
    ],
    categories: ['Mobile', 'Acadêmicos'],
    repositoryUrl:
      'https://github.com/Solar-Software-Laboratory/Qatar-2022-Jogo-da-Memoria',
    status: 'Concluído',
    year: 2022,
    featured: false,
    highlights: [
      'Lógica de jogo',
      'Interface Android',
      'Desenvolvimento em equipe',
    ],
  },
];
