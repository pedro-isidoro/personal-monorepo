import type { Hobby } from './types'

/**
 * Os cinco hobbies principais, na ordem em que aparecem.
 * Os textos partem do que já estava no site anterior; ajuste à vontade.
 */
export const hobbies: Hobby[] = [
  {
    id: 'academia',
    number: '01',
    title: 'Academia',
    tagline: 'Constância acima de intensidade.',
    intro: [
      'Comecei com calistenia em casa e, no fim de 2022, me encontrei na musculação.',
      'Desde então o treino faz parte da rotina. O que conta para mim é aparecer, semana após semana, e não ter o treino perfeito.',
    ],
    image: { src: '/images/hobbies/gym.webp', alt: 'Salão de musculação com aparelhos, em preto e branco' },
  },
  {
    id: 'cinema',
    number: '02',
    title: 'Protótipo de cinéfilo',
    tagline: 'Amante da 7ª arte, com diário no Letterboxd.',
    intro: [
      'Como quase todo mundo, gosto de filmes e séries, e venho pegando gosto por títulos mais antigos e pelos clássicos que os cinéfilos tanto citam.',
      'Registro o que assisto no Letterboxd: nota, revisões e, às vezes, uma resenha. Abaixo estão o perfil, os favoritos, o diário recente e o arquivo das minhas listas antigas.',
    ],
    image: { src: '/images/hobbies/cinema.webp', alt: 'Projetor de cinema antigo com rolos de filme' },
  },
  {
    id: 'leitura',
    number: '03',
    title: 'Leitor em construção',
    tagline: 'A estante que registro no BYOL.',
    intro: [
      'Gosto de ler, e ultimamente leio mais e de gêneros cada vez mais variados.',
      'Os livros abaixo vêm do BYOL (Build Your Own Library), a biblioteca pessoal que desenvolvi para registrar as leituras. Status, formatos e notas são os que estão lá.',
    ],
    image: { src: '/images/hobbies/library.webp', alt: 'Corredor de biblioteca com estantes de livros e lâmpadas penduradas' },
  },
  {
    id: 'musica',
    number: '04',
    title: 'Músico e sonoplasta',
    tagline: 'Contrabaixo, voz e áudio.',
    intro: [
      'Toco contrabaixo e canto. Em paralelo, estudo sonoplastia e áudio por conta própria, aprendendo mixagem na prática.',
    ],
    image: {
      src: '/images/hobbies/bass.webp',
      alt: 'Pedro de boné e camisa clara, segurando o contrabaixo no estúdio',
      position: '100% 35%',
    },
  },
  {
    id: 'moda',
    number: '05',
    title: 'Moda, looks e acessórios',
    tagline: 'Estilo como estudo de composição.',
    intro: [
      'Estudo estilo pensando em composição: cor, ocasião e como um acessório muda a leitura de um look.',
      'Esses estudos viraram um projeto pessoal, o BYOS (Build Your Own Style), um assistente para organizar o guarda-roupa e montar looks com as peças que já tenho.',
    ],
  },
]

export const hobbyById = Object.fromEntries(hobbies.map((h) => [h.id, h])) as Record<Hobby['id'], Hobby>
