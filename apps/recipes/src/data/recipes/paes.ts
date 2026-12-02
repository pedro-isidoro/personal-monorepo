import type { Recipe } from '../types'

export const paes: Recipe[] = [
  {
    slug: 'pao-brioche',
    title: 'Pão Brioche',
    category: 'paes',
    image: { src: '/images/recipes/pao-brioche.webp', alt: 'Pão brioche dourado, em formato de filão, sobre uma tábua' },
    ingredients: [
      {
        items: [
          { qty: '3 colheres de sopa', item: 'de açúcar refinado' },
          { qty: '10 g', item: 'de fermento biológico seco' },
          { qty: '200 ml', item: 'de água morna' },
          { qty: '1', item: 'ovo' },
          { qty: '3 xícaras', item: 'de farinha de trigo' },
          { qty: '1/2 colher de chá', item: 'de sal' },
          { qty: '2 colheres de sopa', item: 'de óleo' },
          { qty: '1', item: 'gema' },
          { qty: '1 colher de sopa', item: 'de leite' },
        ],
      },
    ],
    steps: [
      'Em um bowl, coloque o açúcar, o fermento e a água morna para ativar o fermento. Deixe agir por 15 minutos, com um pano limpo cobrindo o bowl.',
      'Depois do descanso, adicione a primeira xícara de farinha e o ovo (batido) e misture bem. Adicione a segunda xícara e o sal e misture mais uma vez. Por fim, entre com a última xícara de farinha e o óleo e mexa até incorporar a massa.',
      'Retire a massa do bowl e sove por 3 minutos. Volte a massa para o bowl, cubra e deixe descansar por 30 minutos.',
      'Depois do descanso, sove a massa por mais 10 minutos. Em seguida, abra e modele do seu jeito.',
      'Coloque o pão em uma forma untada e deixe crescer de 30 a 40 minutos, ou até dobrar de tamanho. Enquanto isso, preaqueça o forno a 180 °C.',
      'Depois que o pão crescer, pincele por cima a gema misturada com o leite e asse por 25 minutos, ou até dourar.',
    ],
  },
  {
    slug: 'pao-de-hamburguer',
    title: 'Pão de Hambúrguer',
    category: 'paes',
    image: { src: '/images/recipes/pao-de-hamburguer.webp', alt: 'Pães de hambúrguer dourados, um deles coberto de gergelim' },
    ingredients: [
      {
        title: 'Esponja',
        items: [
          { qty: '120 g', item: 'de leite integral a 35 °C' },
          { qty: '9 g', item: 'de fermento biológico' },
        ],
      },
      {
        title: 'Tangzhong',
        items: [
          { qty: '60 g', item: 'de leite integral' },
          { qty: '27 g', item: 'de água em temperatura ambiente' },
          { qty: '20 g', item: 'de farinha de trigo' },
        ],
      },
      {
        title: 'Massa',
        items: [
          { qty: '320 g', item: 'de farinha de trigo' },
          { qty: '35 g', item: 'de açúcar cristal' },
          { qty: '7 g', item: 'de sal' },
          { qty: '1', item: 'ovo' },
          { qty: '1', item: 'gema' },
          { qty: '42 g', item: 'de manteiga em ponto pomada', note: '(quase derretendo, QUASE)' },
        ],
      },
    ],
    steps: [
      'Primeiro, faça a esponja: misture o leite morno (120 g) e o fermento.',
      'Faça o tangzhong: em fogo baixo, misture o leite (60 g), a água e a farinha (20 g) até dar o ponto, quase grudando na panela. É isso que deixa o pão mais fofinho.',
      'Na batedeira, misture o restante da farinha, o açúcar e o sal. Adicione a esponja e bata um pouco.',
      'Adicione o tangzhong, o ovo e a gema e bata mais um pouco, raspando as laterais do bowl de vez em quando.',
      'Comece a adicionar a manteiga aos poucos e deixe bater por uns 8 minutos.',
      'Passe a massa para a bancada, faça uma bola e deixe descansar em um bowl untado, coberto com um pano, por 1 h 30 min.',
      'Divida a massa em 6 partes iguais, de 100 g cada, e modele bolinhas. Coloque em uma assadeira forrada com papel-manteiga untado, cubra e deixe crescer de 1 h 30 min a 2 h, ou até dobrar de tamanho.',
      'Pincele os pães com ovo batido e asse no forno preaquecido a 190 °C por 17 minutos, ou até dourar. Ao tirar do forno, pincele manteiga derretida por cima.',
    ],
  },
  {
    slug: 'pao-pita',
    title: 'Pão Pita (Pão Sírio)',
    category: 'paes',
    image: { src: '/images/recipes/pao-pita.webp', alt: 'Pães pita empilhados sobre um prato' },
    ingredients: [
      {
        items: [
          { qty: '500 g', item: 'de farinha de trigo' },
          { qty: '300 g', item: 'de água em temperatura ambiente' },
          { qty: '25 g', item: 'de azeite' },
          { qty: '10 g', item: 'de sal' },
          { qty: '5 g', item: 'de fermento biológico seco' },
        ],
      },
    ],
    steps: [
      'Em um bowl, misture a farinha, o sal e o fermento. Entre com o azeite e a água e mexa com uma espátula até não conseguir mais.',
      'Continue misturando com as mãos até a massa parar de grudar nelas.',
      'Passe a massa para a bancada e confira a consistência: ela não pode estar nem muito mole nem muito dura. Se estiver um pouco seca, adicione 1 tampinha de água e trabalhe bem a massa para ela absorver.',
      'Cubra a massa e deixe descansar por 10 minutos. Depois, sove por 10 minutos.',
      'Quando a massa estiver mais lisa, brilhante e elástica, modele uma bola, de forma rústica, e deixe descansar em um bowl untado com azeite por 60 minutos (se estiver calor, apenas 30), até dobrar de tamanho.',
      'Coloque a massa na bancada, pressione um pouco formando um círculo e divida em 8 pedaços de aproximadamente 100 g cada.',
      'Para modelar, pegue um pedaço e, com a parte lisa para baixo, junte as pontas no centro, como uma trouxinha. Vire e gire com a lateral das mãos até formar uma bolinha. Deixe descansar por 15 minutos, coberta com um pano, e repita com os outros pedaços.',
      'Abra as massas na bancada em círculos de até 18 cm de diâmetro. Reserve sobre um pano polvilhado com farinha, cubra e asse na mesma ordem em que abriu.',
      'Esquente uma frigideira no fogão. Vire a massa e coloque na frigideira; depois que formar bolhas, vire e deixe inflar por completo. Aperte com a espátula para sair o ar e vire de novo até dourar.',
    ],
  },
]
