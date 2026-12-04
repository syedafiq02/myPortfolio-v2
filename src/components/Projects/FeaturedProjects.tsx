import { Link } from 'react-router-dom'
import { ArrowRight, Building2, Lock, Sparkles } from 'lucide-react'
import { featuredProjects, type FeaturedProject } from '@/config/projects'
import { ProjectVideo } from '@/components/ProjectVideo/ProjectVideo'
import { SmartImage } from '@/components/ui/SmartImage'
import { LiveSiteButton } from '@/components/ui/LiveSiteButton'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function FeaturedProjects() {
  const [kareerfit, kris, terpaling] = featuredProjects
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Featured Projects"
          title={
            <>
              Selected{' '}
              <span className="font-serif font-normal italic tracking-[-0.01em] text-gradient">work.</span>
            </>
          }
          description="Three highlighted projects — two from my internship at Nova Knowledge and one personal side project."
        />

        <div className="mt-16 space-y-8 sm:space-y-10">
          {kareerfit && <BentoShowcase project={kareerfit} />}
          {kris && <SplitShowcase project={kris} />}
          {terpaling && <SplitShowcase project={terpaling} reverse />}
        </div>
      </div>
    </section>
  )
}

/* ── Shared pieces ──────────────────────────────────────────────────────── */

function ShowcaseShell({ project, children }: { project: FeaturedProject; children: React.ReactNode }) {
  const style = { '--pa': project.accent[0], '--pb': project.accent[1] } as React.CSSProperties
  return (
    <Reveal>
      <article
        style={style}
        className="glass gradient-border group/card relative isolate overflow-hidden rounded-[2rem] p-4 transition-shadow duration-500 hover:shadow-lift sm:p-6 lg:p-8"
        aria-labelledby={`${project.slug}-title`}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-32 -z-10 size-[420px] rounded-full opacity-25 blur-3xl transition-opacity duration-700 group-hover/card:opacity-40"
          style={{ background: `radial-gradient(closest-side, var(--pa), transparent)` }}
        />
        {children}
      </article>
    </Reveal>
  )
}

function ProjectMeta({ project }: { project: FeaturedProject }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="font-mono text-sm text-muted">{project.index}</span>
      <span className="chip">{project.category}</span>
      {project.organisation ? (
        <span className="chip">
          <Building2 className="size-3.5" aria-hidden />
          {project.organisation}
        </span>
      ) : (
        <span className="chip border-accent/30 text-accent-fg">
          <Sparkles className="size-3.5" aria-hidden />
          {project.projectType}
        </span>
      )}
      {project.confidential && (
        <span className="chip">
          <Lock className="size-3.5" aria-hidden />
          Video only
        </span>
      )}
    </div>
  )
}

function ProjectTitle({ project, size = 'lg' }: { project: FeaturedProject; size?: 'lg' | 'xl' }) {
  return (
    <h3
      id={`${project.slug}-title`}
      className={`font-semibold tracking-[-0.04em] text-fg ${size === 'xl' ? 'text-[clamp(2.2rem,5vw,3.75rem)] leading-[1]' : 'text-[clamp(2rem,4vw,3rem)] leading-[1.02]'}`}
    >
      {project.name}
    </h3>
  )
}

function TechTags({ project }: { project: FeaturedProject }) {
  if (project.techStack.length === 0) return null
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {project.techStack.map((t) => (
        <li key={t} className="chip font-mono text-[0.72rem]">
          {t}
        </li>
      ))}
    </ul>
  )
}

function Actions({ project }: { project: FeaturedProject }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <LiveSiteButton url={project.liveUrl} projectName={project.name} />
      <Link to={`/projects/${project.slug}`} className="btn btn-ghost group/btn">
        View Project Details
        <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" aria-hidden />
      </Link>
    </div>
  )
}

function ContributionList({ project, limit = 3 }: { project: FeaturedProject; limit?: number }) {
  return (
    <div>
      <p className="eyebrow">{project.contributionsTitle}</p>
      <ul className="mt-4 space-y-2.5">
        {project.contributions.slice(0, limit).map((c) => (
          <li key={c} className="flex gap-3 text-[0.95rem] leading-relaxed text-fg-2">
            <span aria-hidden className="mt-[0.55rem] size-1.5 shrink-0 rounded-full" style={{ background: 'linear-gradient(135deg, var(--pa), var(--pb))' }} />
            {c}
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ── Layout A: Bento (KAREERfit) ────────────────────────────────────────── */

function BentoShowcase({ project }: { project: FeaturedProject }) {
  const shots = project.screenshots.slice(0, 2)
  return (
    <ShowcaseShell project={project}>
      <div className={`grid gap-4 ${shots.length ? 'lg:grid-cols-3' : ''}`}>
        <ProjectVideo video={project.video} projectName={project.name} accent={project.accent} className={shots.length ? 'lg:col-span-2' : ''} />
        {shots.length > 0 && (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
          {shots.map((s) => (
            <figure key={s.src} className="overflow-hidden rounded-2xl border border-line">
              <SmartImage
                src={s.src}
                alt={s.alt}
                placeholderLabel={`Screenshot · ${s.caption}`}
                accent={project.accent}
                compact
                className="aspect-video w-full transition-transform duration-700 group-hover/card:scale-[1.02]"
              />
            </figure>
          ))}
        </div>
        )}
      </div>

      <div className="mt-8 grid gap-8 px-1 sm:px-2 lg:mt-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div className="space-y-5">
          <ProjectMeta project={project} />
          <ProjectTitle project={project} size="xl" />
          <p className="max-w-xl text-base leading-relaxed text-fg-2 sm:text-lg">{project.description}</p>
          <TechTags project={project} />
        </div>
        <div className="flex flex-col justify-between gap-8">
          <ContributionList project={project} />
          <Actions project={project} />
        </div>
      </div>
    </ShowcaseShell>
  )
}

/* ── Layout B: Split (KRIS KOPSYA / Terpaling Trader) ───────────────────── */

function SplitShowcase({ project, reverse }: { project: FeaturedProject; reverse?: boolean }) {
  return (
    <ShowcaseShell project={project}>
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
        <div className={`space-y-5 px-1 sm:px-2 ${reverse ? 'lg:order-2' : ''}`}>
          <ProjectMeta project={project} />
          <ProjectTitle project={project} />
          <p className="text-base leading-relaxed text-fg-2 sm:text-[1.05rem]">{project.description}</p>
          <TechTags project={project} />
          <div className="pt-2">
            <ContributionList project={project} limit={3} />
          </div>
          <div className="pt-3">
            <Actions project={project} />
          </div>
        </div>

        <div className={reverse ? 'lg:order-1' : ''}>
          <ProjectVideo video={project.video} projectName={project.name} accent={project.accent} />
        </div>
      </div>

      {/* Bottom strip: workflow (if any) or highlights */}
      {project.workflow ? (
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {project.workflow.map((w, i) => (
            <li key={w.step} className="rounded-2xl border border-line bg-surface p-4">
              <p className="font-mono text-[0.7rem] text-muted">0{i + 1}</p>
              <p className="mt-2 font-medium text-fg">{w.step}</p>
              <p className="mt-1 text-sm leading-snug text-fg-2">{w.text}</p>
            </li>
          ))}
        </ol>
      ) : (
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {project.highlights.map((h) => (
            <li key={h.title} className="rounded-2xl border border-line bg-surface p-4">
              <p className="font-medium text-fg">{h.title}</p>
              <p className="mt-1 text-sm leading-snug text-fg-2">{h.text}</p>
            </li>
          ))}
        </ul>
      )}
    </ShowcaseShell>
  )
}
