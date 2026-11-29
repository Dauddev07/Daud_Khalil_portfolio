import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Brain, Code2, Rocket } from 'lucide-react'
import { profile, stats } from '../data/content'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

function Counter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: false, amount: 0.5 })
  const [display, setDisplay] = useState('0')

  useEffect(() => {
    if (!inView) return
    const target = parseFloat(value)
    const decimals = (value.split('.')[1] || '').length
    const duration = 1400
    const start = performance.now()
    let frame

    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisplay((target * eased).toFixed(decimals))
      if (p < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, value])

  return (
    <span ref={ref}>
      {display}
      <span className="text-accent">{suffix}</span>
    </span>
  )
}

const pillars = [
  {
    Icon: Brain,
    title: 'AI that ships',
    body: 'LangChain agents and RAG pipelines wired into real products — with intent routing and retrieval designed to keep cost and latency sane.',
  },
  {
    Icon: Code2,
    title: 'Full-stack by default',
    body: 'FastAPI, Nest.js and Express on the server; React and Next.js on the client. I am comfortable owning a feature from schema to pixel.',
  },
  {
    Icon: Rocket,
    title: 'Production minded',
    body: 'Multi-tenant auth, migrations, Docker, background jobs and deploys on Render and Vercel — the parts that turn a demo into a product.',
  },
]

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="About"
          title="Turning AI prototypes into products people log into."
        />

        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="space-y-5">
            {profile.intro.map((para, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p className="text-[15px] leading-[1.85] text-stone-300">{para}</p>
              </Reveal>
            ))}

            <Reveal delay={0.3}>
              <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.05] sm:grid-cols-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="group bg-ink-900/80 px-4 py-6 text-center transition-colors duration-500 hover:bg-ink-850"
                  >
                    <p className="font-display text-3xl font-semibold text-white">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-stone-400">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="space-y-4">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 0.12} direction="left">
                <motion.div
                  whileHover={{ x: 6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className="card group p-6"
                >
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/[0.08] text-accent transition-colors duration-500 group-hover:border-accent/50 group-hover:bg-accent/15">
                      <pillar.Icon size={18} />
                    </span>
                    <div>
                      <h3 className="mb-1.5 font-medium text-white">{pillar.title}</h3>
                      <p className="text-[13.5px] leading-relaxed text-stone-300">{pillar.body}</p>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
