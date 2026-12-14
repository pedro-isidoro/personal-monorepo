import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { site } from '../../content/site.config'
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard'
import { useT } from '../../i18n'
import { notify } from '../../lib/notify'
import { Button } from '@personal/shared/components/button'

interface CopyEmailButtonProps {
  variant?: 'default' | 'outline' | 'ghost'
  label?: string
  className?: string
}

export function CopyEmailButton({ variant = 'outline', label, className }: CopyEmailButtonProps) {
  const copy = useCopyToClipboard()
  const { copyEmail: text } = useT()
  const [copied, setCopied] = useState(false)

  async function handleClick() {
    const ok = await copy(site.email)
    if (ok) {
      setCopied(true)
      notify(text.copied(site.email))
      window.setTimeout(() => setCopied(false), 2000)
    } else {
      notify(text.failed(site.email), 'error')
    }
  }

  const Icon = copied ? Check : Copy
  return (
    <Button type="button" variant={variant} onClick={handleClick} className={className}>
      <Icon aria-hidden className={`size-4 ${copied ? 'text-ok-ink' : ''}`} />
      {label ?? text.label}
    </Button>
  )
}
