import { useCallback, useState } from 'react'
import { site } from '@/config/site'
import { useToast } from './useToast'

/**
 * Downloads the CV only if the PDF actually exists. Static hosts (Vite dev,
 * Cloudflare SPA mode) answer unknown paths with index.html, so we check the
 * content type instead of trusting the status code.
 */
export function useCvDownload() {
  const toast = useToast()
  const [loading, setLoading] = useState(false)

  const download = useCallback(
    async (e?: React.MouseEvent) => {
      e?.preventDefault()
      if (loading) return
      setLoading(true)
      try {
        const res = await fetch(site.cv.url, { method: 'HEAD', cache: 'no-cache' })
        const type = res.headers.get('content-type') ?? ''
        if (!res.ok || !type.includes('pdf')) throw new Error('missing')
        const a = document.createElement('a')
        a.href = site.cv.url
        a.download = site.cv.fileName
        document.body.appendChild(a)
        a.click()
        a.remove()
        toast('CV download started')
      } catch {
        toast('The CV has not been uploaded yet — please check back soon.', 'info')
      } finally {
        setLoading(false)
      }
    },
    [loading, toast],
  )

  return { download, loading }
}
