import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Loader2, Menu, X } from 'lucide-react'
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
        className={`mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-3 rounded-full pl-5 pr-2 transition-all duration-500 sm:h-16 sm:pl-6 ${
          scrolled || open ? 'glass-strong shadow-card' : 'border border-transparent'
        }`}
      >
        <Link
          to="/"
          onClick={go('home')}
          className="group flex shrink-0 items-center gap-2 text-[0.95rem] font-semibold tracking-[0.06em] text-fg"
          aria-label={`${site.wordmark} — home`}
        >
          <span className="relative grid size-2 place-items-center" aria-hidden>
            <span className="absolute size-2 rounded-full bg-highlight" />
            <span className="absolute size-2 animate-ping rounded-full bg-highlight opacity-40 motion-reduce:hidden" style={{ animationDuration: '2.8s' }} />
          </span>
          AFIQ<span className="text-accent-fg">.</span>DEV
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
                  className={`relative block rounded-full px-3.5 py-2 text-sm transition-colors duration-300 ${
                    isActive ? 'text-fg' : 'text-fg-2 hover:text-fg'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-0 -z-10 rounded-full border border-line bg-surface-2"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute -bottom-0.5 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-gradient-to-r from-accent to-accent-2"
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
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-line bg-surface text-fg lg:hidden"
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
              className="glass-strong mx-auto mt-2 max-w-[1200px] overflow-hidden rounded-3xl p-2 shadow-card lg:hidden"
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
                        className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-base transition-colors ${
                          isActive ? 'bg-surface-2 text-fg' : 'text-fg-2 hover:bg-surface hover:text-fg'
                        }`}
                      >
                        {item.label}
                        {isActive && <span className="size-1.5 rounded-full bg-highlight" aria-hidden />}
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
