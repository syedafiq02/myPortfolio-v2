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
              Tools of the{' '}
              <span className="font-serif font-normal italic tracking-[-0.01em] text-gradient">craft.</span>
            </>
          }
          description="Languages, platforms and creative tools I work with."
        />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.icon]
            return (
              <RevealItem
                key={group.title}
                delay={(i % 4) * 0.06}
                className={`glass group relative h-full overflow-hidden rounded-2xl p-5 transition-[translate,box-shadow,border-color] duration-500 hover:-translate-y-1 hover:border-line-strong hover:shadow-lift sm:p-6`}
              >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-[radial-gradient(closest-side,var(--ambient-1),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl border border-line bg-surface-2 text-accent-fg transition-colors duration-300 group-hover:text-fg">
                      <Icon className="size-[18px]" aria-hidden />
                    </span>
                    <h3 className="text-[0.95rem] font-semibold tracking-tight text-fg">{group.title}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((s) => (
                      <li
                        key={s}
                        className="rounded-lg border border-line bg-surface px-2.5 py-1.5 text-sm text-fg-2 transition-colors duration-300 group-hover:text-fg"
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
    </section>
  )
}
