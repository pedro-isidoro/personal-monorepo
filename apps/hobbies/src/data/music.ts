import type { Track } from './types'

/** O que pratico e estudo em música e áudio. */
export const musicPractice = [
  { title: 'Contrabaixo', text: 'Meu instrumento principal.' },
  { title: 'Voz', text: 'Além do baixo, também canto.' },
  { title: 'Sonoplastia e áudio', text: 'Estudo mixagem e tratamento de som de forma autodidata.' },
]

/**
 * Faixas do player. Ainda não há áudios no repositório.
 * Para publicar uma, coloque o arquivo em public/audio/ e adicione um item:
 *   { title: 'Nome da faixa', src: '/audio/nome-da-faixa.mp3', role: 'Baixo e mixagem' }
 */
export const tracks: Track[] = []
