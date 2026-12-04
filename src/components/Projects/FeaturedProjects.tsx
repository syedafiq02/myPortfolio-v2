import { Link } from 'react-router-dom'
import { ArrowRight, Building2, Lock, MonitorPlay, Sparkles } from 'lucide-react'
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
              Selected <span className="text-gradient">work.</span>
            </>
          }
          description="Three highlighted projects — two from my internship at Nova Knowledge and one personal side project."
        />

        <div className="mt-16 space-y-10 sm:space-y-14">
          {kareerfit && <BentoShowcase project={kareerfit} />}
          {kris && <SplitShowcase project={kris} />}
          {terpaling && <SplitShowcase project={terpaling} reverse />}
        </div>
      </div>
    </section>
  )
}

/* ── Shared pieces ──────────────────────────────────────────────────────── */

function accessLabel(project: FeaturedProject) {
  return project.liveUrl === null ? 'Video showcase' : 'Live website'
}

function ShowcaseShell({ project, children }: { project: FeaturedProject; children: React.ReactNode }) {
  const style = { '--pa': project.accent[0], '--pb': project.accent[1] } as React.CSSProperties
  return (
    <Reveal>
      <article
        style={style}
        className="glass gradient-border group/card relative isolate overflow-hidden rounded-2xl transition-shadow duration-500 hover:shadow-lift"
        aria-labelledby={`${project.slug}-title`}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[460px] rounded-full opacity-[0.18] blur-3xl transition-opacity duration-700 group-hover/card:opacity-30"
          style={{ background: `radial-gradient(closest-side, var(--pa), transparent)` }}
        />
        <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(180deg,#000,transparent_45%)]" />

        {/* Interface title bar */}
        <div className="flex items-center gap-3 border-b border-line px-4 py-3 sm:px-6">
          <span className="font-mono text-[0.68rem] text-highlight">PRJ-{project.index}</span>
          <span className="h-3 w-px bg-line-strong" aria-hidden />
          <span className="truncate font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">{project.category}</span>
          <span className="ml-auto flex shrink-0 items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-fg-2">
            <span
              aria-hidden
              className={`size-1.5 rounded-full ${project.liveUrl === null ? 'bg-accent' : 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]'}`}
            />
            <span className="hidden sm:inline">{accessLabel(project)}</span>
          </span>
        </div>

        <div className="p-4 sm:p-6 lg:p-8">{children}</div>
      </article>
    </Reveal>
  )
}

function ProjectMeta({ project }: { project: FeaturedProject }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.organisation ? (
        <span className="chip">
          <Building2 className="size-3.5" aria-hidden />
          {project.organisation}
        </span>
      ) : (
        <span className="chip border-highlight/30 text-accent-fg">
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
      className={`font-bold tracking-[-0.04em] text-fg ${size === 'xl' ? 'text-[clamp(2.2rem,5vw,3.75rem)] leading-[1]' : 'text-[clamp(2rem,4vw,3rem)] leading-[1.02]'}`}
    >
      {project.name}
    </h3>
  )
}

/** Compact technical metadata — only values already present in the project config. */
function SpecTable({ project }: { project: FeaturedProject }) {
  const rows = [
    { k: 'Category', v: project.category },
    { k: 'Type', v: project.projectType },
    ...(project.organisation ? [{ k: 'Organisation', v: project.organisation }] : []),
    { k: 'Access', v: accessLabel(project) },
  ]
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-[var(--border)] text-sm">
      {rows.map((r) => (
        <div key={r.k} className="bg-surface px-3.5 py-2.5">
          <dt className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">{r.k}</dt>
          <dd className="mt-1 leading-snug text-fg">{r.v}</dd>
        </div>
      ))}
      {rows.length % 2 === 1 && <div className="bg-surface" aria-hidden />}
    </dl>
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
            <span aria-hidden className="mt-[0.6rem] h-px w-3 shrink-0" style={{ background: 'linear-gradient(90deg, var(--pa), var(--pb))' }} />
            {c}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Video wrapped in a bracketed "monitor" frame. */
function VideoFrame({ project, className = '' }: { project: FeaturedProject; className?: string }) {
  return (
    <div className={`brackets rounded-xl p-1.5 ${className}`}>
      <ProjectVideo video={project.video} projectName={project.name} accent={project.accent} />
      <div className="flex items-center justify-between gap-3 px-1.5 pb-0.5 pt-2.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
        <span className="flex items-center gap-1.5">
          <MonitorPlay className="size-3.5 text-highlight" aria-hidden />
          {project.video.title}
        </span>
        <span className="hidden sm:inline">16:9</span>
      </div>
    </div>
  )
}

/* ── Layout A: Bento (KAREERfit) ────────────────────────────────────────── */

function BentoShowcase({ project }: { project: FeaturedProject }) {
  const shots = project.screenshots.slice(0, 2)
  return (
    <ShowcaseShell project={project}>
      <div className={`grid gap-4 ${shots.length ? 'lg:grid-cols-3' : ''}`}>
        <VideoFrame project={project} className={shots.length ? 'lg:col-span-2' : ''} />
        {shots.length > 0 && (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-1 lg:content-start lg:pt-1.5">
            {shots.map((s, i) => (
              <figure key={s.src} className="overflow-hidden rounded-lg border border-line">
                <SmartImage
                  src={s.src}
                  alt={s.alt}
                  placeholderLabel={`Screenshot · ${s.caption}`}
                  accent={project.accent}
                  compact
                  className="aspect-video w-full transition-transform duration-700 group-hover/card:scale-[1.02]"
                />
                <figcaption className="flex items-center gap-2 border-t border-line bg-surface px-3 py-2 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted">
                  <span className="text-highlight">0{i + 1}</span>
                  <span className="truncate">{s.caption}</span>
                </figcaption>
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
          <SpecTable project={project} />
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
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
        <div className={`min-w-0 space-y-5 px-1 sm:px-2 ${reverse ? 'lg:order-2' : ''}`}>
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

        <div className={`min-w-0 space-y-4 ${reverse ? 'lg:order-1' : ''}`}>
          <VideoFrame project={project} />
          <SpecTable project={project} />
        </div>
      </div>

      {/* Bottom strip: workflow pipeline (if any) or highlights */}
      {project.workflow ? (
        <ol className="mt-8 grid gap-px overflow-hidden rounded-lg border border-line bg-[var(--border)] sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {project.workflow.map((w, i) => (
            <li key={w.step} className="relative bg-surface p-4">
              <p className="flex items-center gap-2 font-mono text-[0.68rem] text-muted">
                <span className="text-highlight">0{i + 1}</span>
                <span className="h-px flex-1 bg-line" aria-hidden />
              </p>
              <p className="mt-2 font-display font-semibold text-fg">{w.step}</p>
              <p className="mt-1 text-sm leading-snug text-fg-2">{w.text}</p>
            </li>
          ))}
        </ol>
      ) : (
        <ul className="mt-8 grid gap-px overflow-hidden rounded-lg border border-line bg-[var(--border)] sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {project.highlights.map((h) => (
            <li key={h.title} className="bg-surface p-4">
              <span aria-hidden className="block h-[2px] w-6" style={{ background: 'linear-gradient(90deg, var(--pa), var(--pb))' }} />
              <p className="mt-3 font-display font-semibold text-fg">{h.title}</p>
              <p className="mt-1 text-sm leading-snug text-fg-2">{h.text}</p>
            </li>
          ))}
        </ul>
      )}
    </ShowcaseShell>
  )
}
