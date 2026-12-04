import { useCallback, useEffect, useRef, useState } from 'react'
import { AlertTriangle, Film, Loader2, Pause, Play } from 'lucide-react'
import type { ProjectVideoSource } from '@/config/projects'
import { SmartImage } from '@/components/ui/SmartImage'

type Status = 'idle' | 'loading' | 'playing' | 'paused' | 'error'

interface Props {
  video: ProjectVideoSource
  projectName: string
  accent: [string, string]
  className?: string
  /** Hide the bottom caption bar (for compact layouts). */
  minimal?: boolean
}

/** Adds autoplay to common embed URLs so one click starts playback. */
function withAutoplay(url: string) {
  try {
    const u = new URL(url)
    u.searchParams.set('autoplay', '1')
    return u.toString()
  } catch {
    return url
  }
}

/**
 * ProjectVideo — 16:9 responsive showcase player.
 *  • Custom thumbnail + play button, no autoplay.
 *  • Self-hosted MP4 (`video.src`) or external embed (`video.embedUrl`).
 *  • Loading, error and "video not available yet" states.
 */
export function ProjectVideo({ video, projectName, accent, className = '', minimal }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [started, setStarted] = useState(false)
  // Real poster → dark scrim + white text; placeholder poster → theme-aware text.
  const [posterLoaded, setPosterLoaded] = useState(false)
  const onPosterStatus = useCallback((s: string) => setPosterLoaded(s === 'loaded'), [])
  const ink = posterLoaded ? 'text-white' : 'text-fg'
  const inkSoft = posterLoaded ? 'text-white/70' : 'text-fg-2'

  const hasFile = !!video.src
  const hasEmbed = !hasFile && !!video.embedUrl
  const available = hasFile || hasEmbed

  useEffect(() => {
    if (started && hasFile && videoRef.current) {
      const v = videoRef.current
      v.play()?.catch(() => setStatus((s) => (s === 'error' || v.error ? 'error' : 'paused')))
    }
  }, [started, hasFile])

  const start = () => {
    if (!available) return
    setStatus(hasEmbed ? 'playing' : 'loading')
    setStarted(true)
  }

  const togglePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) void v.play().catch(() => setStatus('error'))
    else v.pause()
  }

  const accentStyle = { '--ph-a': accent[0], '--ph-b': accent[1] } as React.CSSProperties

  return (
    <div
      className={`group/video relative aspect-video w-full overflow-hidden rounded-lg border border-line bg-bg-2 ${className}`}
      style={accentStyle}
    >
      {/* Player */}
      {started && hasFile && status !== 'error' && (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full bg-black object-contain"
          src={video.src}
          poster={video.poster}
          controls
          playsInline
          preload="metadata"
          aria-label={`${video.title} — ${projectName}`}
          onWaiting={() => setStatus((s) => (s === 'error' ? s : 'loading'))}
          onPlaying={() => setStatus('playing')}
          onPause={() => setStatus((s) => (s === 'error' ? s : 'paused'))}
          onCanPlay={() => setStatus((s) => (s === 'loading' ? 'paused' : s))}
          onError={() => setStatus('error')}
        />
      )}
      {started && hasEmbed && (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={withAutoplay(video.embedUrl!)}
          title={`${video.title} — ${projectName}`}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      )}

      {/* Thumbnail / idle state */}
      {!started && (
        <>
          <SmartImage
            src={video.poster}
            alt=""
            placeholderLabel=""
            accent={accent}
            compact
            onStatusChange={onPosterStatus}
            className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover/video:scale-[1.02]"
          />
          {posterLoaded && <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" aria-hidden />}

          {available ? (
            <button
              type="button"
              onClick={start}
              className="absolute inset-0 flex cursor-pointer items-center justify-center"
              aria-label={`Play ${video.title}`}
            >
              <span className="relative grid size-16 place-items-center rounded-full border border-white/30 bg-black/30 text-white shadow-[0_0_0_6px_rgba(0,212,255,0.12),0_10px_40px_-8px_rgba(0,212,255,0.6)] backdrop-blur-md transition-all duration-300 group-hover/video:scale-110 group-hover/video:shadow-[0_0_0_10px_rgba(0,212,255,0.14),0_10px_50px_-8px_rgba(0,212,255,0.8)] sm:size-20">
                <span className="absolute inset-0 rounded-full bg-gradient-to-br from-[var(--ph-a)] to-[var(--ph-b)] opacity-55" aria-hidden />
                <Play className="relative ml-1 size-6 fill-current sm:size-7" aria-hidden />
              </span>
            </button>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
              <span className="grid size-14 place-items-center rounded-full border border-line-strong bg-surface-2 text-accent-fg backdrop-blur-md">
                <Film className="size-6" aria-hidden />
              </span>
              <p className={`font-mono text-[0.7rem] uppercase tracking-[0.18em] ${ink}`}>Video demo coming soon</p>
              {!minimal && (
                <p className={`hidden max-w-xs text-xs sm:block ${inkSoft}`}>
                  A walkthrough of {projectName} will be added here.
                </p>
              )}
            </div>
          )}

          {!minimal && (
            <div
              className={`pointer-events-none absolute inset-x-0 bottom-0 items-center justify-between gap-3 p-3 sm:p-4 ${available ? 'flex' : 'hidden sm:flex'} ${ink}`}
            >
              <span className="truncate text-sm font-medium">{video.title}</span>
              <span className={`shrink-0 rounded border px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-wider backdrop-blur ${posterLoaded ? 'border-white/20 bg-black/30' : 'border-line bg-surface'}`}>
                {available ? 'Video' : 'Placeholder'}
              </span>
            </div>
          )}
        </>
      )}

      {/* Loading */}
      {status === 'loading' && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center bg-black/30" role="status">
          <Loader2 className="size-8 animate-spin text-white" aria-hidden />
          <span className="sr-only">Loading video</span>
        </div>
      )}

      {/* Paused overlay play/pause control (native controls also available) */}
      {started && hasFile && (status === 'paused' || status === 'playing') && (
        <button
          type="button"
          onClick={togglePlay}
          className={`absolute left-3 top-3 grid size-10 place-items-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur transition-opacity ${status === 'playing' ? 'opacity-0 focus-visible:opacity-100 group-hover/video:opacity-100' : 'opacity-100'}`}
          aria-label={status === 'playing' ? 'Pause video' : 'Play video'}
        >
          {status === 'playing' ? <Pause className="size-4 fill-current" aria-hidden /> : <Play className="ml-0.5 size-4 fill-current" aria-hidden />}
        </button>
      )}

      {/* Error fallback */}
      {status === 'error' && (
        <div className="media-placeholder absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
          <AlertTriangle className="size-7 text-accent-fg" aria-hidden />
          <p className="text-sm font-medium text-fg">This video is currently unavailable.</p>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              setStarted(false)
              setStatus('idle')
            }}
          >
            Back to preview
          </button>
        </div>
      )}
    </div>
  )
}
