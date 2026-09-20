import Reveal from './Reveal'

export default function SectionHeading({ index, eyebrow, title, description, align = 'left' }) {
  const centered = align === 'center'

  return (
    <div className={`mb-14 max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}>
      <Reveal>
        <div
          className={`mb-4 flex items-center gap-3 ${centered ? 'justify-center' : ''}`}
        >
          {index && (
            <span className="font-mono text-xs text-accent/70">{index}</span>
          )}
          <span className="h-px w-8 bg-gradient-to-r from-accent/60 to-transparent" />
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-stone-400">
            {eyebrow}
          </span>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <h2 className="font-display text-[1.75rem] font-semibold leading-[1.18] text-white sm:text-balance sm:text-4xl sm:leading-tight md:text-[2.75rem]">
          {title}
        </h2>
      </Reveal>

      {description && (
        <Reveal delay={0.16}>
          <p className="mt-5 text-[15px] leading-relaxed text-stone-300 text-balance">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
