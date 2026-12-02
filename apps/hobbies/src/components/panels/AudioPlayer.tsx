import { Pause, Play } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import type { Track } from '../../data/types'
import { EmptyState } from '../ui/Controls'

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return '0:00'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

/**
 * Player simples: uma faixa por vez, tocar/pausar e barra de progresso.
 * Usa um único <audio>; trocar de faixa pausa a anterior.
 */
export function AudioPlayer({ tracks }: { tracks: Track[] }) {
  const audio = useRef<HTMLAudioElement>(null)
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [failed, setFailed] = useState(false)
  const progressId = useId()

  // Pausa ao desmontar (fechar a gaveta).
  useEffect(() => {
    const el = audio.current
    return () => el?.pause()
  }, [])

  if (tracks.length === 0) {
    return (
      <EmptyState title="Nenhuma faixa publicada ainda">
        As gravações e os trabalhos de áudio vão aparecer aqui, com um player para ouvir direto na página.
      </EmptyState>
    )
  }

  const track = tracks[current]

  function toggle(index: number) {
    const el = audio.current
    if (!el) return
    if (index === current) {
      if (el.paused) void el.play().catch(() => setFailed(true))
      else el.pause()
      return
    }
    setCurrent(index)
    setTime(0)
    setFailed(false)
    // A troca de src acontece no próximo render; "autoPlay" cuida do play.
    setPlaying(true)
  }

  return (
    <div className="rounded-2xl border border-line bg-surface">
      <audio
        ref={audio}
        src={track.src}
        preload="metadata"
        autoPlay={playing}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onError={() => setFailed(true)}
      />

      <div className="flex flex-col gap-3 border-b border-line p-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => toggle(current)}
            aria-label={playing ? `Pausar ${track.title}` : `Tocar ${track.title}`}
            className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent transition-opacity duration-150 hover:opacity-90"
          >
            {playing ? <Pause aria-hidden className="size-5" /> : <Play aria-hidden className="size-5 translate-x-px" />}
          </button>
          <div className="min-w-0">
            <p className="truncate font-medium">{track.title}</p>
            {track.role && <p className="text-sm text-ink-muted">{track.role}</p>}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <label htmlFor={progressId} className="sr-only">
            Posição na faixa
          </label>
          <input
            id={progressId}
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={time}
            onChange={(e) => {
              const el = audio.current
              if (el) el.currentTime = Number(e.target.value)
            }}
            className="h-11 flex-1 accent-[var(--accent)]"
          />
          <span className="w-24 text-right text-xs text-ink-muted tabular-nums">
            {formatTime(time)} / {formatTime(duration)}
          </span>
        </div>
        {failed && (
          <p role="status" className="text-sm text-ink-muted">
            Não foi possível carregar esta faixa agora. Tente de novo em instantes.
          </p>
        )}
      </div>

      {tracks.length > 1 && (
        <ol className="divide-y divide-line">
          {tracks.map((t, i) => (
            <li key={t.src}>
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-current={i === current ? 'true' : undefined}
                className="flex min-h-11 w-full items-center gap-3 px-4 py-3 text-left text-sm hover:bg-surface-2 aria-[current=true]:font-medium"
              >
                <span className="w-5 text-ink-muted tabular-nums">{i + 1}</span>
                <span className="flex-1">{t.title}</span>
                {t.role && <span className="text-ink-muted">{t.role}</span>}
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
