/** Imagens e links. Os textos ficam nos dicionários (src/i18n). */
export const site = {
  about: {
    image: { src: '/images/avatar-cozinha.webp' },
  },
  /** Mesmos contatos do site anterior, mais o portfólio. O nome de cada um vem de footer.links. */
  links: [
    { id: 'portfolio', href: 'https://portfolio-2026-lime-rho.vercel.app' },
    { id: 'github', href: 'https://github.com/pedro-isidoro' },
    { id: 'linkedin', href: 'https://www.linkedin.com/in/pedro-isidoro' },
    { id: 'instagram', href: 'https://www.instagram.com/pedrol.isidoro/' },
    {
      id: 'whatsapp',
      href: 'https://api.whatsapp.com/send?phone=5511970601261&text=Ol%C3%A1,%20Tudo%20bem?%0AMe%20chamo%20Pedro%20Isidoro.',
    },
  ],
} as const
