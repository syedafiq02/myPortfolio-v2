import { ArrowUp } from 'lucide-react'
import { site } from '@/config/site'

export function Footer() {
  return (
    <footer className="relative border-t border-line">
      <span aria-hidden className="absolute -top-px left-0 h-px w-40 bg-gradient-to-r from-highlight to-transparent" />
      <div className="container-x flex flex-col items-start justify-between gap-6 py-10 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-[1rem] font-bold tracking-[0.04em] text-fg">
            AFIQ<span className="text-highlight">.DEV</span>
          </p>
          <p className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">Futuristic Engineering</p>
          <p className="mt-2 text-sm text-muted">
            © {new Date().getFullYear()} {site.fullName}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <a href={`mailto:${site.contact.email}`} className="min-w-0 truncate text-sm text-fg-2 transition-colors hover:text-highlight">
            {site.contact.email}
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
            className="grid size-10 cursor-pointer place-items-center rounded-lg border border-line bg-surface text-fg-2 transition-all hover:-translate-y-0.5 hover:border-highlight/50 hover:text-highlight"
            aria-label="Back to top"
          >
            <ArrowUp className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </footer>
  )
}
