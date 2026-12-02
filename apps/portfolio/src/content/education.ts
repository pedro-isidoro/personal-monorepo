export interface EducationItem {
  institution: string
  course: string
  start: { label: string; iso: string }
  end: { label: string; iso: string }
}

export const education: EducationItem[] = [
  {
    institution: 'Universidade Anhembi Morumbi',
    course: 'Bacharelado em Ciência da Computação',
    start: { label: 'fev/2022', iso: '2022-02' },
    end: { label: 'dez/2025', iso: '2025-12' },
  },
  {
    institution: 'DevQuest — Dev em Dobro',
    course: 'Formação em Desenvolvimento Web Front-end',
    start: { label: 'dez/2022', iso: '2022-12' },
    end: { label: 'out/2024', iso: '2024-10' },
  },
]
