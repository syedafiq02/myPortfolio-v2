import { ArrowUpRight, Clock } from 'lucide-react'
import { isConfiguredUrl } from '@/config/site'

interface Props {
  url: string | null
  projectName: string
  size?: 'sm' | 'md'
  variant?: 'primary' | 'ghost'
}

/**
 * "Visit Live Website ↗" — opens in a new tab.
 * url === null → renders nothing (video-only projects such as KRIS KOPSYA).
 * placeholder url → disabled button labelled as pending.
 */
export function LiveSiteButton({ url, projectName, size = 'md', variant = 'primary' }: Props) {
  if (url === null) return null
  const cls = `btn ${variant === 'primary' ? 'btn-primary' : 'btn-ghost'} ${size === 'sm' ? 'btn-sm' : ''}`

  if (!isConfiguredUrl(url)) {
    return (
      <span
        className={cls}
        aria-disabled="true"
        title={`The ${projectName} live URL has not been configured yet`}
        role="link"
      >
        <Clock className="size-4" aria-hidden />
        Live link coming soon
      </span>
    )
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${cls} group`}
      aria-label={`Visit the ${projectName} live website (opens in a new tab)`}
    >
      Visit Live Website
      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
    </a>
  )
}
