import { Link } from 'react-router-dom'
import { ArrowUpRight, Briefcase } from 'lucide-react'
import { experience } from '@/config/site'
import { featuredProjects } from '@/config/projects'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title={
            <>
              Professional <span className="text-gradient">experience.</span>
            </>
          }
          description="Hands-on roles across software development, server development and technical support."
        />

        <ol className="relative mt-16">
          {/* Timeline rail */}
          <span
            aria-hidden
            className="absolute bottom-4 left-[11px] top-4 w-px bg-gradient-to-b from-highlight via-line to-transparent md:left-[calc(28%+11px)]"
          />
          {experience.map((job, i) => (
            <li key={job.role + job.organisation} className="relative grid gap-4 pb-12 pl-10 last:pb-0 md:grid-cols-[28%_1fr] md:gap-0 md:pl-0">
              {/* Meta column */}
              <Reveal className="md:pr-12 md:pt-6 md:text-right">
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-accent-fg">{job.period}</p>
                <p className="mt-2 inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">
                  <span className="text-highlight/70">[</span>
                  {job.type}
                  <span className="text-highlight/70">]</span>
                </p>
              </Reveal>

              {/* Node */}
              <span
                aria-hidden
                className={`absolute left-0 top-1 grid size-[23px] rotate-45 place-items-center border md:left-[28%] md:top-7 ${
                  i === 0 ? 'border-highlight/60 bg-bg' : 'border-line-strong bg-bg'
                }`}
              >
                <span className={`size-2 ${i === 0 ? 'bg-highlight shadow-[0_0_12px_var(--highlight)]' : 'bg-muted'}`} />
              </span>

              {/* Card */}
              <Reveal delay={0.06} className="md:pl-12">
                <article className="glass group relative overflow-hidden rounded-xl p-6 transition-all duration-500 hover:-translate-y-1 hover:border-highlight/30 hover:shadow-lift sm:p-8">
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-highlight via-accent to-transparent transition-transform duration-700 group-hover:scale-x-100"
                  />
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight text-fg sm:text-2xl">{job.role}</h3>
                      <p className="mt-1.5 flex items-center gap-2 text-fg-2">
                        <Briefcase className="size-4 text-highlight" aria-hidden />
                        {job.organisation}
                      </p>
                    </div>
                    <span className="font-mono text-[0.68rem] text-muted">{String(i + 1).padStart(2, '0')}/{String(experience.length).padStart(2, '0')}</span>
                  </div>
                  <ul className="mt-6 space-y-3">
                    {job.responsibilities.map((r) => (
                      <li key={r} className="flex gap-3 text-[0.95rem] leading-relaxed text-fg-2">
                        <span aria-hidden className="mt-[0.6rem] h-px w-3 shrink-0 bg-highlight/80" />
                        {r}
                      </li>
                    ))}
                  </ul>
                  {job.relatedProjects && (
                    <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-5">
                      <span className="mr-1 text-xs text-muted">Related projects</span>
                      {job.relatedProjects.map((slug) => {
                        const p = featuredProjects.find((fp) => fp.slug === slug)
                        if (!p) return null
                        return (
                          <Link
                            key={slug}
                            to={`/projects/${slug}`}
                            className="chip group/chip transition-colors hover:border-highlight/40 hover:text-fg"
                          >
                            {p.name}
                            <ArrowUpRight className="size-3 transition-transform group-hover/chip:-translate-y-px group-hover/chip:translate-x-px" aria-hidden />
                          </Link>
                        )
                      })}
                    </div>
                  )}
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
