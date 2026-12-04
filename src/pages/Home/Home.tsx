import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Hero } from '@/components/Hero/Hero'
import { About } from '@/components/About/About'
import { Experience } from '@/components/Experience/Experience'
import { FeaturedProjects } from '@/components/Projects/FeaturedProjects'
import { OtherProjects } from '@/components/Projects/OtherProjects'
import { Skills } from '@/components/Skills/Skills'
import { Contact } from '@/components/Contact/Contact'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function Home() {
  const { hash } = useLocation()
  usePageMeta()

  // Arriving from another page with /#section → scroll to that section.
  useEffect(() => {
    if (!hash) return
    const id = decodeURIComponent(hash.slice(1))
    // Instant jump (CSS smooth-scroll would be interrupted by the page swap).
    const t = window.setTimeout(() => {
      const el = document.getElementById(id)
      if (!el) return
      const root = document.documentElement
      root.style.scrollBehavior = 'auto'
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 80)
      requestAnimationFrame(() => (root.style.scrollBehavior = ''))
    }, 30)
    return () => window.clearTimeout(t)
  }, [hash])

  return (
    <>
      <Hero />
      <About />
      <Experience />
      <FeaturedProjects />
      <OtherProjects />
      <Skills />
      <Contact />
    </>
  )
}
