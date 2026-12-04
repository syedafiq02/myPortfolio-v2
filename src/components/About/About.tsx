import { Code2, GraduationCap, Lightbulb } from 'lucide-react'
import { about, education } from '@/config/site'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title={
            <>
              Practical software,{' '}
              <span className="font-serif font-normal italic tracking-[-0.01em] text-gradient">thoughtfully built.</span>
            </>
          }
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <p className="text-[clamp(1.25rem,2.4vw,1.65rem)] font-medium leading-[1.45] tracking-[-0.015em] text-fg">
              {about.intro[0]}
            </p>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-base leading-relaxed text-fg-2 lg:pt-1.5">
            {about.intro.slice(1).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
          {/* Education */}
          <Reveal className="glass rounded-3xl p-6 sm:p-7 md:col-span-2 lg:col-span-1">
            <CardTitle icon={<GraduationCap className="size-4" aria-hidden />} title="Education" />
            <ol className="relative mt-6 space-y-6 border-l border-line pl-6">
              {education.map((ed) => (
                <li key={ed.qualification} className="relative">
                  <span
                    aria-hidden
                    className={`absolute -left-[29px] top-1.5 size-2.5 rounded-full ring-4 ring-bg ${ed.current ? 'bg-highlight' : 'bg-line-strong'}`}
                  />
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-accent-fg">{ed.period}</p>
                  <p className="mt-1.5 font-medium leading-snug text-fg">{ed.qualification}</p>
                  <p className="mt-1 text-sm text-fg-2">{ed.institution}</p>
                  {ed.details && (
                    <ul className="mt-2.5 space-y-1.5">
                      {ed.details.map((d) => (
                        <li key={d} className="flex items-start gap-2.5 text-sm leading-snug text-fg-2">
                          <span aria-hidden className="mt-[0.45rem] size-1 shrink-0 rounded-full bg-line-strong" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.08} className="glass rounded-3xl p-6 sm:p-7">
            <CardTitle icon={<Code2 className="size-4" aria-hidden />} title="Development Interests" />
            <InterestList items={about.developmentInterests} />
          </Reveal>

          <Reveal delay={0.16} className="glass rounded-3xl p-6 sm:p-7">
            <CardTitle icon={<Lightbulb className="size-4" aria-hidden />} title="Technical Interests" />
            <InterestList items={about.technicalInterests} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function CardTitle({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-9 place-items-center rounded-xl border border-line bg-surface-2 text-accent-fg">{icon}</span>
      <h3 className="text-base font-semibold tracking-tight text-fg">{title}</h3>
    </div>
  )
}

function InterestList({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-[0.95rem] leading-snug text-fg-2">
          <span aria-hidden className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-gradient-to-br from-accent to-accent-2" />
          {item}
        </li>
      ))}
    </ul>
  )
}
