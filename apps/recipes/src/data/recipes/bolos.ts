import type { Recipe } from '../types'

export const bolos: Recipe[] = [
  {
    slug: 'bolo-de-chocolate',
    title: 'Bolo de Chocolate',
    category: 'bolos',
    image: { src: '/images/recipes/bolo-de-chocolate.webp', alt: 'Bolo de chocolate redondo, com uma fatia cortada' },
    ingredients: [
      {
        items: [
          { qty: '100 g', item: 'de manteiga' },
          { qty: '230 g', item: 'de açúcar cristal' },
          { qty: '3', item: 'ovos' },
          { qty: '200 g', item: 'de farinha de trigo' },
          { qty: '200 ml', item: 'de leite' },
          { qty: '6 colheres de sopa', item: 'de chocolate em pó' },
          { qty: '1 colher de sopa', item: 'de fermento em pó' },
        ],
      },
    ],
    steps: [
      'Unte uma forma de sua escolha com spray desmoldante, manteiga ou o que preferir.',
      'Na batedeira, bata bem a manteiga e o açúcar. Em seguida, adicione os ovos e bata até ficar homogêneo.',
      'Adicione a farinha (peneirada) e o leite, intercalando os dois (ex.: 50 de um e 50 do outro) e misturando aos poucos com a ajuda de uma espátula.',
      'Adicione o chocolate, também aos poucos. Por fim, coloque o fermento e misture até ter uma massa lisa e uniforme.',
      'Passe a massa para a forma e asse no forno preaquecido a 180 °C por 30 minutos, ou até você achar que está pronto.',
    ],
  },
  {
    slug: 'cupcake-de-cenoura',
    title: 'Cupcake de Cenoura',
    category: 'bolos',
    image: {
      src: '/images/recipes/cupcake-de-cenoura.webp',
      alt: 'Cupcakes de cenoura com cobertura de chocolate, em forminhas de papel',
    },
    ingredients: [
      {
        items: [
          { qty: '1/2 xícara', item: 'de óleo' },
          { qty: '2', item: 'ovos' },
          { qty: '200 g', item: 'de cenoura' },
          { qty: '1 pitada', item: 'de sal' },
          { qty: '1 xícara', item: 'de açúcar cristal' },
          { qty: '1 xícara e 1/2', item: 'de farinha de trigo' },
          { qty: '1 colher de sopa', item: 'de fermento em pó' },
        ],
      },
    ],
    steps: [
      'Descasque as cenouras e corte em rodelas. Coloque no liquidificador com o óleo, os ovos e o sal e bata até formar uma massa bem lisinha.',
      'Passe a massa para um bowl, adicione o açúcar e bata com um fouet até dissolver bem. Em seguida, adicione a farinha peneirada e o fermento e mexa até formar uma massa homogênea e lisa.',
      'Coloque a massa em uma forma própria untada ou em forminhas de papel.',
      'Asse no forno preaquecido entre 180 °C e 220 °C até chegar no ponto da sua preferência.',
    ],
  },
  {
    slug: 'cupcake-de-chocolate',
    title: 'Cupcake de Chocolate',
    category: 'bolos',
    image: {
      src: '/images/recipes/cupcake-de-chocolate.webp',
      alt: 'Cupcakes de chocolate, alguns com cobertura de chocolate',
    },
    ingredients: [
      {
        items: [
          { qty: '200 ml', item: 'de leite' },
          { qty: '140 g', item: 'de óleo' },
          { qty: '2', item: 'ovos' },
          { qty: '280 g', item: 'de farinha de trigo' },
          { qty: '200 g', item: 'de açúcar cristal' },
          { qty: '100 g', item: 'de chocolate em pó' },
          { qty: '12 g', item: 'de fermento em pó' },
        ],
      },
    ],
    steps: [
      'Em um bowl, coloque o leite, o óleo e os ovos e bata com um fouet até ficar homogêneo.',
      'Adicione o açúcar, o chocolate e a farinha, peneirados, e o fermento. Bata muito bem até formar uma massa lisa, homogênea e brilhante.',
      'Coloque a massa em uma forma própria untada ou em forminhas de papel. Se quiser pesar: com 40 g de massa por cupcake, rende aproximadamente 24 unidades.',
      'Asse no forno preaquecido entre 180 °C e 220 °C até chegar no ponto da sua preferência.',
    ],
  },
  {
    slug: 'pao-de-lo',
    title: 'Bolo Pão de Ló',
    category: 'bolos',
    image: {
      src: '/images/recipes/pao-de-lo.webp',
      alt: 'Pão de ló montado como bolo, coberto de chantili e gotas de chocolate',
    },
    ingredients: [
      {
        items: [
          { qty: '5', item: 'ovos' },
          { qty: '230 g', item: 'de açúcar cristal' },
          { qty: '200 g', item: 'de farinha de trigo' },
          { qty: '1 colher de sopa', item: 'de essência de baunilha' },
        ],
      },
    ],
    steps: [
      'Unte uma forma de sua escolha com spray desmoldante, manteiga ou o que preferir e forre o fundo com uma folha de papel-manteiga. Deixe o forno ligado a 180 °C para preaquecer.',
      'Na batedeira (ou em um bowl de vidro), bata muito bem os ovos e o açúcar por cerca de 15 minutos, até a mistura crescer bastante e ficar quase branca. É esse processo que faz a massa crescer, porque ela fica aerada.',
      'Entre com a essência de baunilha, ou outro ingrediente de sua escolha para dar aroma à massa (como raspas de laranja).',
      'Entre com 1/3 da farinha peneirada e misture com um fouet, devagar e de baixo para cima, para não perder o ar da massa. Depois de incorporar, repita com o restante da farinha.',
      'Despeje a massa com cuidado na forma preparada e leve ao forno preaquecido.',
      'Para ver o ponto, não use palito: aperte a massa de leve com a ponta do dedo. Se ela não voltar, você ouvir umas bolinhas estourando e as laterais estiverem do seu gosto, o pão de ló está pronto.',
    ],
  },
]
