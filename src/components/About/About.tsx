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
              Practical software, <span className="text-gradient">thoughtfully built.</span>
            </>
          }
        />

        {/* Intro: statement + supporting paragraphs, separated by a vertical rule */}
        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-0">
          <Reveal className="lg:pr-14">
            <p className="font-display text-[clamp(1.3rem,2.4vw,1.7rem)] font-medium leading-[1.45] tracking-[-0.015em] text-fg">
              {about.intro[0]}
            </p>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 border-line text-base leading-relaxed text-fg-2 lg:border-l lg:pl-14 lg:pt-1.5">
            {about.intro.slice(1).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr]">
          {/* Education log */}
          <Reveal className="glass brackets rounded-xl md:col-span-2 lg:col-span-1 lg:row-span-2">
            <PanelHeader icon={<GraduationCap className="size-4" aria-hidden />} title="Education" meta={`${education.length} records`} />
            <ol className="relative space-y-7 p-6 pl-12 sm:p-7 sm:pl-14">
              <span aria-hidden className="absolute bottom-8 left-6 top-8 w-px bg-gradient-to-b from-highlight via-line to-transparent sm:left-7" />
              {education.map((ed) => (
                <li key={ed.qualification} className="relative">
                  <span
                    aria-hidden
                    className={`absolute -left-[27px] top-1.5 size-2.5 ring-4 ring-surface ${ed.current ? 'bg-highlight shadow-[0_0_10px_var(--glow)]' : 'bg-line-strong'}`}
                  />
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-accent-fg">
                    {ed.period}
                    {ed.current && <span className="ml-2 rounded border border-highlight/30 px-1.5 py-px text-[0.6rem] text-highlight">Current</span>}
                  </p>
                  <p className="mt-2 font-display font-semibold leading-snug text-fg">{ed.qualification}</p>
                  <p className="mt-1 text-sm text-fg-2">{ed.institution}</p>
                  {ed.details && (
                    <ul className="mt-3 space-y-1.5">
                      {ed.details.map((d) => (
                        <li key={d} className="flex items-start gap-2.5 text-sm leading-snug text-fg-2">
                          <span aria-hidden className="mt-[0.5rem] h-px w-2.5 shrink-0 bg-highlight/70" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.08} className="glass rounded-xl">
            <PanelHeader icon={<Code2 className="size-4" aria-hidden />} title="Development Interests" />
            <InterestList items={about.developmentInterests} />
          </Reveal>

          <Reveal delay={0.16} className="glass rounded-xl">
            <PanelHeader icon={<Lightbulb className="size-4" aria-hidden />} title="Technical Interests" />
            <InterestList items={about.technicalInterests} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function PanelHeader({ icon, title, meta }: { icon: React.ReactNode; title: string; meta?: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-line px-5 py-3.5 sm:px-6">
      <span className="grid size-8 place-items-center rounded-md border border-highlight/25 bg-highlight/[0.06] text-highlight">{icon}</span>
      <h3 className="text-[0.95rem] font-semibold tracking-tight text-fg">{title}</h3>
      {meta && <span className="ml-auto font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">{meta}</span>}
    </div>
  )
}

function InterestList({ items }: { items: string[] }) {
  return (
    <ul className="divide-y divide-[var(--border)] px-5 sm:px-6">
      {items.map((item, i) => (
        <li key={item} className="group flex items-center gap-4 py-3 text-[0.95rem] leading-snug text-fg-2 transition-colors hover:text-fg">
          <span className="font-mono text-[0.68rem] text-muted transition-colors group-hover:text-highlight">{String(i + 1).padStart(2, '0')}</span>
          {item}
        </li>
      ))}
    </ul>
  )
}
