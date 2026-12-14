import type { CategoryId } from '../data/types'
import { plural } from '../lib/recipes'

/**
 * Textos do app em pt-BR. É a fonte do tipo `Dictionary`: pt-PT e en precisam ter as mesmas chaves.
 * As receitas (títulos, ingredientes e passos) ficam em data/recipes, só em português.
 */
export const ptBR = {
  site: {
    title: 'Minhas Receitas',
    intro: 'As receitas que mais faço em casa, anotadas do meu jeito. Busque pelo nome ou por um ingrediente que você tem aí.',
    about: {
      title: 'Sobre mim',
      text: [
        'Eu me chamo Pedro Isidoro. Fora do código, cozinhar é um dos meus hobbies preferidos, principalmente quando o assunto é doce.',
        'Este site é o meu caderno de receitas: guardo aqui o que já testei e gosto de repetir, do jeito que faço em casa.',
      ],
      imageAlt: 'Ilustração de Pedro de avental, em uma cozinha',
    },
  },
  skipLink: 'Pular para as receitas',
  newTab: '(abre em nova aba)',
  header: {
    sections: 'Seções',
    recipes: 'Receitas',
    about: 'Sobre mim',
    lightTheme: 'Usar tema claro',
    darkTheme: 'Usar tema escuro',
  },
  footer: {
    contacts: 'Contatos',
    links: { portfolio: 'Portfólio', github: 'GitHub', linkedin: 'LinkedIn', instagram: 'Instagram', whatsapp: 'WhatsApp' },
  },
  notFound: {
    kicker: 'Erro 404',
    title: 'Esta página não existe',
    text: 'O endereço pode ter mudado. Todas as receitas estão na página inicial.',
    action: 'Ver todas as receitas',
  },
  categories: {
    paes: { label: 'Pães', singular: 'Pão' },
    salgados: { label: 'Salgados', singular: 'Salgado' },
    bolos: { label: 'Bolos', singular: 'Bolo' },
    doces: { label: 'Doces', singular: 'Doce' },
    molhos: { label: 'Molhos', singular: 'Molho' },
    recheios: { label: 'Recheios', singular: 'Recheio' },
  } satisfies Record<CategoryId, { label: string; singular: string }>,
  list: {
    heading: 'Receitas',
    categoryTabs: 'Categoria',
    all: 'Todas',
    count: (n: number) => plural(n, 'receita', 'receitas'),
    inCategory: (category: string) => `em ${category}`,
    withQuery: (query: string) => `com “${query}”`,
  },
  search: {
    label: 'Buscar por receita ou ingrediente',
    placeholder: 'Ex.: chocolate, fermento, maçã',
    clear: 'Limpar busca',
  },
  card: {
    ingredients: (n: number) => plural(n, 'ingrediente', 'ingredientes'),
    steps: (n: number) => plural(n, 'passo', 'passos'),
    uses: 'Leva:',
    more: (n: number) => `e mais ${n}`,
    open: 'Ver receita',
  },
  empty: {
    noMatch: (query: string, category: string | null) => `Nenhuma receita ${category ? `de ${category} ` : ''}com “${query}”`,
    noMatchHint: 'Confira a grafia ou tente outro ingrediente.',
    emptyCategory: (category: string | null) => `Ainda não há ${category ?? 'receitas'} por aqui`,
    emptyCategoryHint: 'Essa parte do caderno ainda está em branco.',
    clear: 'Limpar busca',
    showAll: 'Ver todas as categorias',
  },
  recipe: {
    prev: 'Receita anterior',
    next: 'Próxima receita',
    positionSr: ', receita ',
    position: (position: number, total: number) => `${position} de ${total}`,
    close: 'Fechar receita',
    wakeLockOn: 'Tela ligada',
    wakeLockOff: 'Manter tela ligada',
    reset: 'Desmarcar tudo',
    sectionsNav: 'Seções da receita',
    ingredients: 'Ingredientes',
    method: 'Modo de preparo',
    pending: 'Falta anotar',
    tip: 'Dica',
    gathered: (count: number, total: number) => `${count} de ${total} separados`,
    done: (count: number, total: number) => `${count} de ${total} feitos`,
    stepHint: 'Toque num passo para marcar como feito.',
    step: (n: number) => `Passo ${n}: `,
    related: (category: string) => `Mais ${category.toLowerCase()}`,
    pager: 'Outras receitas',
    pagerPrev: 'Anterior',
    pagerNext: 'Próxima',
  },
}

export type Dictionary = typeof ptBR
