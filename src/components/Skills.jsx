import { motion } from 'framer-motion'
import { skillGroups } from '../data/content'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      {/* section divider glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title="The stack I build with."
          description="A toolkit that spans the whole path — from the agent and the API behind it to the interface someone actually clicks."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.title} delay={gi * 0.1}>
              <div className="card group h-full p-6 sm:p-7">
                {/* hover sheen */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/[0.06] via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

                <div className="relative">
                  <div className="mb-1 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-xl font-semibold text-white">
                      {group.title}
                    </h3>
                    <span className="font-mono text-[11px] text-stone-400">
                      0{gi + 1}
                    </span>
                  </div>
                  <p className="mb-6 text-[13px] text-stone-400">{group.caption}</p>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item, i) => (
                      <motion.span
                        key={item}
                        initial={{ opacity: 0, scale: 0.85 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: false }}
                        transition={{ delay: 0.04 * i, duration: 0.4 }}
                        className="chip"
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
