import { motion, useScroll, useTransform } from 'framer-motion'

export default function Background() {
  const { scrollYProgress } = useScroll()
  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '38%'])
  const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '-26%'])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base */}
      <div className="absolute inset-0 bg-ink-950" />

      {/* grid */}
      <div className="absolute inset-0 grid-lines opacity-60 [mask-image:radial-gradient(ellipse_at_50%_0%,black_10%,transparent_75%)]" />

      {/* drifting glows */}
      <motion.div
        style={{ y: y1 }}
        className="absolute -left-40 top-[-10%] h-[40rem] w-[40rem] animate-drift rounded-full bg-accent/[0.06] blur-[120px]"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute -right-32 top-[25%] h-[34rem] w-[34rem] animate-drift rounded-full bg-haze-glow/[0.08] blur-[130px] [animation-delay:-8s]"
      />
      <motion.div
        style={{ y: y1 }}
        className="absolute bottom-[-10%] left-1/3 h-[30rem] w-[30rem] animate-drift rounded-full bg-accent-deep/[0.05] blur-[120px] [animation-delay:-14s]"
      />

      {/* vignette + grain */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(6,7,10,0.85)_100%)]" />
      <div className="noise absolute inset-0 opacity-[0.025] mix-blend-overlay" />
    </div>
  )
}
