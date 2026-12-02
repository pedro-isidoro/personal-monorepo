import { Link } from 'react-router'
import { Button } from '@personal/shared/components/button'

export function NotFoundPage() {
  return (
    <main id="conteudo" className="mx-auto flex w-full max-w-6xl flex-col items-start gap-4 px-5 py-20 md:px-8">
      <p className="text-sm font-medium text-ink-muted">Erro 404</p>
      <h1 className="text-4xl">Esta página não existe</h1>
      <p className="max-w-[48ch] text-ink-muted">O endereço pode ter mudado. Os hobbies estão todos na página inicial.</p>
      <Button asChild>
        <Link to="/">
          Voltar para o início
        </Link>
      </Button>
    </main>
  )
}
