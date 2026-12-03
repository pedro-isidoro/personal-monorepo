import type { StackId } from './stack'

export interface Delivery {
  id: string
  title: string
  /** Rótulo técnico curto, exibido em mono. */
  path: string
  points: string[]
  /**
   * Itens da seção Stack citados nesta entrega (destaque cruzado).
   * Só entra aqui o que o texto da entrega menciona explicitamente.
   */
  stack: StackId[]
  /** Temas e ferramentas que não são itens da seção Stack. */
  topics?: string[]
}

export interface ExperienceData {
  company: string
  role: string
  start: { label: string; iso: string }
  context: string
  /**
   * Tecnologias usadas na PrimeSet como um todo (linha "Tecnologias" do perfil).
   * Chakra UI e shadcn/ui ficam aqui, sem atribuição a uma entrega específica.
   */
  stack: StackId[]
  deliveries: Delivery[]
}

export const experience: ExperienceData = {
  company: 'PrimeSet',
  role: 'Desenvolvedor Front-end',
  start: { label: 'nov/2024', iso: '2024-11' },
  context:
    'Desenvolvimento e manutenção de aplicações web internas no formato PWA para diferentes departamentos, em arquitetura Monorepo e equipe enxuta (gestor + 2 desenvolvedores front-end), com foco em front-end e integração com APIs REST.',
  stack: ['js', 'ts', 'react', 'react-router', 'vite', 'chakra', 'shadcn', 'axios', 'rest', 'rhf', 'vitest', 'git'],
  deliveries: [
    {
      id: 'monorepo',
      title: 'Arquitetura Monorepo & PWAs',
      path: 'apps/ + packages/',
      points: [
        'Manutenção e criação de aplicações independentes em apps/, com Vite, React, TypeScript e React Router.',
        'Componentes reutilizáveis em packages/, configuráveis via props para evitar duplicação de código, preservando os componentes específicos de cada aplicação.',
      ],
      stack: ['vite', 'react', 'ts', 'react-router'],
    },
    {
      id: 'api',
      title: 'Interfaces & Integração com APIs REST',
      path: 'axios · rest · forms',
      points: [
        'Desenvolvimento de telas e funcionalidades em JavaScript, TypeScript e React.',
        'Consumo de APIs REST com Axios: autenticação por tokens e requisições GET, POST, PUT, PATCH e DELETE.',
        'Upload de arquivos e formulários construídos com React Hook Form.',
        'Exibição condicional de funcionalidades conforme as permissões do usuário.',
      ],
      stack: ['js', 'ts', 'react', 'axios', 'rest', 'rhf'],
    },
    {
      id: 'marketplace',
      title: 'Marketplaces na Intranet',
      path: 'home · produtos · admin',
      points: [
        'Desenvolvimento, em dupla, das páginas Home e de produtos, com renderização dinâmica do conteúdo.',
        'Telas administrativas para que usuários autorizados atualizem as informações exibidas.',
      ],
      stack: [],
      topics: ['trabalho em dupla', 'renderização dinâmica', 'telas administrativas'],
    },
    {
      id: 'support',
      title: 'Sistema Interno de Chamados & Suporte',
      path: 'chamados · suporte',
      points: [
        'Colaboração na implementação da validação de quantidade mínima de caracteres na descrição do chamado.',
        'Colaboração na captura de tela nativa para anexar evidências, reduzindo chamados incompletos.',
        'Suporte técnico e triagem inicial dos chamados, com encaminhamento ao gestor.',
      ],
      stack: [],
      topics: ['validação', 'captura de tela', 'suporte técnico', 'triagem'],
    },
    {
      id: 'workflow',
      title: 'Fluxo de Engenharia & IA Supervisionada',
      path: 'feature → dev → stage → master',
      points: [
        'Git e GitHub com branches por funcionalidade: validação do gestor em dev e promoção para stage e master.',
        'Prototipação visual prévia com Claude Artifacts, apresentando alternativas iniciais de interface.',
        'Uso supervisionado de Claude Code, Gemini e ChatGPT para planejamento, análise de propostas e revisão de código, mantendo a validação técnica do resultado.',
        'Acompanhamento e execução de testes com Vitest, com apoio de IA.',
      ],
      stack: ['git', 'vitest', 'claude', 'claude-code', 'gemini', 'gpt'],
      topics: ['Claude Artifacts', 'ChatGPT'],
    },
  ],
}
