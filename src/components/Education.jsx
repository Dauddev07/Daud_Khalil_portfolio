import { GraduationCap, Languages } from 'lucide-react'
import { education, languages } from '../data/content'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

      <div className="container-x">
        <SectionHeading index="05" eyebrow="Education" title="Academic background." />

        <div className="grid gap-5 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="space-y-4">
            {education.map((edu, i) => (
              <Reveal key={edu.degree} delay={i * 0.1}>
                <div className="card group flex items-start gap-4 p-6 sm:gap-5 sm:p-7">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/[0.08] text-accent transition-colors duration-500 group-hover:border-accent/50">
                    <GraduationCap size={19} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-medium text-white">{edu.degree}</h3>
                      <span className="font-mono text-[11px] text-stone-400">{edu.period}</span>
                    </div>
                    <p className="mt-1 text-[14px] text-stone-300">{edu.school}</p>
                    <p className="mt-2.5 inline-block rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-accent-soft">
                      {edu.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2} direction="left">
            <div className="card h-full p-6 sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-haze-glow/20 bg-haze-glow/[0.08] text-haze-glow">
                  <Languages size={16} />
                </span>
                <h3 className="font-medium text-white">Languages</h3>
              </div>
              <ul className="space-y-4">
                {languages.map((lang) => (
                  <li key={lang.name} className="flex items-center justify-between">
                    <span className="text-[14px] text-stone-200">{lang.name}</span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-stone-400">
                      {lang.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
