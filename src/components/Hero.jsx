import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react'
import { profile, marqueeSkills } from '../data/content'
import portrait from '../assets/daud.jpg'

function useTypedRole(roles, typeSpeed = 70, holdTime = 1900) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[index % roles.length]

    if (!deleting && text === current) {
      const t = setTimeout(() => setDeleting(true), holdTime)
      return () => clearTimeout(t)
    }

    if (deleting && text === '') {
      setDeleting(false)
      setIndex((i) => (i + 1) % roles.length)
      return
    }

    const t = setTimeout(
      () =>
        setText((prev) =>
          deleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1),
        ),
      deleting ? 34 : typeSpeed,
    )
    return () => clearTimeout(t)
  }, [text, deleting, index, roles, typeSpeed, holdTime])

  return text
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
}

const item = {
  hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Hero() {
  const typed = useTypedRole(profile.roles)

  return (
    <section id="home" className="relative flex min-h-screen items-center pt-28 pb-16">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Copy */}
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div variants={item} className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.03] py-1.5 pl-2 pr-4 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[11px] tracking-wide text-stone-300">
                Available for AI/ML & full-stack roles
              </span>
            </motion.div>

            <motion.p variants={item} className="mb-3 font-mono text-sm text-accent/80">
              Hi, my name is
            </motion.p>

            <motion.h1
              variants={item}
              className="font-display text-[2.6rem] font-semibold leading-[0.98] tracking-tight text-white sm:text-7xl sm:leading-[0.95] lg:text-[5.25rem]"
            >
              Daud{' '}
              <span className="bg-gradient-to-r from-accent-soft via-accent to-accent-deep bg-clip-text text-transparent">
                Khalil
              </span>
            </motion.h1>

            <motion.div
              variants={item}
              className="mt-5 flex min-h-[2.25rem] items-center text-xl font-light text-stone-200 sm:text-2xl"
            >
              <span className="font-mono text-accent/60">{'>'}&nbsp;</span>
              <span>{typed}</span>
              <span className="ml-0.5 inline-block h-6 w-[2px] animate-blink bg-accent sm:h-7" />
            </motion.div>

            <motion.p
              variants={item}
              className="mt-7 max-w-xl text-[15px] leading-relaxed text-stone-300 text-balance"
            >
              {profile.summary}
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#work"
                className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-accent to-accent-deep px-6 py-3.5 text-sm font-semibold text-ink-950 transition-transform duration-300 hover:-translate-y-0.5 sm:w-auto sm:py-3"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <Sparkles size={15} />
                View My Work
              </a>

              <a
                href="#contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-stone-100 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-white sm:w-auto sm:py-3"
              >
                <Mail size={15} />
                Get in Touch
              </a>
            </motion.div>

            <motion.div variants={item} className="-ml-3 mt-9 flex items-center gap-1">
              {[
                { href: profile.github, Icon: Github, label: 'GitHub' },
                { href: profile.linkedin, Icon: Linkedin, label: 'LinkedIn' },
                { href: `mailto:${profile.email}`, Icon: Mail, label: 'Email' },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center text-stone-400 transition-all duration-300 hover:-translate-y-1 hover:text-accent"
                >
                  <Icon size={19} />
                </a>
              ))}
              <span className="h-4 w-px bg-white/10" />
              <span className="flex items-center gap-1.5 font-mono text-[11px] text-stone-400">
                <MapPin size={13} />
                {profile.location}
              </span>
            </motion.div>
          </motion.div>

          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(14px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[340px] lg:max-w-none"
          >
            <div className="relative animate-float">
              {/* glow ring */}
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-accent/18 via-haze-glow/12 to-transparent blur-2xl" />

              {/* frame */}
              <div className="group relative overflow-hidden rounded-[1.75rem] border border-white/[0.09] bg-ink-900 p-2 backdrop-blur-sm">
                <div className="relative overflow-hidden rounded-[1.35rem]">
                  <img
                    src={portrait}
                    alt="Daud Khalil"
                    className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/10 to-haze-glow/[0.10]" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-accent/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>

                {/* corner accents */}
                <span className="absolute left-3 top-3 h-5 w-5 rounded-tl-lg border-l-2 border-t-2 border-accent/50" />
                <span className="absolute bottom-3 right-3 h-5 w-5 rounded-br-lg border-b-2 border-r-2 border-haze-glow/50" />
              </div>

              {/* floating badge */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1, duration: 0.7 }}
                className="absolute left-2 bottom-12 rounded-xl sm:-left-8 border border-white/[0.09] bg-ink-850/90 px-3.5 py-2.5 backdrop-blur-md"
              >
                <p className="font-mono text-[10px] uppercase tracking-widest text-stone-400">
                  Internship
                </p>
                <p className="text-sm font-semibold text-white">Techverx, Lahore</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* skill marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute inset-x-0 bottom-0 border-y border-white/[0.05] bg-ink-900/30 py-3.5 backdrop-blur-sm"
      >
        <div className="mask-fade-x flex overflow-hidden">
          <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10">
            {[...marqueeSkills, ...marqueeSkills].map((skill, i) => (
              <span
                key={`${skill}-${i}`}
                className="flex shrink-0 items-center gap-10 font-mono text-xs uppercase tracking-[0.2em] text-stone-400"
              >
                {skill}
                <span className="h-1 w-1 rounded-full bg-accent/40" />
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7 }}
        className="absolute bottom-20 left-1/2 hidden -translate-x-1/2 text-stone-400 transition-colors hover:text-accent lg:block"
        aria-label="Scroll to about"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="block"
        >
          <ArrowDown size={18} />
        </motion.span>
      </motion.a>
    </section>
  )
}
