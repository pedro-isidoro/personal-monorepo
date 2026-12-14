import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { locales } from '@personal/shared/lib/i18n'
import { describe, expect, it } from 'vitest'
import { isUsedAtWork } from '../components/sections/highlight'
import { dictionaries } from '../i18n'
import { about, profile } from './profile'
import { education } from './education'
import { experience } from './experience'
import { getProjects, projects, screenImages } from './projects'
import { resumeFor } from './resume'
import { sections } from './sections'
import { site } from './site.config'
import { getStackGroups, stackGroups, stackLabel, type StackId } from './stack'

/** O `yarn test` roda na pasta do app. */
const appDir = process.cwd()

const allStackIds = stackGroups.flatMap((g) => g.items.map((i) => i.id))
const studyGroup = stackGroups.find((g) => g.study)!

describe('stack', () => {
  it('não repete itens entre os grupos', () => {
    expect(new Set(allStackIds).size).toBe(allStackIds.length)
  })

  it('Node.js e Salesforce aparecem só em "Em Estudo / Exploração"', () => {
    expect(studyGroup.title).toBe('Em Estudo / Exploração')
    expect(studyGroup.items.map((i) => i.id)).toEqual(['node', 'salesforce'])
    for (const id of ['node', 'salesforce'] as const) {
      expect(stackGroups.filter((g) => g.items.some((i) => i.id === id))).toEqual([studyGroup])
      expect(isUsedAtWork(id), id).toBe(false)
    }
  })

  it('o grupo de IA tem as ferramentas usadas, e o Codex não é ligado a nenhuma entrega', () => {
    const ai = stackGroups.find((g) => g.id === 'ai')!
    expect(ai.items.map((i) => i.label)).toEqual(['Claude', 'Claude Code', 'Gemini', 'GPT', 'Codex'])
    expect(isUsedAtWork('codex')).toBe(false)
  })
})

