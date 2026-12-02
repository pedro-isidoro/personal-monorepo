/** Textos gerais e links. */
export const site = {
  title: 'Minhas Receitas',
  intro: 'As receitas que mais faço em casa, anotadas do meu jeito. Busque pelo nome ou por um ingrediente que você tem aí.',
  about: {
    title: 'Sobre mim',
    text: [
      'Eu me chamo Pedro Isidoro. Fora do código, cozinhar é um dos meus hobbies preferidos, principalmente quando o assunto é doce.',
      'Este site é o meu caderno de receitas: guardo aqui o que já testei e gosto de repetir, do jeito que faço em casa.',
    ],
    image: { src: '/images/avatar-cozinha.webp', alt: 'Ilustração de Pedro de avental, em uma cozinha' },
  },
  /** Mesmos contatos do site anterior, mais o portfólio. */
  links: [
    { label: 'Portfólio', href: 'https://pedro-isidoros-portfolio.vercel.app' },
    { label: 'GitHub', href: 'https://github.com/pedro-isidoro' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pedro-isidoro-8b1680272/' },
    { label: 'Instagram', href: 'https://www.instagram.com/pedrol.isidoro/' },
    {
      label: 'WhatsApp',
      href: 'https://api.whatsapp.com/send?phone=5511970601261&text=Ol%C3%A1,%20Tudo%20bem?%0AMe%20chamo%20Pedro%20Isidoro.',
    },
  ],
} as const
