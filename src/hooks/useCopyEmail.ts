import { useCallback, useState } from 'react'
import { site } from '@/config/site'
import { useToast } from './useToast'

async function copyText(text: string) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text)
    return
  }
  // Fallback for non-secure contexts / older browsers
  const ta = document.createElement('textarea')
  ta.value = text
  ta.setAttribute('readonly', '')
  ta.style.position = 'fixed'
  ta.style.opacity = '0'
  document.body.appendChild(ta)
  ta.select()
  const ok = document.execCommand('copy')
  document.body.removeChild(ta)
  if (!ok) throw new Error('copy failed')
}

export function useCopyEmail() {
  const toast = useToast()
  const [copied, setCopied] = useState(false)

  const copy = useCallback(async () => {
    try {
      await copyText(site.contact.email)
      setCopied(true)
      toast('Email copied to clipboard')
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      toast(`Copy failed — email: ${site.contact.email}`, 'info')
    }
  }, [toast])

  return { copied, copy }
}
