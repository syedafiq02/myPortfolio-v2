import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Building2, Layers, Lock, MonitorPlay, Sparkles, Tag } from 'lucide-react'
import { featuredProjects, getFeaturedProject } from '@/config/projects'
import { isConfiguredUrl } from '@/config/site'
import { ProjectVideo } from '@/components/ProjectVideo/ProjectVideo'
import { SmartImage } from '@/components/ui/SmartImage'
import { LiveSiteButton } from '@/components/ui/LiveSiteButton'
import { Reveal } from '@/components/ui/Reveal'
import { usePageMeta } from '@/hooks/usePageMeta'
import NotFound from '@/pages/NotFound/NotFound'

export default function ProjectDetails() {
  const { slug } = useParams()
  const project = getFeaturedProject(slug)
  usePageMeta(project?.name, project?.description)

  if (!project) return <NotFound />

  const idx = featuredProjects.indexOf(project)
  const next = featuredProjects[(idx + 1) % featuredProjects.length]
  const style = { '--pa': project.accent[0], '--pb': project.accent[1] } as React.CSSProperties

  const access =
    project.liveUrl === null
      ? 'Video demonstration only'
      : isConfiguredUrl(project.liveUrl)
        ? new URL(project.liveUrl).host
        : 'Live link coming soon'

  const facts = [
    { icon: Tag, label: 'Category', value: project.category },
    project.organisation
      ? { icon: Building2, label: 'Organisation', value: project.organisation }
      : { icon: Sparkles, label: 'Project type', value: project.projectType },
    ...(project.organisation ? [{ icon: Layers, label: 'Project type', value: project.projectType }] : []),
    { icon: project.liveUrl === null ? Lock : MonitorPlay, label: 'Access', value: access },
  ]

  return (
    <article style={style} className="relative isolate pb-24 pt-28 sm:pt-36">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[700px] overflow-hidden">
        <div
          className="absolute left-1/2 top-[-200px] h-[600px] w-[min(1000px,130vw)] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(closest-side, var(--pa), transparent)' }}
        />
      </div>

      <div className="container-x">
        <Reveal>
          <Link to="/#projects" className="group inline-flex items-center gap-2 text-sm text-fg-2 transition-colors hover:text-fg">
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden />
            All projects
          </Link>
        </Reveal>

        {/* Header */}
        <header className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
          <Reveal delay={0.05}>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-sm text-muted">{project.index}</span>
              <span className="chip">{project.category}</span>
              {project.confidential && (
                <span className="chip">
                  <Lock className="size-3.5" aria-hidden />
                  Confidential · Video only
                </span>
              )}
            </div>
            <h1 className="mt-5 text-[clamp(2.75rem,8vw,6rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-fg">{project.name}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-2">{project.description}</p>
          </Reveal>
          <Reveal delay={0.12} className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <LiveSiteButton url={project.liveUrl} projectName={project.name} />
          </Reveal>
        </header>

        {/* Video */}
        <Reveal delay={0.15} className="mt-12 sm:mt-16">
          <div className="glass gradient-border rounded-[2rem] p-2 sm:p-3">
            <ProjectVideo video={project.video} projectName={project.name} accent={project.accent} className="rounded-[1.6rem]" />
          </div>
        </Reveal>

        {/* Overview + facts */}
        <div className="mt-16 grid gap-10 sm:mt-24 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16">
          <Reveal>
            <SectionLabel>Overview</SectionLabel>
            <div className="mt-5 space-y-5 text-[1.05rem] leading-relaxed text-fg-2">
              {project.overview.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <dl className="glass divide-y divide-[var(--border)] rounded-3xl">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3 p-5">
                  <Icon className="mt-0.5 size-4 shrink-0 text-accent-fg" aria-hidden />
                  <div className="min-w-0">
                    <dt className="text-xs text-muted">{label}</dt>
                    <dd className="mt-0.5 break-words font-medium text-fg">{value}</dd>
                  </div>
                </div>
              ))}
              <div className="p-5">
                <dt className="text-xs text-muted">Technologies</dt>
                <dd className="mt-2">
                  {project.techStack.length ? (
                    <ul className="flex flex-wrap gap-2">
                      {project.techStack.map((t) => (
                        <li key={t} className="chip font-mono text-[0.72rem]">
                          {t}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <span className="text-sm text-fg-2">Verified stack to be added.</span>
                  )}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        {/* Contributions + highlights */}
        <div className="mt-16 grid gap-5 sm:mt-24 lg:grid-cols-2">
          <Reveal className="glass rounded-3xl p-6 sm:p-8">
            <SectionLabel>{project.contributionsTitle}</SectionLabel>
            <ul className="mt-6 space-y-4">
              {project.contributions.map((c, i) => (
                <li key={c} className="flex gap-4">
                  <span className="font-mono text-xs leading-7 text-muted">{String(i + 1).padStart(2, '0')}</span>
                  <span className="leading-relaxed text-fg">{c}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="glass rounded-3xl p-6 sm:p-8">
            <SectionLabel>{project.highlightsTitle}</SectionLabel>
            <ul className={`mt-6 grid gap-3 ${project.highlights.length % 2 === 0 ? 'sm:grid-cols-2' : ''}`}>
              {project.highlights.map((h) => (
                <li key={h.title} className="rounded-2xl border border-line bg-surface p-4">
                  <span aria-hidden className="block h-1 w-8 rounded-full" style={{ background: 'linear-gradient(90deg, var(--pa), var(--pb))' }} />
                  <p className="mt-3 font-medium text-fg">{h.title}</p>
                  <p className="mt-1 text-sm leading-snug text-fg-2">{h.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Workflow */}
        {project.workflow && (
          <Reveal className="mt-16 sm:mt-24">
            <SectionLabel>Development Workflow</SectionLabel>
            <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {project.workflow.map((w, i) => (
                <li key={w.step} className="glass relative rounded-2xl p-5">
                  <p className="font-mono text-xs text-muted">Step {String(i + 1).padStart(2, '0')}</p>
                  <p className="mt-3 text-lg font-semibold tracking-tight text-fg">{w.step}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg-2">{w.text}</p>
                  {i < project.workflow!.length - 1 && (
                    <ArrowRight className="absolute right-4 top-5 hidden size-4 text-muted lg:block" aria-hidden />
                  )}
                </li>
              ))}
            </ol>
          </Reveal>
        )}

        {/* Challenges — rendered only when real information exists */}
        {project.challenges && project.challenges.length > 0 && (
          <Reveal className="mt-16 sm:mt-24">
            <SectionLabel>Development Challenges</SectionLabel>
            <ul className="mt-6 space-y-3">
              {project.challenges.map((c) => (
                <li key={c} className="glass rounded-2xl p-5 text-fg-2">
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        {/* Screenshots */}
        {project.screenshots.length > 0 && (
        <Reveal className="mt-16 sm:mt-24">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <SectionLabel>Screenshots</SectionLabel>
            {project.confidential && <p className="text-sm text-muted">Only approved, non-confidential stills are shown.</p>}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {project.screenshots.map((s, i, all) => {
              // First shot is wide; with an even count the last is wide too, so the grid stays balanced.
              const wide = i === 0 || (all.length > 2 && all.length % 2 === 0 && i === all.length - 1)
              return (
                <figure key={s.src} className={wide ? 'md:col-span-2' : ''}>
                  <SmartImage
                    src={s.src}
                    alt={s.alt}
                    placeholderLabel={`Screenshot placeholder · ${s.caption}`}
                    accent={project.accent}
                    className={`w-full rounded-2xl border border-line ${wide ? 'aspect-[16/8]' : 'aspect-video'} ${s.fit === 'contain' ? 'bg-bg-2' : ''}`}
                    imgClassName={s.fit === 'contain' ? 'object-contain!' : ''}
                  />
                  <figcaption className="mt-2.5 text-sm text-muted">{s.caption}</figcaption>
                </figure>
              )
            })}
          </div>
        </Reveal>
        )}

        {/* Next project */}
        {next && next !== project && (
          <Reveal className="mt-20 sm:mt-28">
            <Link
              to={`/projects/${next.slug}`}
              className="glass gradient-border group flex flex-col gap-4 rounded-[2rem] p-6 transition-shadow duration-500 hover:shadow-lift sm:flex-row sm:items-center sm:justify-between sm:p-10"
            >
              <div>
                <p className="eyebrow">Next project</p>
                <p className="mt-3 text-[clamp(1.75rem,4vw,3rem)] font-semibold leading-none tracking-[-0.04em] text-fg">{next.name}</p>
                <p className="mt-2 text-fg-2">{next.category}</p>
              </div>
              <span className="grid size-14 shrink-0 place-items-center rounded-full border border-line bg-surface transition-transform duration-500 group-hover:translate-x-1">
                <ArrowRight className="size-5 text-fg" aria-hidden />
              </span>
            </Link>
          </Reveal>
        )}
      </div>
    </article>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <h2 className="eyebrow">{children}</h2>
}
