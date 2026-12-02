import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * "Manter tela ligada" enquanto cozinha (Screen Wake Lock API do navegador).
 * O navegador solta o bloqueio quando a aba fica oculta; aqui ele é pedido de
 * novo ao voltar. Desliga sozinho quando `active` vira false (receita fechada).
 */
export function useWakeLock(active: boolean) {
  const supported = typeof navigator !== 'undefined' && 'wakeLock' in navigator
  const [enabled, setEnabled] = useState(false)
  const sentinel = useRef<WakeLockSentinel | null>(null)

  const release = useCallback(() => {
    void sentinel.current?.release().catch(() => {})
    sentinel.current = null
  }, [])

  const request = useCallback(async () => {
    try {
      sentinel.current = await navigator.wakeLock.request('screen')
      return true
    } catch {
      // Recusado (bateria fraca, aba oculta): o botão volta para desligado.
      return false
    }
  }, [])

  useEffect(() => {
    if (!active) {
      release()
      setEnabled(false)
    }
  }, [active, release])

  useEffect(() => {
    if (!enabled) return
    const onVisible = () => {
      if (document.visibilityState === 'visible') void request()
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => document.removeEventListener('visibilitychange', onVisible)
  }, [enabled, request])

  useEffect(() => release, [release])

  const toggle = useCallback(async () => {
    if (enabled) {
      release()
      setEnabled(false)
    } else {
      setEnabled(await request())
    }
  }, [enabled, release, request])

  return { supported, enabled, toggle }
}
