import { motion } from 'framer-motion'
import { Lock } from 'lucide-react'

/**
 * A code-window style visual built per project — no stock screenshots,
 * just a stylised terminal/browser frame that reflects the project's stack.
 */
export default function ProjectVisual({ project }) {
  const lines = project.stack.slice(0, 6)

  return (
    <div className="relative h-full overflow-hidden rounded-xl border border-white/[0.07] bg-ink-950/80">
      {/* accent wash */}
      <div className={`absolute inset-0 bg-gradient-to-br ${project.accent}`} />
      <div className="absolute inset-0 grid-lines opacity-40" />

      {/* window chrome */}
      <div className="relative flex items-center gap-1.5 border-b border-white/[0.06] bg-ink-900/70 px-4 py-3 backdrop-blur-sm">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/60" />
        <span className="ml-3 truncate font-mono text-[10.5px] text-stone-400">
          {project.privateRepo ? (
            <span className="inline-flex items-center gap-1">
              <Lock size={9} /> private · {project.id}
            </span>
          ) : (
            `~/${project.id}`
          )}
        </span>
      </div>

      {/* body */}
      <div className="relative space-y-2.5 p-5 font-mono text-[11px] leading-relaxed">
        <p className="text-stone-400">
          <span className="text-accent/70">const</span>{' '}
          <span className="text-haze-glow">project</span> = {'{'}
        </p>
        <p className="pl-4 text-stone-400">
          name: <span className="text-stone-200/80">'{project.title}'</span>,
        </p>
        <p className="pl-4 text-stone-400">
          type: <span className="text-stone-200/80">'{project.category}'</span>,
        </p>
        <p className="pl-4 text-stone-400">stack: [</p>
        {lines.map((tech, i) => (
          <motion.p
            key={tech}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ delay: 0.08 * i, duration: 0.4 }}
            className="pl-8 text-stone-300"
          >
            <span className="text-stone-200/80">'{tech}'</span>,
          </motion.p>
        ))}
        <p className="pl-4 text-stone-400">],</p>
        <p className="pl-4 text-stone-400">
          status:{' '}
          <span className="text-stone-200/80">
            '{project.links?.live ? 'live in production' : 'shipped'}'
          </span>
          ,
        </p>
        <p className="text-stone-400">
          {'}'}
          <span className="ml-0.5 inline-block h-3 w-[6px] animate-blink bg-accent/70 align-middle" />
        </p>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-ink-950/70 to-transparent" />
    </div>
  )
}
