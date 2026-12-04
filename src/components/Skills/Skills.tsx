import { BarChart3, Cloud, Code2, Database, GitBranch, Globe, Languages, Palette, Sparkles, type LucideIcon } from 'lucide-react'
import { skillGroups, type SkillIcon } from '@/config/site'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { RevealItem } from '@/components/ui/Reveal'

const icons: Record<SkillIcon, LucideIcon> = {
  code: Code2,
  globe: Globe,
  database: Database,
  git: GitBranch,
  cloud: Cloud,
  chart: BarChart3,
  palette: Palette,
  sparkles: Sparkles,
  languages: Languages,
}

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="Technical Skills"
          title={
            <>
              Tools of the <span className="text-gradient">craft.</span>
            </>
          }
          description="Languages, platforms and creative tools I work with."
        />

        {/* Stack matrix: one instrument panel divided into modules (hairline gaps) */}
        <div className="glass brackets mt-14 rounded-xl p-px">
          <ul className="grid gap-px overflow-hidden rounded-[11px] bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group, i) => {
              const Icon = icons[group.icon]
              return (
                <RevealItem
                  key={group.title}
                  delay={(i % 3) * 0.06}
                  className="group relative h-full overflow-hidden bg-surface p-5 transition-colors duration-500 hover:bg-surface-2 sm:p-6"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-12 -top-12 size-36 rounded-full bg-[radial-gradient(closest-side,var(--ambient-1),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-md border border-highlight/25 bg-highlight/[0.06] text-highlight">
                      <Icon className="size-[17px]" strokeWidth={1.75} aria-hidden />
                    </span>
                    <h3 className="text-[0.95rem] font-semibold tracking-tight text-fg">{group.title}</h3>
                    <span className="ml-auto font-mono text-[0.62rem] text-muted">{String(group.skills.length).padStart(2, '0')}</span>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((s) => (
                      <li
                        key={s}
                        className="rounded-md border border-line bg-bg/40 px-2.5 py-1.5 font-mono text-[0.78rem] text-fg-2 transition-colors duration-300 group-hover:border-line-strong group-hover:text-fg"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </RevealItem>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
