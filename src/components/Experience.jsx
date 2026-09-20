import { motion } from 'framer-motion'
import { Briefcase, MapPin, CalendarDays } from 'lucide-react'
import { experience } from '../data/content'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Experience"
          title="Where I have shipped in a real team."
        />

        <div className="relative">
          {/* timeline rail */}
          <motion.span
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="absolute left-[15px] top-2 hidden h-[calc(100%-1rem)] w-px origin-top bg-gradient-to-b from-accent/60 via-accent/20 to-transparent sm:block"
          />

          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.1}>
              <article className="relative sm:pl-14">
                {/* node */}
                <span className="absolute left-0 top-1.5 hidden h-8 w-8 items-center justify-center rounded-full border border-accent/30 bg-ink-900 text-accent sm:flex">
                  <Briefcase size={14} />
                  <span className="absolute inset-0 rounded-full border border-accent/40 animate-pulseRing" />
                </span>

                <div className="card p-6 sm:p-8">
                  <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-accent/[0.07] blur-3xl" />

                  <div className="relative">
                    <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-white">
                          {job.role}
                        </h3>
                        <p className="mt-1 text-accent-soft">{job.company}</p>
                      </div>
                      <div className="flex flex-col gap-1.5 sm:items-end">
                        <span className="flex items-center gap-1.5 font-mono text-[11px] text-stone-400">
                          <CalendarDays size={12} />
                          {job.period}
                          <span className="text-stone-400">·</span>
                          {job.length}
                        </span>
                        <span className="flex items-center gap-1.5 font-mono text-[11px] text-stone-400">
                          <MapPin size={12} />
                          {job.location}
                        </span>
                      </div>
                    </div>

                    <p className="mb-6 text-[14.5px] leading-relaxed text-stone-300">
                      {job.summary}
                    </p>

                    <ul className="space-y-3">
                      {job.points.map((point, pi) => (
                        <motion.li
                          key={pi}
                          initial={{ opacity: 0, x: -12 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: false }}
                          transition={{ delay: 0.08 * pi, duration: 0.5 }}
                          className="flex gap-3 text-[14px] leading-relaxed text-stone-300"
                        >
                          <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                          {point}
                        </motion.li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap gap-2 border-t border-white/[0.06] pt-6">
                      {job.stack.map((tech) => (
                        <span key={tech} className="chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
