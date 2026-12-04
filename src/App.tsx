import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { ThemeProvider } from '@/hooks/useTheme'
import { ToastProvider } from '@/hooks/useToast'
import { Navigation } from '@/components/Navigation/Navigation'
import { Footer } from '@/components/Footer/Footer'
import { AmbientBackground } from '@/components/ui/AmbientBackground'
import Home from '@/pages/Home/Home'
import ProjectDetails from '@/pages/ProjectDetails/ProjectDetails'
import NotFound from '@/pages/NotFound/NotFound'

function AnimatedRoutes() {
  const location = useLocation()

  // New page without a hash → start at the top.
  useEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname, location.hash])

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        key={location.pathname}
        id="main"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<ProjectDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ToastProvider>
          {/* reducedMotion="user" makes every Framer Motion animation respect the OS setting */}
          <MotionConfig reducedMotion="user">
            <a
              href="#main"
              className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-full bg-accent px-4 py-2 text-sm text-white transition-transform focus:translate-y-0"
            >
              Skip to content
            </a>
            <AmbientBackground />
            <Navigation />
            <AnimatedRoutes />
            <Footer />
          </MotionConfig>
        </ToastProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}
