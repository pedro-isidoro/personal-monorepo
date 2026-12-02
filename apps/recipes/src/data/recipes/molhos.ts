import type { Recipe } from '../types'

export const molhos: Recipe[] = [
  {
    slug: 'molho-cheddar',
    title: 'Molho Cheddar',
    category: 'molhos',
    image: { src: '/images/recipes/molho-cheddar.webp', alt: 'Molho cheddar alaranjado em uma tigela branca' },
    ingredients: [
      {
        items: [
          { qty: '250 g', item: 'de cheddar' },
          { qty: '200 g', item: 'de creme de leite' },
          { qty: '1 colher de sopa', item: 'de manteiga' },
          { item: 'Páprica defumada', note: 'a gosto' },
        ],
      },
    ],
    steps: [
      'Corte o cheddar em pedaços pequenos e reserve.',
      'Em uma panela, coloque a manteiga e o creme de leite e, em fogo baixo para médio, mexa bem até incorporar.',
      'Vá adicionando o cheddar aos poucos e mexa bem até derreter completamente.',
      'Por último, adicione páprica a gosto.',
    ],
  },
  {
    slug: 'molho-ranch',
    title: 'Molho Ranch',
    category: 'molhos',
    image: { src: '/images/recipes/molho-ranch.webp', alt: 'Molho ranch branco, com pontinhos de ervas, em uma tigela' },
    ingredients: [
      {
        items: [
          { qty: '1/2 xícara', item: 'de creme de leite' },
          { qty: '1/2 xícara', item: 'de maionese' },
          { item: 'Suco de 1/2 limão' },
          { item: 'Pimenta-do-reino', note: 'a gosto' },
          { qty: '1 colher de café', item: 'de cebola desidratada' },
          { qty: '1 colher de café', item: 'de salsa desidratada' },
          { qty: '1', item: 'dente de alho' },
          { qty: '1 colher de sopa', item: 'de cebola picada' },
        ],
      },
    ],
    steps: [
      'Coloque todos os ingredientes em um recipiente e bata muito bem com um mixer até incorporar tudo.',
      'Se quiser mais líquido, adicione mais creme de leite.',
      'Se quiser com mais gosto de alho, acrescente 1 dente de cada vez, bata e vá experimentando.',
    ],
  },
  {
    slug: 'molho-rose',
    title: 'Molho Rosé',
    category: 'molhos',
    image: { src: '/images/recipes/molho-rose.webp', alt: 'Molho rosé em uma tigela de madeira' },
    ingredients: [
      {
        items: [
          { qty: '3 colheres de sopa', item: 'de maionese' },
          { qty: '2 colheres de sopa', item: 'de ketchup' },
          { qty: '1 colher de sopa', item: 'de mostarda' },
          { qty: '1 colher de café', item: 'de páprica defumada' },
          { qty: '1 colher de café', item: 'de shoyu' },
          { item: 'Cebolinha', note: 'a gosto' },
        ],
      },
    ],
    steps: [
      'Em um recipiente, coloque todos os ingredientes, menos a cebolinha, e misture muito bem.',
      'Por último, adicione a cebolinha e mexa só até incorporar.',
    ],
  },
  {
    slug: 'molho-branco',
    title: 'Molho Branco',
    category: 'molhos',
    image: { src: '/images/recipes/molho-branco.webp', alt: 'Macarrão penne com molho branco e uma folha de salsinha' },
    ingredients: [
      {
        title: 'Bacon',
        items: [
          { qty: '350 g', item: 'de bacon' },
          { qty: '1/2', item: 'cebola' },
          { qty: '2', item: 'dentes de alho' },
        ],
      },
      {
        title: 'Molho',
        items: [
          { qty: '4', item: 'batatas grandes' },
          { qty: '1/2 xícara', item: 'de requeijão cremoso' },
          { qty: '50 g', item: 'de queijo parmesão' },
          { qty: '25 g', item: 'de queijo brie' },
          { qty: '25 g', item: 'de queijo provolone defumado' },
          { item: 'Sal', note: 'a gosto' },
          { item: 'Pimenta-do-reino', note: 'a gosto' },
        ],
      },
      {
        title: 'Para finalizar',
        items: [{ item: 'Salsinha picada', note: 'a gosto' }],
      },
    ],
    steps: [
      'Pique o bacon em cubinhos e coloque para dourar. Depois acrescente a cebola e o alho picados e refogue bem.',
      'Para o molho, descasque as batatas, corte em cubos e cozinhe com sal.',
      'Antes de escorrer, reserve 1/2 xícara da água do cozimento.',
      'No liquidificador, coloque o requeijão, as batatas, o sal, a pimenta, o parmesão, o brie e o provolone defumado e bata muito bem.',
      'Por fim, despeje o molho sobre o macarrão e cubra com o bacon e a salsinha.',
    ],
    pending: ['A receita reserva 1/2 xícara da água do cozimento, mas não diz em que passo ela entra.'],
  },
]
