import { ArrowUpRight, Check, Copy, Download, Loader2, Mail } from 'lucide-react'
import { contactSection, isConfiguredUrl, site } from '@/config/site'
import { useCopyEmail } from '@/hooks/useCopyEmail'
import { useCvDownload } from '@/hooks/useCvDownload'
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from '@/components/ui/BrandIcons'
import { Reveal } from '@/components/ui/Reveal'

export function Contact() {
  const { copied, copy } = useCopyEmail()
  const { download, loading } = useCvDownload()
  const email = site.contact.email

  const socials = [
    { label: 'GitHub', url: site.contact.github, Icon: GitHubIcon },
    { label: 'LinkedIn', url: site.contact.linkedin, Icon: LinkedInIcon },
    { label: 'WhatsApp', url: site.contact.whatsapp, Icon: WhatsAppIcon },
  ]

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <div className="glass brackets relative isolate overflow-hidden rounded-2xl px-5 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute -left-24 -top-24 size-[420px] rounded-full bg-[radial-gradient(closest-side,var(--ambient-1),transparent)] blur-2xl" />
              <div className="absolute -bottom-32 -right-20 size-[460px] rounded-full bg-[radial-gradient(closest-side,var(--ambient-2),transparent)] blur-2xl" />
              <div className="tech-grid absolute inset-0 opacity-80 [mask-image:radial-gradient(ellipse_at_top_left,#000,transparent_70%)]" />
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end">
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[0.72rem] text-muted">05</span>
                  <span className="font-mono text-[0.72rem] text-highlight" aria-hidden>
                    {'//'}
                  </span>
                  <p className="eyebrow">Contact</p>
                </div>
                <h2 className="mt-5 text-[clamp(2.3rem,5.5vw,4.25rem)] font-bold leading-[1] tracking-[-0.045em] text-fg">
                  Let&rsquo;s Build Something <span className="text-gradient">Together.</span>
                </h2>
                <p className="mt-6 max-w-lg text-base leading-relaxed text-fg-2 sm:text-lg">{contactSection.supporting}</p>

                {/* Email row */}
                <div className="mt-10 flex max-w-xl flex-col gap-3 sm:flex-row">
                  <a
                    href={`mailto:${email}`}
                    className="group flex min-w-0 flex-1 items-center gap-3 rounded-lg border border-line bg-surface px-4 py-3.5 transition-colors hover:border-highlight/40"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-md bg-gradient-to-br from-highlight to-accent text-white">
                      <Mail className="size-4" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">Email me</span>
                      <span className="block truncate font-medium text-fg">{email}</span>
                    </span>
                    <ArrowUpRight className="ml-auto size-4 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" aria-hidden />
                  </a>
                  <button type="button" onClick={copy} className="btn btn-ghost h-auto min-h-12 px-5" aria-label="Copy email address">
                    {copied ? <Check className="size-4 text-emerald-500" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                    {copied ? 'Copied' : 'Copy email'}
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {socials.map(({ label, url, Icon }) =>
                  isConfiguredUrl(url) ? (
                    <a
                      key={label}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-lg border border-line bg-surface p-4 transition-all hover:-translate-y-0.5 hover:border-highlight/40"
                    >
                      <Icon className="size-5 text-fg transition-colors group-hover:text-highlight" />
                      <span className="font-medium text-fg">{label}</span>
                      <ArrowUpRight className="ml-auto size-4 text-muted transition-colors group-hover:text-highlight" aria-hidden />
                    </a>
                  ) : (
                    <div
                      key={label}
                      className="flex items-center gap-4 rounded-lg border border-dashed border-line bg-surface/50 p-4"
                      title={`${label} profile link not configured yet`}
                    >
                      <Icon className="size-5 text-muted" />
                      <span className="font-medium text-fg-2">{label}</span>
                      <span className="ml-auto rounded-full border border-line px-2.5 py-0.5 font-mono text-[0.62rem] uppercase tracking-wider text-muted">
                        Coming soon
                      </span>
                    </div>
                  ),
                )}
                <a href={site.cv.url} onClick={download} className="btn btn-primary h-14 w-full" aria-busy={loading}>
                  {loading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Download className="size-4" aria-hidden />}
                  Download CV
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
