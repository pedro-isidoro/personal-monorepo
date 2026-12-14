import { ArrowUpRight, FolderGit2, Images } from 'lucide-react'
import { lazy, Suspense } from 'react'
import { getProjects, type Project } from '../../content/projects'
import { sectionPath } from '../../content/sections'
import { useT } from '../../i18n'
import { SectionFrame } from '../layout/SectionFrame'
import { Button } from '@personal/shared/components/button'
import { Dialog, DialogTrigger } from '@personal/shared/components/dialog'
import { BrandIcon } from '../ui/BrandIcon'
import { DialogPanel } from '../ui/DialogPanel'
import { ExternalLink } from '../ui/ExternalLink'

// Swiper e as abas só são baixados quando o dialog abre.
const ProjectScreens = lazy(() => import('./ProjectScreens').then((m) => ({ default: m.ProjectScreens })))

/** Dialog com os prints dos apps do projeto: uma aba por app, cada uma com um carrossel. */
function ScreensDialog({ project }: { project: Project }) {
  const { projects: p } = useT()
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <Images aria-hidden className="size-4" />
          {p.viewScreens}
        </Button>
      </DialogTrigger>
      <DialogPanel
        path={`${project.name}/apps`}
        title={p.screensTitle}
        description={p.screensDescription}
      >
        <Suspense fallback={<p className="py-10 font-mono text-xs text-ink-muted">{p.loadingScreens}</p>}>
          <ProjectScreens parts={project.parts} />
        </Suspense>
      </DialogPanel>
    </Dialog>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const headingId = `project-${project.id}`
  const { projects: p } = useT()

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
            <span className="sr-only">{p.toolsLabel}</span>
            {project.tools.join(' · ')}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.parts.some((p) => p.screens) && <ScreensDialog project={project} />}
            <Button asChild variant="outline">
              <ExternalLink href={project.repoUrl}>
                <BrandIcon brand="github" />
                {p.viewGithub}
                <ArrowUpRight aria-hidden className="size-4" />
              </ExternalLink>
            </Button>
          </div>
        </div>

        <aside aria-label={p.structureLabel(project.name)} className="panel self-start">
          <p className="border-b border-line px-4 py-3 font-mono text-xs text-ink-muted">{p.structureFile}</p>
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
                      {p.openSite}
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
  const t = useT()
  const projects = getProjects(t)
  return (
    <SectionFrame id="projetos" path={sectionPath('projetos', t)} title={t.projects.title}>
      <ul className="space-y-4 lg:pl-[14rem]">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </ul>
    </SectionFrame>
  )
}
