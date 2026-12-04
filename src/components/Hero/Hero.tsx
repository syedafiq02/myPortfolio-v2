import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, Download, GraduationCap, Loader2, MapPin } from 'lucide-react'
import { education, hero, site } from '@/config/site'
import { featuredProjects } from '@/config/projects'
import { useCvDownload } from '@/hooks/useCvDownload'
import { scrollToSection } from '@/lib/scroll'
import { SmartImage } from '@/components/ui/SmartImage'

const ease = [0.22, 1, 0.36, 1] as const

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

  const [headLead, headAccent, headTail] = ['Building', 'Digital Experiences', '& Software Solutions.']
  const current = education.find((e) => e.current) ?? education[0]

  return (
    <section ref={ref} id="home" className="relative isolate overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40 lg:min-h-[100svh] lg:pt-44">
      {/* Hero-specific light */}
      <motion.div style={{ y: glowY }} aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[620px] w-[min(1100px,140vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--ambient-1),transparent)] blur-2xl" />
      </motion.div>

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10">
        <div>
          <motion.div {...fade(0.05)} className="flex flex-wrap items-center gap-2">
            <span className="chip">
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

          <motion.p {...fade(0.12)} className="eyebrow mt-8">
            {site.titleParts.join('  ·  ')}
          </motion.p>

          <motion.h1
            {...fade(0.2)}
            className="mt-5 text-[clamp(2.6rem,7.2vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-fg"
          >
            {headLead}{' '}
            <span className="font-serif text-[1.08em] font-normal italic tracking-[-0.02em] text-gradient">{headAccent}</span>{' '}
            <span className="text-fg">{headTail}</span>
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

          <motion.div {...fade(0.5)} className="mt-12">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted">Works with</p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies">
              {hero.techIndicators.map((t) => (
                <li key={t} className="chip font-mono text-[0.72rem]">
                  {t}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Identity card */}
        <motion.div
          style={{ y: cardY }}
          initial={reduce ? false : { opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.35, ease }}
          className="relative mx-auto w-full max-w-[400px]"
        >
          <div aria-hidden className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-accent/25 via-transparent to-accent-2/20 blur-2xl" />
          <div className="glass gradient-border rounded-[1.75rem] p-5 sm:p-6">
            <div className="relative aspect-[4/4.3] overflow-hidden rounded-2xl border border-line">
              {site.profileImage ? (
                <SmartImage src={site.profileImage} alt={`Portrait of ${site.fullName}`} placeholderLabel="Profile photo" className="h-full w-full" eager />
              ) : (
                <div className="media-placeholder relative flex h-full w-full items-center justify-center">
                  <div className="media-grid absolute inset-0 opacity-80" aria-hidden />
                  <span className="relative font-serif text-[7.5rem] italic leading-none text-gradient sm:text-[9rem]" aria-hidden>
                    {site.initials}
                  </span>
                  <span className="absolute bottom-3 left-3 rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-fg-2 backdrop-blur">
                    Photo placeholder
                  </span>
                </div>
              )}
            </div>

            <div className="mt-5">
              <p className="text-lg font-semibold leading-snug tracking-tight text-fg">{site.fullName}</p>
              <p className="mt-1 text-sm text-fg-2">{site.titleParts[0]}</p>
            </div>

            <div className="mt-5 grid gap-2.5">
              <div className="flex items-start gap-3 rounded-xl border border-line bg-surface p-3">
                <GraduationCap className="mt-0.5 size-4 shrink-0 text-accent-fg" aria-hidden />
                <div className="min-w-0">
                  <p className="text-[0.8rem] leading-snug text-fg">{current.qualification}</p>
                  <p className="mt-0.5 text-xs text-muted">UTHM · {current.period}</p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface p-3">
                <span className="shrink-0 text-xs text-muted">Featured work</span>
                <span className="flex flex-wrap justify-end gap-1.5">
                  {featuredProjects.map((p) => (
                    <span key={p.slug} className="rounded-md bg-surface-2 px-1.5 py-0.5 font-mono text-[0.65rem] text-fg-2">
                      {p.name}
                    </span>
                  ))}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToSection('about')}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 cursor-pointer items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted transition-colors hover:text-fg lg:flex"
        aria-label="Scroll to About section"
      >
        <ArrowDown className="size-3.5 animate-bounce motion-reduce:animate-none" style={{ animationDuration: '2.2s' }} aria-hidden />
        Scroll
      </motion.button>
    </section>
  )
}
