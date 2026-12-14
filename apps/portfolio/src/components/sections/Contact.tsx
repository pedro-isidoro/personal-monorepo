import { ArrowUpRight, FileText, Mail } from 'lucide-react'
import type { ReactNode } from 'react'
import { sectionPath } from '../../content/sections'
import { GITHUB_USER, site } from '../../content/site.config'
import { useT } from '../../i18n'
import { SectionFrame } from '../layout/SectionFrame'
import { BrandIcon } from '../ui/BrandIcon'
import { Button } from '@personal/shared/components/button'
import { CopyEmailButton } from '../ui/CopyEmailButton'
import { ExternalLink } from '../ui/ExternalLink'
import { ResumeDialog } from '../ui/ResumeDialog'

function Row({ icon, label, children, action }: { icon: ReactNode; label: string; children: ReactNode; action: ReactNode }) {
  return (
    <li className="grid gap-3 px-4 py-4 md:grid-cols-[1.5rem_7rem_1fr_auto] md:items-center md:gap-4">
      <span className="hidden text-accent md:block">{icon}</span>
      <span className="font-mono text-xs text-ink-muted">{label}</span>
      <span className="min-w-0 break-words text-ink">{children}</span>
      <span>{action}</span>
    </li>
  )
}

export function Contact() {
  const githubDisplay = GITHUB_USER ? `github.com/${GITHUB_USER}` : 'github.com'
  const t = useT()
  const c = t.contact

  return (
    <SectionFrame
      id="contato"
      path={sectionPath('contato', t)}
      title={c.title}
      intro={<p>{c.intro}</p>}
    >
      <ul className="panel divide-y divide-line lg:ml-[14rem]">
        <Row
          icon={<FileText aria-hidden className="size-4" />}
          label={c.resume}
          action={
            <ResumeDialog>
              <Button>
                <FileText aria-hidden className="size-4" />
                {c.viewResume}
              </Button>
            </ResumeDialog>
          }
        >
          <span className="text-sm text-ink-muted">{c.resumeText}</span>
        </Row>
        <Row icon={<Mail aria-hidden className="size-4" />} label={c.email} action={<CopyEmailButton label={c.copy} />}>
          <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center font-mono text-sm underline-offset-4 hover:text-accent-ink hover:underline">
            {site.email}
          </a>
        </Row>
        <Row
          icon={<BrandIcon brand="whatsapp" />}
          label="whatsapp"
          action={
            <Button asChild variant="outline">
              <ExternalLink href={site.whatsappUrl}>
                <BrandIcon brand="whatsapp" />
                {c.whatsappAction}
              </ExternalLink>
            </Button>
          }
        >
          <span className="text-sm text-ink-muted">{c.whatsappText}</span>
        </Row>
        <Row
          icon={<BrandIcon brand="linkedin" />}
          label="linkedin"
          action={
            <Button asChild variant="outline">
              <ExternalLink href={site.linkedinUrl}>
                {c.openProfile}
                <ArrowUpRight aria-hidden className="size-4" />
              </ExternalLink>
            </Button>
          }
        >
          <span className="font-mono text-sm">linkedin.com/in/pedro-isidoro</span>
        </Row>
        <Row
          icon={<BrandIcon brand="github" />}
          label="github"
          action={
            <Button asChild variant="outline">
              <ExternalLink href={site.githubUrl}>
                {c.openGithub}
                <ArrowUpRight aria-hidden className="size-4" />
              </ExternalLink>
            </Button>
          }
        >
          <span className="font-mono text-sm">{githubDisplay}</span>
        </Row>
      </ul>
    </SectionFrame>
  )
}
