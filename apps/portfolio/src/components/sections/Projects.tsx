import { ArrowUpRight, FolderGit2, Images, X } from 'lucide-react'
import { lazy, Suspense } from 'react'
import { projects, type Project } from '../../content/projects'
import { sectionPath } from '../../content/sections'
import { SectionFrame } from '../layout/SectionFrame'
import { Button } from '@personal/shared/components/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@personal/shared/components/dialog'
import { IconButton } from '@personal/shared/components/icon-button'
import { BrandIcon } from '../ui/BrandIcon'
import { ExternalLink } from '../ui/ExternalLink'
import { PathLabel } from '../ui/PathLabel'

// Swiper e as abas só são baixados quando o dialog abre.
const ProjectScreens = lazy(() => import('./ProjectScreens').then((m) => ({ default: m.ProjectScreens })))

/** Dialog com os prints dos apps do projeto: uma aba por app, cada uma com um carrossel. */
function ScreensDialog({ project }: { project: Project }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <Images aria-hidden className="size-4" />
          Ver telas dos apps
        </Button>
      </DialogTrigger>
      <DialogContent className="fixed inset-0 z-50 flex flex-col bg-surface outline-none data-[state=closed]:animate-[ui-fade-out_150ms_ease-in] data-[state=open]:animate-[ui-fade-in_200ms_ease-out] md:inset-auto md:top-1/2 md:left-1/2 md:max-h-[calc(100dvh-4rem)] md:w-[min(64rem,calc(100vw-4rem))] md:-translate-x-1/2 md:-translate-y-1/2 md:border md:border-line-strong">
        <header className="flex items-start justify-between gap-4 border-b border-line px-4 py-3 md:px-6 md:py-4">
          <div className="min-w-0">
            <PathLabel path={`${project.name}/apps`} />
            <DialogTitle data-autofocus tabIndex={-1} className="mt-2 text-h3 font-medium text-ink outline-none">
              Telas dos apps
            </DialogTitle>
            <DialogDescription className="mt-1 text-sm text-ink-muted">
              Cada slide mostra a mesma tela no desktop e no celular.
            </DialogDescription>
          </div>
          <DialogClose asChild>
            <IconButton label="Fechar" tooltipSide="left">
              <X aria-hidden className="size-4" />
            </IconButton>
          </DialogClose>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-6 md:px-6">
          <Suspense fallback={<p className="py-10 font-mono text-xs text-ink-muted">carregando telas…</p>}>
            <ProjectScreens parts={project.parts} />
          </Suspense>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const headingId = `project-${project.id}`

  return (
    <li>
      <article
        aria-labelledby={headingId}
        className="panel ticks grid gap-8 p-4 md:p-8 lg:grid-cols-[minmax(0,1fr)_20rem]"
      >
        <div>
          <div className="flex items-start gap-4">
            <div className="grid size-12 shrink-0 place-items-center border border-line-strong text-accent">
              <FolderGit2 aria-hidden className="size-5" />
            </div>
            <div className="min-w-0">
              <h3 id={headingId} className="text-h3 font-medium text-ink">
                {project.name}
              </h3>
              <p className="mt-1 font-mono text-xs break-all text-ink-muted">{project.repo}</p>
            </div>
          </div>

          <p className="mt-6 max-w-[68ch] text-ink-muted">{project.summary}</p>

          <ul className="mt-4 max-w-[70ch] space-y-2 text-ink">
            {project.points.map((point) => (
              <li key={point} className="grid grid-cols-[0.75rem_1fr] gap-2">
                <span aria-hidden className="mt-[0.6em] h-px w-2 bg-accent" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <p className="mt-6 font-mono text-xs text-ink-muted">
            <span className="sr-only">Ferramentas: </span>
            {project.tools.join(' · ')}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.parts.some((p) => p.screens) && <ScreensDialog project={project} />}
            <Button asChild variant="outline">
              <ExternalLink href={project.repoUrl}>
                <BrandIcon brand="github" />
                Ver no GitHub
                <ArrowUpRight aria-hidden className="size-4" />
              </ExternalLink>
            </Button>
          </div>
        </div>

        <aside aria-label={`Estrutura do ${project.name}`} className="panel self-start">
          <p className="border-b border-line px-4 py-3 font-mono text-xs text-ink-muted">estrutura/</p>
          <dl className="divide-y divide-line">
            {project.parts.map((part) => (
              <div key={part.path} className="grid gap-1 px-4 py-3 text-sm">
                <dt className="font-mono text-xs leading-5 text-accent-ink">{part.path}</dt>
                <dd className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-ink">
                  {part.description}
                  {part.url && (
                    <ExternalLink
                      href={part.url}
                      className="inline-flex min-h-6 items-center gap-1 font-mono text-xs text-accent-ink underline-offset-4 hover:underline"
                    >
                      Abrir site
                      <span className="sr-only"> {part.description}</span>
                      <ArrowUpRight aria-hidden className="size-3.5" />
                    </ExternalLink>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </article>
    </li>
  )
}

export function Projects() {
  return (
    <SectionFrame id="projetos" path={sectionPath('projetos')} title="Projetos">
      <ul className="space-y-4 lg:pl-[14rem]">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </ul>
    </SectionFrame>
  )
}
