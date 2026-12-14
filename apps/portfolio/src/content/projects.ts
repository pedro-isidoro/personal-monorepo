import { ptBR, type Dictionary } from '../i18n/pt-BR'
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

type PartId = keyof Dictionary['projects']['monorepo']['parts']

/** Estrutura do projeto; resumo, pontos e rótulos ficam nos dicionários (projects.monorepo). */
const parts: { id: PartId; path: string; url?: string; app?: 'hobbies' | 'recipes'; screens?: string[] }[] = [
  { id: 'portfolio', path: 'apps/portfolio' },
  { id: 'hobbies', path: 'apps/hobbies', url: site.hobbiesUrl, app: 'hobbies', screens: ['inicio', 'cinema', 'leitura', 'moda'] },
  { id: 'recipes', path: 'apps/recipes', url: site.recipesUrl, app: 'recipes', screens: ['inicio', 'bolos', 'receita'] },
  { id: 'shared', path: 'packages/shared' },
]

export function getProjects(t: Dictionary): Project[] {
  const m = t.projects.monorepo
  return [
    {
      id: 'personal-monorepo',
      name: 'personal-monorepo',
      repo,
      repoUrl: `https://github.com/${repo}`,
      summary: m.summary,
      points: m.points,
      parts: parts.map(({ id, path, url, app, screens }) => {
        const shots = app && screens ? m.screens[app] : undefined
        return {
          path,
          description: m.parts[id],
          url,
          screens:
            app && screens && shots
              ? {
                  app,
                  tabLabel: shots.tab,
                  items: screens.map((screen) => ({ id: screen, label: (shots.items as Record<string, string>)[screen] })),
                }
              : undefined,
        }
      }),
      tools: ['Yarn 4 workspaces', 'React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Vitest', 'Testing Library'],
    },
  ]
}

/** Projetos em pt-BR (o idioma padrão). */
export const projects = getProjects(ptBR)
