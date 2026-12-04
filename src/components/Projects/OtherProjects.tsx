import { otherProjects } from '@/config/projects'
import { SmartImage } from '@/components/ui/SmartImage'
import { Reveal, RevealItem } from '@/components/ui/Reveal'

export function OtherProjects() {
  return (
    <div className="container-x pb-8">
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">More Projects</p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">Other work</h3>
        </div>
        <p className="max-w-sm text-sm text-fg-2">Academic and personal projects in web applications and interactive games.</p>
      </Reveal>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {otherProjects.map((p, i) => (
          <RevealItem
            key={p.slug}
            delay={i * 0.07}
            className={`glass group flex h-full flex-col overflow-hidden rounded-2xl transition-[translate,box-shadow,border-color] duration-500 hover:-translate-y-1 hover:border-line-strong hover:shadow-lift ${i === 2 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
          >
              <SmartImage
                src={p.thumbnail}
                alt={`${p.name} thumbnail`}
                placeholderLabel="Thumbnail"
                accent={p.accent}
                compact
                className="aspect-[16/8] w-full border-b border-line transition-transform duration-700"
                imgClassName="group-hover:scale-[1.03] transition-transform duration-700"
              />
              <div className="flex flex-1 flex-col p-5">
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-accent-fg">{p.category}</span>
                <h4 className="mt-2 text-base font-semibold leading-snug tracking-tight text-fg">{p.name}</h4>
                <p className="mt-2 text-sm leading-relaxed text-fg-2">{p.description}</p>
              </div>
          </RevealItem>
        ))}
      </ul>
    </div>
  )
}
