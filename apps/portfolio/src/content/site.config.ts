/**
 * Configuração central de contatos e links.
 *
 * GITHUB_USER: apenas o handle (sem "https://github.com/").
 */
export const GITHUB_USER: string = 'pedro-isidoro'

export const site = {
  email: 'pedro.isidoro26@yahoo.com.br',
  /** Só o botão é exibido; o número não aparece em texto na página. */
  whatsappUrl: 'https://wa.me/5511970601261',
  linkedinUrl: 'https://www.linkedin.com/in/pedro-isidoro',
  githubUrl: GITHUB_USER ? `https://github.com/${GITHUB_USER}` : 'https://github.com',
  hobbiesUrl: 'https://hobbies-lyart.vercel.app',
  recipesUrl: 'https://recipes-wheat-five.vercel.app',
  /**
   * Currículo oficial em PDF (pt-BR): cópia de Downloads/Profile.pdf em public/Profile.pdf.
   * Ao atualizar o perfil, substitua public/Profile.pdf pelo novo arquivo.
   * As versões por idioma ficam em content/resume.ts.
   */
  resume: {
    url: '/Profile.pdf',
    downloadName: 'Pedro-Isidoro-Curriculo.pdf',
  },
} as const
