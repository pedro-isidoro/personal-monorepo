import { GITHUB_USER, site } from './site.config'

export interface ProjectScreen {
  /** Parte do nome do arquivo: public/projects/<app>-<id>-<desktop|mobile>.webp */
  id: string
  label: string
}

export interface ProjectPart {
  /** Pasta no repositório. */
  path: string
  description: string
  /** Site publicado, quando houver. */
  url?: string
  /** Prints do app (cada tela em desktop 1280×800 e celular 390×844), exibidos no dialog de telas. */
  screens?: { app: string; tabLabel: string; items: ProjectScreen[] }
}

/** Caminhos dos prints de uma tela. */
export function screenImages(app: string, id: string) {
  return {
    desktop: `/projects/${app}-${id}-desktop.webp`,
    mobile: `/projects/${app}-${id}-mobile.webp`,
  }
}

export interface Project {
  id: string
  name: string
  /** "dono/repositório" no GitHub. */
  repo: string
  repoUrl: string
  summary: string
  points: string[]
  parts: ProjectPart[]
  /** Ferramentas do projeto, exibidas em mono. */
  tools: string[]
}

const repo = `${GITHUB_USER}/personal-monorepo`

export const projects: Project[] = [
  {
    id: 'personal-monorepo',
    name: 'personal-monorepo',
    repo,
    repoUrl: `https://github.com/${repo}`,
    summary:
      'Meus três sites pessoais reunidos em um único repositório, com os componentes de interface em comum num pacote compartilhado.',
    points: [
      'Yarn 4 workspaces com um único yarn.lock na raiz, sem orquestrador extra; cada app continua rodando, verificando tipos e gerando build sozinho na própria pasta.',
      'Pacote @personal/shared com os componentes shadcn/ui, hooks e utilitários usados em dois ou nos três apps, estilizados por props: o mesmo Button atende o visual reto do portfólio e o arredondado dos outros dois.',
      'Componentes usados por um único app continuam nele, evitando abstração sem uso.',
      'Testes com Vitest e Testing Library nos três apps e no pacote compartilhado: busca e filtros, integridade dos dados, rotas, links antigos e foco dos dialogs, rodando com um único yarn test na raiz.',
    ],
    parts: [
      { path: 'apps/portfolio', description: 'Este portfólio' },
      {
        path: 'apps/hobbies',
        description: 'Hobbies',
        url: site.hobbiesUrl,
        screens: {
          app: 'hobbies',
          tabLabel: 'Hobbies',
          items: [
            { id: 'inicio', label: 'Início' },
            { id: 'cinema', label: 'Cinema' },
            { id: 'leitura', label: 'Leitura' },
            { id: 'moda', label: 'Moda' },
          ],
        },
      },
      {
        path: 'apps/recipes',
        description: 'Caderno de receitas',
        url: site.recipesUrl,
        screens: {
          app: 'recipes',
          tabLabel: 'Receitas',
          items: [
            { id: 'inicio', label: 'Início' },
            { id: 'bolos', label: 'Categoria Bolos' },
            { id: 'receita', label: 'Receita aberta: Pão Brioche' },
          ],
        },
      },
      { path: 'packages/shared', description: '@personal/shared' },
    ],
    tools: ['Yarn 4 workspaces', 'React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Vitest', 'Testing Library'],
  },
]