describe('experiência', () => {
  it('só cita itens que existem na seção Stack', () => {
    const cited: StackId[] = [...experience.stack, ...experience.deliveries.flatMap((d) => d.stack)]
    for (const id of cited) expect(allStackIds, id).toContain(id)
    for (const id of cited) expect(stackLabel(id)).not.toBe(id)
  })

  it('tem entregas com ids únicos', () => {
    const ids = experience.deliveries.map((d) => d.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})

describe('regras de conteúdo', () => {
  const text = JSON.stringify({ profile, about, education, experience, stackGroups, projects })

  it('não cita Nx, Turborepo nem Redux', () => {
    expect(text).not.toMatch(/\bNx\b|Turborepo|Redux/i)
  })

  it('Node.js e Salesforce só aparecem como estudo no texto do Sobre', () => {
    const paragraph = about.paragraphs.find((p) => p.includes('Node.js'))!
    expect(paragraph).toMatch(/estudo/)
    expect(paragraph).toMatch(/sem experiência profissional/)
  })
})

describe('idiomas', () => {
  /** Marcas de "estudo, sem experiência profissional" em cada idioma. */
  const studyMarks = {
    'pt-BR': [/estudo/, /sem experiência profissional/],
    'pt-PT': [/estudo/, /sem experiência profissional/],
    en: [/study/, /no professional experience/],
  } as const

  it.each(locales)('%s: não cita Nx, Turborepo nem Redux', (locale) => {
    expect(JSON.stringify(dictionaries[locale])).not.toMatch(/\bNx\b|Turborepo|Redux/i)
  })

  it.each(locales)('%s: Node.js e Salesforce só como estudo, sem experiência profissional', (locale) => {
    const t = dictionaries[locale]
    const paragraph = t.about.paragraphs.find((p) => p.includes('Node.js'))!
    for (const mark of studyMarks[locale]) expect(paragraph).toMatch(mark)
    const study = getStackGroups(t).find((g) => g.study)!
    expect(study.items.map((i) => i.id)).toEqual(['node', 'salesforce'])
    for (const mark of studyMarks[locale].slice(1)) expect(study.note).toMatch(mark)
  })

  it.each(locales)('%s: a estrutura do conteúdo é a mesma do pt-BR', (locale) => {
    const t = dictionaries[locale]
    expect(getStackGroups(t).map((g) => g.items.map((i) => i.id))).toEqual(stackGroups.map((g) => g.items.map((i) => i.id)))
    expect(getProjects(t)[0].parts.map((p) => p.path)).toEqual(projects[0].parts.map((p) => p.path))
    expect(t.about.paragraphs).toHaveLength(about.paragraphs.length)
  })
})

describe('seções', () => {
  it('têm ids únicos, usados nas âncoras do menu', () => {
    const ids = sections.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})

describe('links', () => {
  it('apontam para os sites e perfis em produção', () => {
    expect(site.hobbiesUrl).toBe('https://hobbies-lyart.vercel.app')
    expect(site.recipesUrl).toBe('https://recipes-wheat-five.vercel.app')
    expect(site.linkedinUrl).toBe('https://www.linkedin.com/in/pedro-isidoro')
    expect(site.githubUrl).toBe('https://github.com/pedro-isidoro')
  })

  it('o currículo existe em public/', () => {
    expect(existsSync(join(appDir, 'public', site.resume.url))).toBe(true)
  })

  it.each(locales)('%s: o PDF do currículo usado pelo idioma existe em public/', (locale) => {
    const { url } = resumeFor(locale, dictionaries[locale].resume.downloadName)
    expect(existsSync(join(appDir, 'public', url)), url).toBe(true)
  })

  it('usa o PDF do idioma quando ele existe e cai no pt-BR quando não existe', () => {
    expect(resumeFor('pt-BR', 'cv.pdf', [])).toEqual({ url: '/Profile.pdf', downloadName: 'cv.pdf', fallback: false })
    expect(resumeFor('en', 'Resume.pdf', ['/Profile.pdf', '/Profile-en.pdf'])).toEqual({
      url: '/Profile-en.pdf',
      downloadName: 'Resume.pdf',
      fallback: false,
    })
    expect(resumeFor('en', 'Resume.pdf', ['/Profile.pdf'])).toEqual({
      url: site.resume.url,
      downloadName: site.resume.downloadName,
      fallback: true,
    })
    expect(resumeFor('pt-PT', 'cv.pdf', ['/Profile.pdf']).fallback).toBe(true)
  })

  it('os dados estruturados do index.html são JSON válido e listam os três sites', () => {
    const html = readFileSync(join(appDir, 'index.html'), 'utf8')
    const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1]
    const person = JSON.parse(json!) as { url: string; sameAs: string[] }
    expect(person.url).toBe('https://portfolio-2026-lime-rho.vercel.app')
    expect(person.sameAs).toEqual(expect.arrayContaining([site.hobbiesUrl, site.recipesUrl, site.linkedinUrl, site.githubUrl]))
  })
})

describe('projetos', () => {
  it('mostram só o personal-monorepo, com o repositório no GitHub', () => {
    expect(projects.map((p) => p.id)).toEqual(['personal-monorepo'])
    expect(projects[0].repoUrl).toBe('https://github.com/pedro-isidoro/personal-monorepo')
  })

  it('cada tela do dialog tem os prints de desktop e celular em public/', () => {
    const screens = projects.flatMap((p) => p.parts.flatMap((part) => (part.screens ? part.screens.items.map((s) => screenImages(part.screens!.app, s.id)) : [])))
    expect(screens.length).toBeGreaterThan(0)
    for (const { desktop, mobile } of screens) {
      expect(existsSync(join(appDir, 'public', desktop)), desktop).toBe(true)
      expect(existsSync(join(appDir, 'public', mobile)), mobile).toBe(true)
    }
  })

  it('os apps publicados linkam para os sites em produção', () => {
    const urls = projects[0].parts.map((p) => p.url).filter(Boolean)
    expect(urls).toEqual([site.hobbiesUrl, site.recipesUrl])
  })
})
