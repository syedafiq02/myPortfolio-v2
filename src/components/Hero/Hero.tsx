import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, Code2, Download, Globe, Layers, Loader2, MapPin } from 'lucide-react'
import { education, hero, site } from '@/config/site'
import { featuredProjects } from '@/config/projects'
import { useCvDownload } from '@/hooks/useCvDownload'
import { scrollToSection } from '@/lib/scroll'
import { SmartImage } from '@/components/ui/SmartImage'

const ease = [0.22, 1, 0.36, 1] as const
const labelIcons = [Code2, Globe, Layers]

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { download, loading } = useCvDownload()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const glowY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '30%'])
  const cardY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40])

  const fade = (delay: number) => ({
    initial: reduce ? false : ({ opacity: 0, y: 20 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease },
  })

  // "Engineering Ideas Into Digital Solutions." → accent on the last two words.
  const words = hero.heading.split(' ')
  const headLead = words.slice(0, -2).join(' ')
  const headAccent = words.slice(-2).join(' ')
  const current = education.find((e) => e.current) ?? education[0]

  const specs = [
    { k: 'Role', v: site.titleParts[0] },
    { k: 'Study', v: 'Computer Science (Multimedia Computing)' },
    { k: 'Institution', v: `UTHM · ${current.period}` },
    { k: 'Location', v: site.location },
  ]

  return (
    <section ref={ref} id="home" className="relative isolate overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-36 lg:min-h-[100svh] lg:pt-40">
      {/* ── Hero backdrop: animated grid, ambient cyan/blue light, circuit trace ── */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute inset-x-0 -top-[120px] bottom-0"
          style={{
            maskImage: 'radial-gradient(ellipse 70% 60% at 50% 35%, #000 20%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 35%, #000 20%, transparent 75%)',
          }}
        >
          <div className="tech-grid grid-pan absolute inset-x-0 -top-[120px] h-[calc(100%+240px)]" />
        </div>
        <motion.div style={{ y: glowY }} className="absolute inset-0">
          <div className="absolute left-[8%] top-[6%] h-[520px] w-[min(900px,120vw)] rounded-full bg-[radial-gradient(closest-side,var(--ambient-1),transparent)] blur-2xl" />
          <div className="absolute right-[-10%] top-[25%] h-[480px] w-[min(700px,100vw)] rounded-full bg-[radial-gradient(closest-side,var(--ambient-2),transparent)] blur-2xl" />
        </motion.div>
        <CircuitTrace />
      </div>

      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-[1.3fr_0.7fr] lg:gap-12">
          <div className="min-w-0">
            <motion.div {...fade(0.05)} className="flex flex-wrap items-center gap-2">
              <span className="chip border-highlight/25 bg-highlight/[0.06] text-fg">
                <span className="relative flex size-2" aria-hidden>
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" style={{ animationDuration: '2.4s' }} />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                </span>
                {hero.status}
              </span>
              <span className="chip hidden sm:inline-flex">
                <MapPin className="size-3.5" aria-hidden /> {site.location}
              </span>
            </motion.div>

            <motion.p {...fade(0.12)} className="mt-8 font-mono text-[0.72rem] uppercase tracking-[0.18em] text-muted">
              <span className="text-highlight">&gt;</span> {site.shortName} <span className="text-highlight">/</span> {site.titleParts[0]}
              <span className="blink ml-1 inline-block h-[0.9em] w-[0.5em] translate-y-[0.12em] bg-highlight" aria-hidden />
            </motion.p>

            <motion.h1
              {...fade(0.2)}
              className="mt-5 text-[clamp(2.5rem,7vw,5.25rem)] font-bold leading-[0.98] tracking-[-0.045em] text-fg"
            >
              {headLead} <span className="text-gradient">{headAccent}</span>
            </motion.h1>

            <motion.p {...fade(0.3)} className="mt-7 max-w-xl text-base leading-relaxed text-fg-2 sm:text-lg">
              {hero.supporting}
            </motion.p>

            <motion.div {...fade(0.4)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('projects')
                }}
                className="btn btn-primary group h-12 px-6"
              >
                Explore Projects
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </a>
              <a href={site.cv.url} onClick={download} className="btn btn-ghost h-12 px-6" aria-busy={loading}>
                {loading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Download className="size-4" aria-hidden />}
                Download CV
              </a>
            </motion.div>

            <motion.div {...fade(0.5)} className="mt-11 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <p className="shrink-0 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted">Works with</p>
              <span className="hidden h-px w-8 bg-line-strong sm:block" aria-hidden />
              <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                {hero.techIndicators.map((t) => (
                  <li key={t} className="chip font-mono text-[0.72rem]">
                    {t}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* ── Identity spec panel ── */}
          <motion.div
            style={{ y: cardY }}
            initial={reduce ? false : { opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.35, ease }}
            className="relative mx-auto w-full max-w-[400px]"
          >
            <div aria-hidden className="absolute -inset-8 -z-10 rounded-[2rem] bg-[radial-gradient(closest-side,var(--ambient-1),transparent)] blur-2xl" />
            <div className="glass brackets rounded-xl">
              {/* Panel header */}
              <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
                <span className="flex items-center gap-1.5" aria-hidden>
                  <span className="size-2 rounded-full bg-line-strong" />
                  <span className="size-2 rounded-full bg-line-strong" />
                  <span className="size-2 rounded-full bg-highlight shadow-[0_0_8px_var(--glow)]" />
                </span>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">afiq.dev / profile</span>
              </div>

              <div className="p-4 sm:p-5">
                <div className="relative aspect-[4/4.1] overflow-hidden rounded-lg border border-line">
                  {site.profileImage ? (
                    <SmartImage src={site.profileImage} alt={`Portrait of ${site.fullName}`} placeholderLabel="Profile photo" className="h-full w-full" eager />
                  ) : (
                    <div className="media-placeholder relative flex h-full w-full items-center justify-center">
                      <div className="media-grid absolute inset-0 opacity-80" aria-hidden />
                      <span className="relative font-display text-[7rem] font-bold leading-none text-gradient sm:text-[8.5rem]" aria-hidden>
                        {site.initials}
                      </span>
                    </div>
                  )}
                  {/* Scan line + viewfinder ticks */}
                  <div aria-hidden className="pointer-events-none absolute inset-0">
                    <div className="scan-line absolute inset-x-0 top-0 h-[12%] bg-gradient-to-b from-transparent via-[color-mix(in_srgb,var(--highlight)_18%,transparent)] to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 rounded border border-white/15 bg-black/40 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-white/85 backdrop-blur">
                      {site.initials} · {site.location}
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="font-display text-lg font-semibold leading-snug tracking-tight text-fg">{site.fullName}</p>
                </div>

                <dl className="mt-4 divide-y divide-[var(--border)] rounded-lg border border-line bg-bg/40">
                  {specs.map((s) => (
                    <div key={s.k} className="grid grid-cols-[92px_1fr] gap-3 px-3 py-2.5">
                      <dt className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-muted">{s.k}</dt>
                      <dd className="min-w-0 text-[0.8rem] leading-snug text-fg">{s.v}</dd>
                    </div>
                  ))}
                  <div className="grid grid-cols-[92px_1fr] gap-3 px-3 py-2.5">
                    <dt className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-muted">Featured</dt>
                    <dd className="flex flex-wrap gap-1.5">
                      {featuredProjects.map((p) => (
                        <span key={p.slug} className="rounded border border-highlight/20 bg-highlight/[0.06] px-1.5 py-0.5 font-mono text-[0.64rem] text-accent-fg">
                          {p.name}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Professional labels strip ── */}
        <motion.ul {...fade(0.6)} className="mt-16 grid gap-3 sm:grid-cols-3 lg:mt-20" aria-label="Professional focus">
          {hero.labels.map((label, i) => {
            const Icon = labelIcons[i % labelIcons.length]
            return (
              <li
                key={label}
                className="brackets group flex items-center gap-3 rounded-lg border border-line bg-panel px-4 py-3.5 backdrop-blur-sm transition-colors duration-300 hover:border-highlight/40"
              >
                <Icon className="size-[18px] shrink-0 text-highlight" strokeWidth={1.75} aria-hidden />
                <span className="tag-bracket min-w-0 whitespace-normal text-fg sm:text-[0.62rem] lg:text-[0.7rem]">{label}</span>
                <span className="ml-auto hidden font-mono text-[0.62rem] text-muted lg:inline">0{i + 1}</span>
              </li>
            )
          })}
        </motion.ul>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToSection('about')}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 cursor-pointer items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted transition-colors hover:text-highlight xl:flex"
        aria-label="Scroll to About section"
      >
        <ArrowDown className="size-3.5 animate-bounce motion-reduce:animate-none" style={{ animationDuration: '2.2s' }} aria-hidden />
        Scroll
      </motion.button>
    </section>
  )
}

/** Thin circuit-board traces with a travelling signal — decorative, low-cost SVG. */
function CircuitTrace() {
  return (
    <svg
      className="absolute right-0 top-24 hidden h-[560px] w-[55%] opacity-70 lg:block"
      viewBox="0 0 700 560"
      fill="none"
      preserveAspectRatio="xMaxYMin meet"
    >
      <g stroke="var(--border-strong)" strokeWidth="1">
        <path d="M0 120 H220 L260 160 H520 L560 120 H700" />
        <path d="M80 440 H300 L340 400 H700" />
        <path d="M420 0 V60 L460 100 V260" />
      </g>
      <g stroke="var(--highlight)" strokeWidth="1.5" strokeLinecap="round" opacity="0.8">
        <path className="trace-signal" d="M0 120 H220 L260 160 H520 L560 120 H700" />
        <path className="trace-signal" style={{ animationDelay: '2.2s' }} d="M80 440 H300 L340 400 H700" />
      </g>
      <g fill="var(--highlight)">
        <rect x="256" y="156" width="8" height="8" opacity="0.7" />
        <rect x="336" y="396" width="8" height="8" opacity="0.7" />
        <rect x="456" y="256" width="8" height="8" opacity="0.5" />
      </g>
    </svg>
  )
}
