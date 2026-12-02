/** Dados gerais do site e links externos. */
export const site = {
  name: 'Pedro Isidoro',
  title: 'Hobbies',
  intro:
    'Treino, filmes, livros, música e estilo: o registro do que ocupa meu tempo livre.',
  avatar: { src: '/images/hobbies/avatar.webp', alt: 'Ilustração de Pedro programando no quarto' },
  links: {
    portfolio: 'https://pedro-isidoros-portfolio.vercel.app',
    github: 'https://github.com/pedro-isidoro',
  },
  /** Data em que books.json foi exportado do BYOL. */
  booksExportedAt: '2026-12-02',
} as const

/** Área extra: caderno de receitas, fora do grid principal. */
export const recipes = {
  title: 'Caderno de receitas',
  text: 'Gosto de cozinhar e testar receitas, principalmente doces. Desenvolvi um site para usar como caderno de receitas.',
  url: 'https://recipes-wheat-five.vercel.app',
  image: { src: '/images/hobbies/kitchen.webp', alt: 'Tablet com uma receita aberta na bancada da cozinha' },
} as const
