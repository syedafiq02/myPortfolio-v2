import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function NotFound() {
  usePageMeta('Page not found')
  return (
    <section className="container-x flex min-h-[80svh] flex-col items-center justify-center pt-24 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-4 font-display text-[clamp(3.5rem,12vw,8rem)] font-bold leading-none tracking-[-0.05em] text-gradient">Lost in space.</h1>
      <p className="mt-6 max-w-md text-fg-2">The page you are looking for doesn’t exist or has been moved.</p>
      <Link to="/" className="btn btn-primary mt-10">
        <ArrowLeft className="size-4" aria-hidden />
        Back to home
      </Link>
    </section>
  )
}
