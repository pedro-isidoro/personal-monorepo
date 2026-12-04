/**
 * Sincronização do site de hobbies: `yarn sync` (dentro de apps/hobbies) ou o workflow sync-hobbies.
 *
 *   yarn sync                         todas as fontes
 *   yarn sync --source=letterboxd     uma fonte (pode repetir, ou separar por vírgula)
 *   yarn sync --dry-run               busca e mostra o que mudaria, sem gravar nada
 *
 * Ambiente: BYOS_API_URL, BYOS_FEED_TOKEN, BYOL_API_URL, BYOL_FEED_TOKEN (sem eles a fonte é pulada),
 * HOBBIES_HIDE_TERMS (termos sensíveis, separados por vírgula) e SYNC_REPORT_PATH (relatório em Markdown).
 * Os tokens vêm só do ambiente (secrets do GitHub); nunca de arquivo.
 */
import { resolve } from 'node:path'
import type { SyncSource } from '../../src/data/types.ts'
import { runSync, SOURCES } from './run.ts'

export interface CliOptions {
  sources: SyncSource[]
  dryRun: boolean
}

export function parseArgs(argv: readonly string[]): CliOptions {
  const sources = new Set<SyncSource>()
  let dryRun = false
  for (const arg of argv) {
    if (arg === '--dry-run') {
      dryRun = true
    } else if (arg.startsWith('--source=')) {
      for (const name of arg.slice('--source='.length).split(',')) {
        if (!(SOURCES as readonly string[]).includes(name)) throw new Error(`fonte desconhecida: ${name} (use ${SOURCES.join(', ')})`)
        sources.add(name as SyncSource)
      }
    } else {
      throw new Error(`opção desconhecida: ${arg}`)
    }
  }
  return { sources: sources.size ? SOURCES.filter((source) => sources.has(source)) : [...SOURCES], dryRun }
}

async function main() {
  let options: CliOptions
  try {
    options = parseArgs(process.argv.slice(2))
  } catch (error) {
    console.error((error as Error).message)
    process.exitCode = 2
    return
  }
  const reports = await runSync(options, {
    appRoot: resolve(import.meta.dirname, '..', '..'),
    env: process.env,
    now: () => new Date(),
    log: (line) => console.log(line),
  })
  const attempted = reports.filter((report) => report.status !== 'skipped')
  // Falha só quando nenhuma fonte tentada deu certo; uma fonte fora do ar não impede o PR das outras.
  if (attempted.length > 0 && attempted.every((report) => report.status === 'stale')) process.exitCode = 1
  if (options.dryRun) console.log('(dry-run: nada foi gravado)')
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(import.meta.filename)) await main()
