import { Check, CircleAlert } from 'lucide-react'
import { toast } from 'sonner'

export type ToastTone = 'success' | 'error'

/** Mostra um aviso curto. Um aviso novo substitui o anterior. */
export function notify(message: string, tone: ToastTone = 'success') {
  toast.custom(
    () => (
      <div className="panel pointer-events-auto flex max-w-md items-start gap-3 px-4 py-3 text-sm shadow-[0_8px_24px_rgb(41_37_36/0.07)]">
        {tone === 'success' ? (
          <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-ok-ink" />
        ) : (
          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-ink" />
        )}
        <p className="text-ink">{message}</p>
      </div>
    ),
    { id: 'aviso', duration: tone === 'error' ? 7000 : 2600 },
  )
}
