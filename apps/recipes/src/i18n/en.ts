import { plural } from '../lib/recipes'
import type { Dictionary } from './pt-BR'

/** Inglês. As receitas continuam em português (o texto de abertura avisa). */
export const en: Dictionary = {
  site: {
    title: 'My Recipes',
    intro:
      'The recipes I make most at home, written down my way. Search by name or by an ingredient you have on hand. The recipes themselves are written in Portuguese.',
    about: {
      title: 'About me',
      text: [
        'My name is Pedro Isidoro. Outside of code, cooking is one of my favorite hobbies, especially when it comes to desserts.',
        'This site is my recipe notebook: I keep here what I have already tried and like to make again, just the way I do it at home.',
      ],
      imageAlt: 'Illustration of Pedro wearing an apron, in a kitchen',
    },
  },
  skipLink: 'Skip to the recipes',
  newTab: '(opens in a new tab)',
  header: {
    sections: 'Sections',
    recipes: 'Recipes',
    about: 'About me',
    lightTheme: 'Use light theme',
    darkTheme: 'Use dark theme',
  },
  footer: {
    contacts: 'Contact',
    links: { portfolio: 'Portfolio', github: 'GitHub', linkedin: 'LinkedIn', instagram: 'Instagram', whatsapp: 'WhatsApp' },
  },
  notFound: {
    kicker: 'Error 404',
    title: 'This page does not exist',
    text: 'The address may have changed. All the recipes are on the home page.',
    action: 'See all recipes',
  },
  categories: {
    paes: { label: 'Breads', singular: 'Bread' },
    salgados: { label: 'Savory snacks', singular: 'Savory snack' },
    bolos: { label: 'Cakes', singular: 'Cake' },
    doces: { label: 'Sweets', singular: 'Sweet' },
    molhos: { label: 'Sauces', singular: 'Sauce' },
    recheios: { label: 'Fillings', singular: 'Filling' },
  },
  list: {
    heading: 'Recipes',
    categoryTabs: 'Category',
    all: 'All',
    count: (n) => plural(n, 'recipe', 'recipes'),
    inCategory: (category) => `in ${category}`,
    withQuery: (query) => `matching “${query}”`,
  },
  search: {
    label: 'Search by recipe or ingredient',
    placeholder: 'E.g.: chocolate, fermento, maçã',
    clear: 'Clear search',
  },
  card: {
    ingredients: (n) => plural(n, 'ingredient', 'ingredients'),
    steps: (n) => plural(n, 'step', 'steps'),
    uses: 'Uses:',
    more: (n) => `and ${n} more`,
    open: 'View recipe',
  },
  empty: {
    noMatch: (query, category) => `No recipes ${category ? `in ${category} ` : ''}matching “${query}”`,
    noMatchHint: 'Check the spelling or try another ingredient (in Portuguese).',
    emptyCategory: (category) => `No ${category ?? 'recipes'} here yet`,
    emptyCategoryHint: 'This part of the notebook is still blank.',
    clear: 'Clear search',
    showAll: 'See all categories',
  },
  recipe: {
    prev: 'Previous recipe',
    next: 'Next recipe',
    positionSr: ', recipe ',
    position: (position, total) => `${position} of ${total}`,
    close: 'Close recipe',
    wakeLockOn: 'Screen stays on',
    wakeLockOff: 'Keep screen on',
    reset: 'Uncheck all',
    sectionsNav: 'Recipe sections',
    ingredients: 'Ingredients',
    method: 'Method',
    pending: 'Still to note down',
    tip: 'Tip',
    gathered: (count, total) => `${count} of ${total} gathered`,
    done: (count, total) => `${count} of ${total} done`,
    stepHint: 'Tap a step to mark it as done.',
    step: (n) => `Step ${n}: `,
    related: (category) => `More ${category.toLowerCase()}`,
    pager: 'Other recipes',
    pagerPrev: 'Previous',
    pagerNext: 'Next',
  },
}
