import { createContext, useContext, type ComponentProps } from 'react'
import { cn } from '../lib/utils'

/** center: texto centralizado (hobbies); start: alinhado à esquerda, com ações abaixo (receitas). */
export type EmptyAlign = 'center' | 'start'

const AlignContext = createContext<EmptyAlign>('center')

const styles = {
  center: {
    root: 'rounded-2xl border border-dashed border-line-strong bg-surface px-6 py-10 text-center',
    title: 'font-display text-lg font-semibold',
    description: 'mx-auto mt-2 max-w-[48ch] text-sm text-ink-muted',
  },
  start: {
    root: 'flex flex-col items-start gap-3 rounded-2xl border border-dashed border-line-strong bg-surface px-6 py-10',
    title: 'font-display text-xl font-semibold',
    description: 'text-ink-muted',
  },
} satisfies Record<EmptyAlign, Record<'root' | 'title' | 'description', string>>

/** Empty do shadcn/ui: estado vazio com borda tracejada; título e descrição seguem o `align`. */
export function Empty({ align = 'center', className, ...props }: ComponentProps<'div'> & { align?: EmptyAlign }) {
  return (
    <AlignContext.Provider value={align}>
      <div data-slot="empty" data-align={align} className={cn(styles[align].root, className)} {...props} />
    </AlignContext.Provider>
  )
}

export function EmptyTitle({ className, ...props }: ComponentProps<'p'>) {
  const align = useContext(AlignContext)
  return <p data-slot="empty-title" className={cn(styles[align].title, className)} {...props} />
}

/** No centro é um <div> (aceita blocos dentro); à esquerda, um <p>. */
export function EmptyDescription({ className, ...props }: ComponentProps<'div'>) {
  const align = useContext(AlignContext)
  const Comp = align === 'center' ? 'div' : 'p'
  return <Comp data-slot="empty-description" className={cn(styles[align].description, className)} {...props} />
}

export function EmptyContent({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="empty-content" className={cn('flex flex-wrap gap-2 pt-1', className)} {...props} />
}
