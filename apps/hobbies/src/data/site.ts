/** Dados gerais do site e links externos. */
export const site = {
  name: 'Pedro Isidoro',
  title: 'Hobbies',
  intro:
    'Treino, filmes, livros, música e estilo: o registro do que ocupa meu tempo livre.',
  avatar: { src: '/images/hobbies/avatar.webp', alt: 'Pedro de camisa branca e gravata preta, tirando uma foto no espelho' },
  links: {
    portfolio: 'https://portfolio-2026-lime-rho.vercel.app',
    github: 'https://github.com/pedro-isidoro',
  },
} as const

/** Área extra: caderno de receitas, fora do grid principal. */
export const recipes = {
  title: 'Caderno de receitas',
  text: 'Gosto de cozinhar e testar receitas, principalmente doces. Desenvolvi um site para usar como caderno de receitas.',
  url: 'https://recipes-wheat-five.vercel.app',
  image: { src: '/images/hobbies/kitchen.webp', alt: 'Tablet com uma receita aberta na bancada da cozinha' },
} as const
