import type { Recipe } from '../types'

export const recheios: Recipe[] = [
  {
    slug: 'ninho-com-morango',
    title: 'Ninho com Morango',
    category: 'recheios',
    image: {
      src: '/images/recipes/ninho-com-morango.webp',
      alt: 'Recheio cremoso de leite em pó com pedaços de morango, em uma tigela',
    },
    ingredients: [
      {
        title: 'Morangos',
        items: [
          { qty: '300 g', item: 'de morango' },
          { qty: '30 g', item: 'de açúcar cristal' },
        ],
      },
      {
        title: 'Brigadeiro branco',
        items: [
          { qty: '1 caixa', item: 'de leite condensado' },
          { qty: '1/2 caixa', item: 'de creme de leite', note: '(100 g)' },
          { qty: '60 g', item: 'de leite em pó' },
        ],
      },
      {
        title: 'Creme',
        items: [{ qty: '100 ml', item: 'de chantili' }],
      },
    ],
    steps: [
      'Corte os morangos em rodelas ou pedaços, misture com o açúcar e deixe desidratando dentro de uma peneira. Embaixo, coloque um pote: a água que eles soltam, misturada com um pouco de leite, pode molhar a massa do bolo, se quiser.',
      'Agora, o brigadeiro branco: em uma panela antiaderente, coloque o leite condensado, o creme de leite e o leite em pó peneirado e misture até ficar homogêneo.',
      'Em fogo baixo, mexa até conseguir ver o fundo da panela (ponto Moisés). Reserve coberto com plástico-filme, para não formar película.',
      'Em um bowl, bata o chantili até dar o ponto. Adicione o brigadeiro, já frio, e misture muito bem.',
      'Por fim, adicione os pedaços de morango.',
    ],
  },
]
