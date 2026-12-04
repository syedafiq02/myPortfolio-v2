import { ArrowUp } from 'lucide-react'
import { site } from '@/config/site'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col items-start justify-between gap-6 py-10 sm:flex-row sm:items-center">
        <div>
          <p className="text-[0.95rem] font-semibold tracking-[0.06em] text-fg">
            AFIQ<span className="text-accent-fg">.</span>DEV
          </p>
          <p className="mt-2 text-sm text-muted">
            © {new Date().getFullYear()} {site.fullName}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <a href={`mailto:${site.contact.email}`} className="text-sm text-fg-2 transition-colors hover:text-fg">
            {site.contact.email}
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-line bg-surface text-fg-2 transition-all hover:-translate-y-0.5 hover:text-fg"
            aria-label="Back to top"
          >
            <ArrowUp className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </footer>
  )
}
