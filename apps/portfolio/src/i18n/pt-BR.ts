import type { DeliveryId } from '../content/experience'
import type { SectionId } from '../content/sections'
import type { StackId } from '../content/stack'

/** Texto de uma entrega da experiência; `topics` são temas que não são itens da Stack. */
interface DeliveryText {
  title: string
  /** Rótulo técnico curto, exibido em mono. */
  path: string
  points: string[]
  topics: string[]
}

const delivery = (text: DeliveryText) => text

const months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

/**
 * Textos do portfólio em pt-BR. É a fonte do tipo `Dictionary`: pt-PT e en precisam ter as mesmas chaves.
 * A estrutura (ids, itens da stack citados, datas ISO, links) fica em src/content.
 */
export const ptBR = {
  skipLink: 'Pular para o conteúdo',
  newTab: '(abre em nova aba)',
  close: 'Fechar',
  toasts: 'Avisos',
  theme: { light: 'Ativar modo claro', dark: 'Ativar modo escuro' },
  header: {
    home: (name: string) => `${name} — início`,
    sectionsNav: 'Seções',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
  },
  sections: {
    sobre: { path: 'apps/sobre', nav: 'sobre' },
    experiencia: { path: 'apps/experiencia', nav: 'experiência' },
    stack: { path: 'packages/stack', nav: 'stack' },
    projetos: { path: 'apps/projetos', nav: 'projetos' },
    formacao: { path: 'packages/formacao', nav: 'formação' },
    'alem-do-codigo': { path: 'apps/alem-do-codigo', nav: 'além do código' },
    contato: { path: 'contato/', nav: 'contato' },
  } satisfies Record<SectionId, { path: string; nav: string }>,
  date: {
    /** "2024-11" → "nov/2024". */
    month: (iso: string) => `${months[Number(iso.slice(5, 7)) - 1]}/${iso.slice(0, 4)}`,
    present: 'presente',
  },
  profile: {
    role: 'Desenvolvedor Front-end',
    focus: 'Aplicações Web, PWAs e Integração com APIs REST',
    location: 'São Paulo, SP',
  },
  hero: {
    location: 'Localização',
    current: 'Atuação atual',
    viewExperience: 'Ver experiência',
    viewResume: 'Ver currículo (PDF)',
    openLinkedin: 'Abrir LinkedIn',
  },
  diagram: {
    label: 'esquema',
    reusable: 'componentes reutilizáveis',
    caption: 'Esquema ilustrativo do padrão de trabalho — não representa a estrutura interna de nenhuma empresa.',
  },
  about: {
    title: 'Sobre',
    paragraphs: [
      'Desenvolvedor Front-end com mais de 2 anos de experiência na área de tecnologia. Desde novembro de 2024 atuo na PrimeSet no desenvolvimento e na manutenção de aplicações web internas (PWAs) organizadas em arquitetura Monorepo: aplicações independentes em apps/ e componentes compartilhados em packages/.',
      'Sou graduado em Ciência da Computação pela Universidade Anhembi Morumbi (dezembro de 2025) e formado no curso DevQuest — Dev em Dobro.',
      'Trabalho em uma equipe enxuta, com um gestor e dois desenvolvedores front-end. Isso me acostumou a assumir responsabilidades na linha de frente quando necessário e a manter uma comunicação clara com quem está ao redor.',
      'Sigo em evolução contínua: hoje aprofundo fundamentos de Node.js e exploro o ecossistema Salesforce — ambos como estudo, ainda sem experiência profissional.',
    ],
    traitsLabel: 'Perfil: ',
    traits: ['Curioso', 'Dedicado', 'Organizado', 'Colaborativo'],
    factsLabel: 'Ficha técnica',
    factsFile: 'ficha.json',
    spec: [
      { key: 'atuação', value: 'Front-end · PWAs internas' },
      { key: 'empresa', value: 'PrimeSet · desde nov/2024' },
      { key: 'equipe', value: 'Gestor + 2 devs front-end' },
      { key: 'base', value: 'São Paulo, SP' },
      { key: 'formação', value: 'Ciência da Computação · 2025' },
    ],
  },
  experience: {
    title: 'Experiência',
    role: 'Desenvolvedor Front-end',
    context:
      'Desenvolvimento e manutenção de aplicações web internas no formato PWA para diferentes departamentos, em arquitetura Monorepo e equipe enxuta (gestor + 2 desenvolvedores front-end), com foco em front-end e integração com APIs REST.',
    techAt: (company: string) => `tecnologias na ${company}`,
    techAtLabel: (company: string) => `Tecnologias usadas na ${company}`,
    techUsed: 'Tecnologias usadas',
    hint: 'Passe o mouse ou foque um card para ver, em packages/stack, o que ele usa.',
    deliveriesLabel: (company: string) => `Entregas na ${company}`,
    deliveries: {
      monorepo: delivery({
        title: 'Arquitetura Monorepo & PWAs',
        path: 'apps/ + packages/',
        points: [
          'Manutenção e criação de aplicações independentes em apps/, com Vite, React, TypeScript e React Router.',
          'Componentes reutilizáveis em packages/, configuráveis via props para evitar duplicação de código, preservando os componentes específicos de cada aplicação.',
        ],
        topics: [],
      }),
      api: delivery({
        title: 'Interfaces & Integração com APIs REST',
        path: 'axios · rest · forms',
        points: [
          'Desenvolvimento de telas e funcionalidades em JavaScript, TypeScript e React.',
          'Consumo de APIs REST com Axios: autenticação por tokens e requisições GET, POST, PUT, PATCH e DELETE.',
          'Upload de arquivos e formulários construídos com React Hook Form.',
          'Exibição condicional de funcionalidades conforme as permissões do usuário.',
        ],
        topics: [],
      }),
      marketplace: delivery({
        title: 'Marketplaces na Intranet',
        path: 'home · produtos · admin',
        points: [
          'Desenvolvimento, em dupla, das páginas Home e de produtos, com renderização dinâmica do conteúdo.',
          'Telas administrativas para que usuários autorizados atualizem as informações exibidas.',
        ],
        topics: ['trabalho em dupla', 'renderização dinâmica', 'telas administrativas'],
      }),
      support: delivery({
        title: 'Sistema Interno de Chamados & Suporte',
        path: 'chamados · suporte',
        points: [
          'Colaboração na implementação da validação de quantidade mínima de caracteres na descrição do chamado.',
          'Colaboração na captura de tela nativa para anexar evidências, reduzindo chamados incompletos.',
          'Suporte técnico e triagem inicial dos chamados, com encaminhamento ao gestor.',
        ],
        topics: ['validação', 'captura de tela', 'suporte técnico', 'triagem'],
      }),
      workflow: delivery({
        title: 'Fluxo de Engenharia & IA Supervisionada',
        path: 'feature → dev → stage → master',
        points: [
          'Git e GitHub com branches por funcionalidade: validação do gestor em dev e promoção para stage e master.',
          'Prototipação visual prévia com Claude Artifacts, apresentando alternativas iniciais de interface.',
          'Uso supervisionado de Claude Code, Gemini e ChatGPT para planejamento, análise de propostas e revisão de código, mantendo a validação técnica do resultado.',
          'Acompanhamento e execução de testes com Vitest, com apoio de IA.',
        ],
        topics: ['Claude Artifacts', 'ChatGPT'],
      }),
    } satisfies Record<DeliveryId, DeliveryText>,
  },
  stack: {
    title: 'Stack técnica',
    intro: 'Organizada pelo contexto em que uso cada ferramenta.',
    studyBadge: 'estudo',
    groups: {
      core: { title: 'Core Front-end', note: '' },
      ui: { title: 'UI & Formulários', note: '' },
      flow: { title: 'Dados, Qualidade & Fluxo', note: '' },
      ai: { title: 'IA no Fluxo de Trabalho', note: 'Uso supervisionado, com validação técnica do resultado.' },
      study: { title: 'Em Estudo / Exploração', note: 'Estudo pessoal — sem experiência profissional.' },
    },
    labels: {
      js: 'JavaScript (ES6+)',
      ts: 'TypeScript',
      react: 'React',
      'react-router': 'React Router',
      html: 'HTML5',
      css: 'CSS3',
      chakra: 'Chakra UI',
      shadcn: 'shadcn/ui',
      rhf: 'React Hook Form',
      responsive: 'Design Responsivo',
      axios: 'Axios',
      rest: 'APIs REST',
      vite: 'Vite',
      git: 'Git & GitHub',
      vitest: 'Vitest (com apoio de IA)',
      claude: 'Claude',
      'claude-code': 'Claude Code',
      gemini: 'Gemini',
      gpt: 'GPT',
      codex: 'Codex',
      node: 'Node.js',
      salesforce: 'Salesforce',
    } satisfies Record<StackId, string>,
  },
  projects: {
    title: 'Projetos',
    toolsLabel: 'Ferramentas: ',
    viewScreens: 'Ver telas dos apps',
    screensTitle: 'Telas dos apps',
    screensDescription: 'Cada slide mostra a mesma tela no desktop e no celular.',
    loadingScreens: 'carregando telas…',
    viewGithub: 'Ver no GitHub',
    structureLabel: (name: string) => `Estrutura do ${name}`,
    structureFile: 'estrutura/',
    openSite: 'Abrir site',
    monorepo: {
      summary:
        'Meus três sites pessoais reunidos em um único repositório, com os componentes de interface em comum num pacote compartilhado.',
      points: [
        'Yarn 4 workspaces com um único yarn.lock na raiz, sem orquestrador extra; cada app continua rodando, verificando tipos e gerando build sozinho na própria pasta.',
        'Pacote @personal/shared com os componentes shadcn/ui, hooks e utilitários usados em dois ou nos três apps, estilizados por props: o mesmo Button atende o visual reto do portfólio e o arredondado dos outros dois.',
        'Componentes usados por um único app continuam nele, evitando abstração sem uso.',
        'Testes com Vitest e Testing Library nos três apps e no pacote compartilhado: busca e filtros, integridade dos dados, rotas, links antigos e foco dos dialogs, rodando com um único yarn test na raiz.',
      ],
      parts: {
        portfolio: 'Este portfólio',
        hobbies: 'Hobbies',
        recipes: 'Caderno de receitas',
        shared: '@personal/shared',
      },
      screens: {
        hobbies: { tab: 'Hobbies', items: { inicio: 'Início', cinema: 'Cinema', leitura: 'Leitura', moda: 'Moda' } },
        recipes: { tab: 'Receitas', items: { inicio: 'Início', bolos: 'Categoria Bolos', receita: 'Receita aberta: Pão Brioche' } },
      },
    },
  },
  screens: {
    apps: 'Apps',
    carousel: 'carrossel',
    slide: 'slide',
    /** Placeholders do Swiper: {{index}} e {{slidesLength}}. */
    slideLabel: '{{index}} de {{slidesLength}}',
    appScreens: (app: string) => `Telas do app ${app}`,
    desktopAlt: (app: string, screen: string) => `${app}, ${screen}, no desktop`,
    mobileAlt: (app: string, screen: string) => `${app}, ${screen}, no celular`,
    desktop: 'desktop · 1280px',
    mobile: 'celular · 390px',
    prev: 'Ver tela anterior',
    next: 'Ver próxima tela',
  },
  education: {
    title: 'Formação',
    done: 'concluído',
    courses: {
      anhembi: 'Bacharelado em Ciência da Computação',
      devquest: 'Formação em Desenvolvimento Web Front-end',
    },
  },
  beyond: {
    title: 'Além do código',
    heading: 'Hobbies & Receitas',
    status: 'em evolução contínua',
    text: 'Código é uma parte importante do meu dia, mas não o dia inteiro. Hobbies & Receitas é o meu projeto pessoal para o que gosto de fazer fora do trabalho — publicado na web e evoluindo aos poucos.',
    openSite: 'Abrir site',
  },
  contact: {
    title: 'Contato',
    intro: 'Para oportunidades, projetos ou uma conversa sobre front-end, estes são os melhores canais.',
    resume: 'currículo',
    resumeText: 'Versão oficial do perfil, em PDF.',
    viewResume: 'Ver currículo',
    email: 'e-mail',
    copy: 'Copiar',
    whatsappAction: 'Conversar no WhatsApp',
    whatsappText: 'Mensagem direta, pelo app.',
    openProfile: 'Abrir perfil',
    openGithub: 'Abrir GitHub',
  },
  copyEmail: {
    label: 'Copiar e-mail',
    copied: (email: string) => `E-mail copiado: ${email}`,
    failed: (email: string) => `Não foi possível copiar automaticamente. Selecione o endereço ${email} e copie manualmente.`,
  },
  resume: {
    title: 'Currículo',
    description: 'Pré-visualização do PDF. Baixe para salvar ou imprimir.',
    /** Aviso quando o PDF deste idioma ainda não está em public/ e o dialog mostra o do pt-BR. */
    fallbackNote: 'A versão neste idioma ainda não está disponível; abaixo, o PDF em português.',
    openNewTab: 'Abrir em nova aba',
    download: 'Baixar PDF',
    downloadName: 'Pedro-Isidoro-Curriculo.pdf',
    loading: 'carregando currículo…',
    label: 'Currículo de Pedro Isidoro',
    page: (label: string, page: number, total: number) => `${label}, página ${page} de ${total}`,
    error: 'Não deu para mostrar a pré-visualização aqui. Baixe o PDF ou abra em uma nova aba.',
  },
  footer: {
    builtWith: 'React, TypeScript e Tailwind CSS',
  },
}

export type Dictionary = typeof ptBR
