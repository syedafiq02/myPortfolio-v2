import { useEffect, useState } from 'react'
import { ImageIcon } from 'lucide-react'

interface Props {
  src: string
  alt: string
  /** Label shown on the placeholder when the image is missing. */
  placeholderLabel: string
  accent?: [string, string]
  className?: string
  imgClassName?: string
  compact?: boolean
  eager?: boolean
  /** Notified when the image loads or fails (e.g. to adapt overlays). */
  onStatusChange?: (status: 'loading' | 'loaded' | 'error') => void
}

/**
 * Renders an image; if it is missing or fails, shows a clearly labelled
 * placeholder that states which file to add. Replace media by dropping a file
 * at the same path — no code changes required.
 */
export function SmartImage({ src, alt, placeholderLabel, accent, className = '', imgClassName = '', compact, eager, onStatusChange }: Props) {
  const [state, setState] = useState<'loading' | 'loaded' | 'error'>('loading')
  useEffect(() => onStatusChange?.(state), [state, onStatusChange])
  const style = accent ? ({ '--ph-a': accent[0], '--ph-b': accent[1] } as React.CSSProperties) : undefined

  return (
    <div className={`relative overflow-hidden ${className}`} style={style}>
      {state !== 'loaded' && (
        <div className="media-placeholder absolute inset-0 flex items-center justify-center" aria-hidden={state === 'loading'}>
          <div className="media-grid absolute inset-0 opacity-70" />
          {state === 'error' && placeholderLabel && (
            <div className="relative flex w-full flex-col items-center gap-2 px-4 text-center">
              <span className="grid size-9 place-items-center rounded-xl border border-line bg-surface text-accent-fg">
                <ImageIcon className="size-4" aria-hidden />
              </span>
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-fg-2">{placeholderLabel}</span>
              {!compact && (
                <span className="max-w-full break-all font-mono text-[0.62rem] text-muted">{src.replace(/^\//, 'public/')}</span>
              )}
            </div>
          )}
        </div>
      )}
      {state !== 'error' && (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setState('loaded')}
          onError={() => setState('error')}
          className={`h-full w-full object-cover transition-opacity duration-500 ${state === 'loaded' ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      )}
    </div>
  )
}
