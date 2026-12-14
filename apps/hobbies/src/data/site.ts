/** Dados gerais do site e links externos. Os textos ficam nos dicionários (src/i18n). */
export const site = {
  name: 'Pedro Isidoro',
  avatar: { src: '/images/hobbies/avatar.webp' },
  links: {
    portfolio: 'https://portfolio-2026-lime-rho.vercel.app',
    github: 'https://github.com/pedro-isidoro',
  },
} as const

/** Área extra: caderno de receitas, fora do grid principal (textos em `recipes` nos dicionários). */
export const recipes = {
  url: 'https://recipes-wheat-five.vercel.app',
} as const
