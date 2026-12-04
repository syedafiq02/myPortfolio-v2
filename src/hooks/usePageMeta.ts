import { useEffect } from 'react'

const DEFAULT_TITLE = 'Syed Afiq — Junior Software Developer | AFIQ.DEV'

/** Sets document title (and description) per page for SEO and history entries. */
export function usePageMeta(title?: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | AFIQ.DEV` : DEFAULT_TITLE
    if (description) {
      const meta = document.querySelector('meta[name="description"]')
      const prev = meta?.getAttribute('content')
      meta?.setAttribute('content', description)
      return () => {
        if (prev) meta?.setAttribute('content', prev)
      }
    }
  }, [title, description])
}
