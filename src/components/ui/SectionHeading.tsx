import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface Props {
  index: string
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
}

export function SectionHeading({ index, eyebrow, title, description, align = 'left' }: Props) {
  const center = align === 'center'
  return (
    <Reveal className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className={`eyebrow flex items-center gap-3 ${center ? 'justify-center' : ''}`}>
        <span className="text-muted">{index}</span>
        <span className="h-px w-8 bg-gradient-to-r from-highlight to-transparent" aria-hidden />
        {eyebrow}
      </p>
      <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-fg">
        {title}
      </h2>
      {description && <p className="mt-4 text-base leading-relaxed text-fg-2 sm:text-lg">{description}</p>}
    </Reveal>
  )
}
