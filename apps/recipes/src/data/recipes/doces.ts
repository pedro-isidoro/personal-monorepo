import type { Recipe } from '../types'

export const doces: Recipe[] = [
  {
    slug: 'torta-de-maca',
    title: 'Torta de Maçã',
    category: 'doces',
    image: { src: '/images/recipes/torta-de-maca.webp', alt: 'Torta de maçã com cobertura de massa trançada' },
    ingredients: [
      {
        title: 'Recheio',
        items: [
          { qty: '6', item: 'maçãs grandes ou 12 pequenas' },
          { qty: '65 g', item: 'de açúcar mascavo' },
          { qty: '25 g', item: 'de açúcar cristal' },
          { qty: '45 g', item: 'de manteiga sem sal' },
          { qty: '1 colher de sopa', item: 'de canela em pó' },
          { qty: '1 colher de sopa', item: 'de amido de milho' },
          { item: 'Suco de 1/2 limão' },
          { item: 'Noz-moscada', note: 'a gosto' },
        ],
      },
      {
        title: 'Massa',
        items: [
          { qty: '300 g', item: 'de farinha de trigo' },
          { qty: '180 g', item: 'de manteiga sem sal' },
          { qty: '60 g', item: 'de água gelada' },
          { qty: '1 pitada', item: 'de sal' },
          { qty: '2 colheres de sopa', item: 'de açúcar cristal' },
        ],
      },
    ],
    steps: [
      'Para o recheio, descasque as maçãs e tire o miolo. Corte do jeito que preferir, de preferência em pedaços médios para pequenos, e reserve.',
      'Em uma frigideira funda, coloque a manteiga, as maçãs, os dois açúcares, a canela, a noz-moscada e o suco do limão.',
      'Em fogo baixo, mexa até chegar num ponto parecido com caramelo. Entre com o amido de milho, continue mexendo até incorporar e reserve.',
      'Para a massa, coloque no processador a farinha, o sal, as colheres de açúcar, a manteiga gelada e a água gelada e misture bem até virar uma "areia mais grossa". Se não tiver processador, misture com uma espátula ou com as mãos, mas pouco, para não esquentar a massa.',
      'Deixe a massa descansar por 30 minutos na geladeira, dentro de um saco ou bowl.',
      'Abra a massa e divida na metade. Com uma metade, corte a base no formato e tamanho que preferir e faça furos no fundo; a outra metade vai cobrir a torta.',
      'Com a base montada, coloque o recheio reservado. Por cima, faça um trançado com a massa ou apenas abra a massa e cubra, sem esquecer de fazer furinhos. Deixe descansar na geladeira por 10 minutos.',
      'Pincele gema de ovo por cima, polvilhe um pouco de açúcar cristal e asse no forno preaquecido entre 210 °C e 225 °C por 25 minutos, ou até dourar.',
    ],
  },
  {
    slug: 'carolina-recheada',
    title: 'Carolina Recheada',
    category: 'doces',
    image: { src: '/images/recipes/carolina-recheada.webp', alt: 'Carolinas cobertas de chocolate sobre papel-alumínio' },
    ingredients: [
      {
        items: [
          { qty: '400 ml', item: 'de água' },
          { qty: '30 g', item: 'de açúcar cristal' },
          { qty: '5 g', item: 'de sal' },
          { qty: '30 g', item: 'de leite em pó' },
          { qty: '150 g', item: 'de margarina' },
          { qty: '360 g', item: 'de farinha de trigo' },
          { qty: '4 a 6', item: 'ovos' },
        ],
      },
    ],
    steps: [
      'Em uma panela, coloque a água, o açúcar, o sal, o leite em pó e a margarina e misture em fogo baixo até ficar homogêneo.',
      'Quando ferver, entre com a farinha peneirada e misture bem até incorporar e começar a pegar no fundo da panela. Desligue o fogo.',
      'Reserve e deixe esfriar. Se quiser adiantar, bata a massa na batedeira até sair todo o vapor e ela esfriar.',
      'Adicione os ovos um a um, batendo na batedeira até incorporar à massa.',
      'Coloque a massa em um saco de confeiteiro.',
      'Em uma forma untada e enfarinhada, modele a massa do jeito que preferir, deixando alguns milímetros de distância para crescer.',
      'Asse no forno preaquecido a 180 °C.',
      'Para o recheio, use o que preferir: doce de leite, chocolate, creme de confeiteiro. Fique à vontade.',
      'Para a cobertura, derreta o chocolate, mergulhe só a parte de cima da carolina e deixe secar até endurecer.',
    ],
    pending: ['O tempo de forno não foi anotado na receita original.'],
  },
  {
    slug: 'torta-cookie',
    title: 'Torta Cookie Recheada',
    category: 'doces',
    image: { src: '/images/recipes/torta-cookie.webp', alt: 'Torta cookie assada em forma quadrada, com gotas de chocolate' },
    ingredients: [
      {
        items: [
          { qty: '200 g', item: 'de manteiga sem sal gelada' },
          { qty: '1 xícara', item: 'de açúcar mascavo' },
          { qty: '1/2 xícara', item: 'de açúcar cristal' },
          { qty: '1 colher de sopa', item: 'de baunilha', note: '(extrato ou essência)' },
          { qty: '1', item: 'ovo' },
          { qty: '2 xícaras e 1/2', item: 'de farinha de trigo' },
          { qty: '1 colher de chá', item: 'de bicarbonato de sódio' },
          { qty: '1 pitada', item: 'de sal' },
          { qty: '1 xícara', item: 'de gotas de chocolate' },
        ],
      },
    ],
    steps: [
      'Na batedeira, bata muito bem a manteiga, os açúcares e a baunilha até ficar bem homogêneo. Acrescente o ovo e bata até misturar por igual.',
      'Entre com a farinha, o bicarbonato e o sal e misture com uma espátula até ter uma massa bem uniforme.',
      'Acrescente as gotas de chocolate e misture bem.',
      'Em uma forma de fundo removível, pressione bem uma parte da massa no fundo e nas laterais. Reserve o resto para cobrir a torta.',
      'Coloque o recheio da sua preferência (Nutella, brigadeiro, chocolate derretido) sobre a massa e cubra com a massa reservada.',
      'Asse no forno preaquecido a 180 °C por 35 a 40 minutos, ou até dourar as laterais. Deixe esfriar: a torta fica mais crocante depois de descansar.',
    ],
    tips: ['Para variar, use uma forma de cupcake: modele e recheie a massa em cada cavidade para fazer minitortas.'],
  },
  {
    slug: 'torta-de-frutas-vermelhas',
    title: 'Torta de Frutas Vermelhas',
    category: 'doces',
    image: {
      src: '/images/recipes/torta-de-frutas-vermelhas.webp',
      alt: 'Torta de frutas vermelhas com massa em treliça, com uma fatia cortada',
    },
    ingredients: [
      {
        title: 'Recheio',
        items: [
          { qty: '450 g', item: 'de frutas vermelhas' },
          { qty: '200 g', item: 'de açúcar cristal' },
          { item: 'Raspas de limão-siciliano' },
          { item: 'Suco de 1 limão' },
          { qty: '2 colheres de sopa', item: 'de amido de milho' },
        ],
      },
      {
        title: 'Massa',
        items: [
          { qty: '1 xícara e 1/2', item: 'de farinha de trigo' },
          { qty: '1/3 de xícara', item: 'de açúcar cristal' },
          { qty: '1/2 colher de chá', item: 'de fermento em pó' },
          { qty: '100 g', item: 'de manteiga sem sal gelada' },
          { qty: '1', item: 'ovo' },
          { qty: '1', item: 'gema' },
        ],
      },
    ],
    steps: [
      'Para a massa, coloque em um bowl a farinha, o açúcar (da xícara), o fermento e a manteiga e misture com as mãos até parecer areia grossa. Adicione o ovo e mexa bem; depois a gema, mexendo até incorporar tudo.',
      'Modele uma bola, embrulhe em plástico-filme e leve à geladeira.',
      'Para o recheio, coloque em uma frigideira funda as frutas vermelhas, o açúcar, as raspas e o suco do limão e misture em fogo baixo até incorporar.',
      'Entre com o amido de milho diluído em água e misture até engrossar, no ponto de geleia. Reserve.',
      'Para abrir a massa, use dois sacos plásticos: coloque a massa sobre um deles e divida em 2 partes, uma para a base e outra para o topo. Abra uma e forre a forma; abra a outra e faça o topo do jeito que preferir. Leve à geladeira.',
      'Coloque o recheio sobre a massa da base e cubra com o topo.',
      'Pincele gema com um pouco de água por cima e asse no forno preaquecido a 180 °C por 30 minutos, ou até dourar.',
    ],
    tips: ['Se preferir, use a massa da Torta de Maçã.'],
  },
  {
    slug: 'torta-do-pica-pau',
    title: 'Torta do Pica-Pau',
    category: 'doces',
    image: {
      src: '/images/recipes/torta-do-pica-pau.webp',
      alt: 'Embalagem aberta de uma torta ButterScotchy e, abaixo, uma cena do desenho do Pica-Pau',
      position: 'center top',
    },
    ingredients: [
      {
        title: 'Base',
        items: [
          { qty: '350 g', item: 'de bolacha amanteigada' },
          { qty: '100 g', item: 'de manteiga sem sal' },
        ],
      },
      {
        title: 'Recheio',
        items: [
          { qty: '4 colheres de sopa', item: 'de manteiga' },
          { qty: '3 colheres de sopa', item: 'de farinha' },
          { qty: '1 xícara', item: 'de leite' },
          { qty: '3/4 de xícara', item: 'de açúcar mascavo' },
          { qty: '1 colher de chá', item: 'de baunilha', note: '(extrato ou essência)' },
          { qty: '1 pitada', item: 'de sal' },
        ],
      },
      {
        title: 'Cobertura',
        items: [{ qty: '200 g', item: 'de chocolate', note: '(de sua preferência)' }],
      },
    ],
    steps: [
      'Triture bem as bolachas e misture com a manteiga derretida (os 100 g). Coloque em uma forma, modele apertando bem e reserve.',
      'Para o recheio, coloque numa panela, em fogo baixo, a manteiga (das colheres), a farinha, o leite, o açúcar mascavo, a baunilha e o sal. Misture bem até chegar no ponto de caramelo, quase grudando no fundo da panela.',
      'Coloque o recheio sobre a base reservada e leve ao forno preaquecido, em fogo baixo, por 10 minutos. Depois desligue e deixe no "bafo" por mais 5 minutos.',
      'Enquanto isso, derreta o chocolate e reserve.',
      'Ao tirar a torta do forno, cubra com o chocolate reservado e deixe esfriar em temperatura ambiente.',
    ],
  },
]
