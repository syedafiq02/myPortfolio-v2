import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Cpu, Download, Loader2, Menu, X } from 'lucide-react'
import { navItems, site, type SectionId } from '@/config/site'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useCvDownload } from '@/hooks/useCvDownload'
import { scrollToSection } from '@/lib/scroll'
import { ThemeToggle } from '@/components/ThemeToggle/ThemeToggle'

const sectionIds = navItems.map((n) => n.id)

export function Navigation() {
  const location = useLocation()
  const navigate = useNavigate()
  const onHome = location.pathname === '/'
  const active = useActiveSection(sectionIds, onHome)
  const { download, loading } = useCvDownload()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change / Escape; lock body scroll while open.
  useEffect(() => setOpen(false), [location.pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open])

  const go = (id: SectionId) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    if (onHome) {
      scrollToSection(id)
      history.replaceState(null, '', id === 'home' ? '/' : `/#${id}`)
    } else {
      navigate(id === 'home' ? '/' : `/#${id}`)
    }
  }

  const currentActive = onHome ? active : location.pathname.startsWith('/projects') ? 'projects' : ''

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Primary"
        className={`mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-3 rounded-xl pl-2.5 pr-2 transition-all duration-500 sm:h-16 sm:pl-3 ${
          scrolled || open ? 'glass-strong shadow-card' : 'border border-transparent'
        }`}
      >
        <Link
          to="/"
          onClick={go('home')}
          className="group flex shrink-0 items-center gap-2.5 font-display text-[1rem] font-bold tracking-[0.04em] text-fg"
          aria-label={`${site.wordmark} — home`}
        >
          <span
            className="relative grid size-9 place-items-center rounded-lg border border-highlight/30 bg-surface text-highlight shadow-[0_0_18px_-6px_var(--glow)] transition-colors group-hover:border-highlight/60 sm:size-10"
            aria-hidden
          >
            <Cpu className="size-[18px]" strokeWidth={1.75} />
          </span>
          <span>
            AFIQ<span className="text-highlight">.</span>
            <span className="text-highlight">DEV</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = currentActive === item.id
            return (
              <li key={item.id}>
                <a
                  href={item.id === 'home' ? '/' : `/#${item.id}`}
                  onClick={go(item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative block rounded-md px-3.5 py-2 text-sm transition-colors duration-300 ${
                    isActive ? 'text-fg' : 'text-fg-2 hover:text-fg'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-0 -z-10 rounded-md border border-highlight/20 bg-highlight/[0.07]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute -bottom-px left-1/2 h-[2px] w-6 -translate-x-1/2 bg-highlight shadow-[0_0_10px_var(--glow)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={site.cv.url}
            onClick={download}
            className="btn btn-primary btn-sm hidden sm:inline-flex"
            aria-busy={loading}
          >
            {loading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Download className="size-4" aria-hidden />}
            Download CV
          </a>
          <button
            type="button"
            className="grid size-10 cursor-pointer place-items-center rounded-lg border border-line bg-surface text-fg transition-colors hover:border-highlight/50 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="size-[18px]" aria-hidden /> : <Menu className="size-[18px]" aria-hidden />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 -z-10 bg-bg/60 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="glass-strong mx-auto mt-2 max-w-[1240px] overflow-hidden rounded-xl p-2 shadow-card lg:hidden"
            >
              <ul className="flex flex-col">
                {navItems.map((item, i) => {
                  const isActive = currentActive === item.id
                  return (
                    <motion.li key={item.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.03 * i }}>
                      <a
                        href={item.id === 'home' ? '/' : `/#${item.id}`}
                        onClick={go(item.id)}
                        aria-current={isActive ? 'location' : undefined}
                        className={`flex items-center justify-between rounded-lg px-4 py-3.5 text-base transition-colors ${
                          isActive ? 'bg-highlight/[0.07] text-fg' : 'text-fg-2 hover:bg-surface hover:text-fg'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span className="font-mono text-[0.68rem] text-muted">0{i}</span>
                          {item.label}
                        </span>
                        {isActive && <span className="size-1.5 bg-highlight shadow-[0_0_8px_var(--glow)]" aria-hidden />}
                      </a>
                    </motion.li>
                  )
                })}
              </ul>
              <div className="mt-2 border-t border-line p-2 pt-3">
                <a href={site.cv.url} onClick={download} className="btn btn-primary w-full">
                  {loading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Download className="size-4" aria-hidden />}
                  Download CV
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
