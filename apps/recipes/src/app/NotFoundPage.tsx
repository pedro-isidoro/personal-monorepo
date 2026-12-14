import { Link } from 'react-router'
import { Button } from '@personal/shared/components/button'
import { useT } from '../i18n'

export function NotFoundPage() {
  const { notFound } = useT()
  return (
    <main id="receitas" className="mx-auto flex w-full max-w-6xl flex-col items-start gap-4 px-4 py-20 md:px-8">
      <p className="text-sm font-medium text-ink-muted">{notFound.kicker}</p>
      <h1 className="text-4xl">{notFound.title}</h1>
      <p className="max-w-[48ch] text-ink-muted">{notFound.text}</p>
      <Button asChild>
        <Link to="/">
          {notFound.action}
        </Link>
      </Button>
    </main>
  )
}
