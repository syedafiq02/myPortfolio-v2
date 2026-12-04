import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface Props {
  index: string
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
}

/**
 * Section header in the "engineering spec" style:
 *   01 // ABOUT ME ───────────────
 *   Large display title
 */
export function SectionHeading({ index, eyebrow, title, description, align = 'left' }: Props) {
  const center = align === 'center'
  return (
    <Reveal className={center ? 'mx-auto max-w-2xl text-center' : ''}>
      <div className={`flex items-center gap-3 ${center ? 'justify-center' : ''}`}>
        <span className="font-mono text-[0.72rem] text-muted">{index}</span>
        <span className="font-mono text-[0.72rem] text-highlight" aria-hidden>
          {'//'}
        </span>
        <p className="eyebrow">{eyebrow}</p>
        {!center && <span className="rule ml-2 hidden flex-1 sm:block" aria-hidden />}
      </div>
      <div className={center ? '' : 'grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16'}>
        <h2 className="mt-5 max-w-3xl text-[clamp(2rem,4.5vw,3.4rem)] font-bold leading-[1.04] tracking-[-0.035em] text-fg">
          {title}
        </h2>
        {description && (
          <p className={`text-base leading-relaxed text-fg-2 ${center ? 'mt-4 sm:text-lg' : 'max-w-sm lg:pb-1.5 lg:text-right'}`}>{description}</p>
        )}
      </div>
    </Reveal>
  )
}
