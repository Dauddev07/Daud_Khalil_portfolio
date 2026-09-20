import { motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Github, Lock, Star } from 'lucide-react'
import { projects, profile } from '../data/content'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import ProjectVisual from './ProjectVisual'

function LinkButton({ href, children, Icon, primary = false }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center gap-2 rounded-lg px-4 py-3 text-[13px] font-medium transition-all duration-300 hover:-translate-y-0.5 ${
        primary
          ? 'bg-accent/15 text-accent-soft ring-1 ring-inset ring-accent/30 hover:bg-accent/25 hover:ring-accent/60'
          : 'border border-white/[0.09] bg-white/[0.02] text-stone-200 hover:border-white/20 hover:text-white'
      }`}
    >
      <Icon size={14} />
      {children}
    </a>
  )
}

function FeaturedProject({ project, index }) {
  const flipped = index % 2 === 1

  return (
    <Reveal amount={0.15}>
      <article className="group relative">
        <div
          className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-12 ${
            flipped ? 'lg:[direction:rtl]' : ''
          }`}
        >
          {/* visual */}
          <motion.div
            whileHover={{ scale: 1.015, rotateY: flipped ? -2 : 2 }}
            transition={{ type: 'spring', stiffness: 220, damping: 22 }}
            className="relative lg:[direction:ltr]"
            style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
          >
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-accent/10 to-haze-glow/10 opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100" />
            <ProjectVisual project={project} />
          </motion.div>

          {/* copy */}
          <div className="lg:[direction:ltr]">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-accent-soft">
                <Star size={10} />
                Featured
              </span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-stone-400">
                {project.category}
              </span>
              <span className="font-mono text-[11px] text-stone-400">{project.year}</span>
            </div>

            <h3 className="font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-2 text-[14px] text-accent-soft/80">{project.tagline}</p>

            <p className="mt-5 text-[14.5px] leading-relaxed text-stone-300">
              {project.description}
            </p>

            <ul className="mt-6 space-y-2.5">
              {project.highlights.map((h, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: 0.07 * i, duration: 0.5 }}
                  className="flex gap-3 text-[13.5px] leading-relaxed text-stone-300"
                >
                  <span className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                  {h}
                </motion.li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="chip">
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {project.links?.live && (
                <LinkButton href={project.links.live} Icon={ExternalLink} primary>
                  Live Demo
                </LinkButton>
              )}
              {project.links?.code && (
                <LinkButton href={project.links.code} Icon={Github}>
                  Source Code
                </LinkButton>
              )}
              {project.links?.org && (
                <LinkButton href={project.links.org} Icon={Lock}>
                  Private — PMO Vision 360
                </LinkButton>
              )}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

function ProjectCard({ project, delay }) {
  return (
    <Reveal delay={delay}>
      <motion.article
        whileHover={{ y: -8 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="card group flex h-full flex-col p-6 sm:p-7"
      >
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.accent} opacity-0 transition-opacity duration-700 group-hover:opacity-100`}
        />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="relative flex h-full flex-col">
          <div className="mb-4 flex items-start justify-between gap-4">
            <span className="font-mono text-[10px] uppercase tracking-widest text-stone-400">
              {project.category}
            </span>
            <div className="-m-2.5 flex items-center text-stone-400">
              {project.links?.code && (
                <a
                  href={project.links.code}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} source code`}
                  className="flex h-11 w-11 items-center justify-center transition-colors hover:text-accent"
                >
                  <Github size={16} />
                </a>
              )}
              {project.links?.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} live demo`}
                  className="flex h-11 w-11 items-center justify-center transition-all hover:-translate-y-0.5 hover:text-accent"
                >
                  <ArrowUpRight size={17} />
                </a>
              )}
            </div>
          </div>

          <h3 className="font-display text-xl font-semibold text-white transition-colors duration-300 group-hover:text-accent-soft">
            {project.title}
          </h3>
          <p className="mt-2 text-[13px] text-stone-400">{project.tagline}</p>

          <p className="mt-4 text-[13.5px] leading-relaxed text-stone-300">
            {project.description}
          </p>

          <ul className="mt-5 space-y-2">
            {project.highlights.slice(0, 3).map((h, i) => (
              <li key={i} className="flex gap-2.5 text-[12.5px] leading-relaxed text-stone-400">
                <span className="mt-[7px] h-[3px] w-[3px] shrink-0 rounded-full bg-accent/60" />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
            {project.stack.map((tech) => (
              <span key={tech} className="chip !px-2.5 !py-0.5 !text-[10px]">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.article>
    </Reveal>
  )
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <section id="work" className="relative py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="Selected Work"
          title="Projects I have designed, built and deployed."
          description="Two flagship builds, then a set of smaller projects that cover the rest of the stack — MERN full-stack and interface-heavy frontend work."
        />

        <div className="space-y-24 sm:space-y-28">
          {featured.map((project, i) => (
            <FeaturedProject key={project.id} project={project} index={i} />
          ))}
        </div>

        <Reveal className="mt-28">
          <div className="mb-10 flex items-center gap-4">
            <h3 className="font-display text-xl font-semibold text-white">More projects</h3>
            <span className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((project, i) => (
            <ProjectCard key={project.id} project={project} delay={i * 0.08} />
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 text-center">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-xl border border-white/[0.09] bg-white/[0.02] px-6 py-3 text-sm font-medium text-stone-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-white"
            >
              <Github size={16} />
              Browse all repositories on GitHub
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
