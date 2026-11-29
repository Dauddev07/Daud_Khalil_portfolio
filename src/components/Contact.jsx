import { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Check, Github, Linkedin, Mail, MapPin, Phone, Send, FileText } from 'lucide-react'
import { profile } from '../data/content'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

const channels = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: Mail, copyable: true },
  { label: 'Phone', value: profile.phone, href: `tel:${profile.phoneHref}`, Icon: Phone, copyable: true },
  { label: 'GitHub', value: 'github.com/Dauddev07', href: profile.github, Icon: Github },
  { label: 'LinkedIn', value: 'linkedin.com/in/daud-khalil-558913308', href: profile.linkedin, Icon: Linkedin },
]

export default function Contact() {
  const [copied, setCopied] = useState('')

  const copy = async (value) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(value)
      setTimeout(() => setCopied(''), 1800)
    } catch {
      /* clipboard unavailable — the link still works */
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

      <div className="container-x">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title="Let's build something worth deploying."
          description="I am open to AI/ML and full-stack roles, internships and freelance work. The fastest way to reach me is email — I reply to everything."
          align="center"
        />

        <div className="mx-auto max-w-3xl">
          <div className="grid gap-4 sm:grid-cols-2">
            {channels.map((channel, i) => (
              <Reveal key={channel.label} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  className="card group flex items-center gap-4 p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-stone-300 transition-colors duration-500 group-hover:border-accent/40 group-hover:text-accent">
                    <channel.Icon size={17} />
                  </span>

                  <a
                    href={channel.href}
                    target={channel.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="min-w-0 flex-1 py-1"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-widest text-stone-400">
                      {channel.label}
                    </p>
                    <p className="truncate text-[14px] text-stone-100 transition-colors group-hover:text-accent-soft">
                      {channel.value}
                    </p>
                  </a>

                  {channel.copyable && (
                    <button
                      onClick={() => copy(channel.value)}
                      aria-label={`Copy ${channel.label}`}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/[0.07] text-stone-400 transition-colors hover:border-accent/40 hover:text-accent"
                    >
                      {copied === channel.value ? <Check size={13} /> : <Copy size={13} />}
                    </button>
                  )}
                </motion.div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.35}>
            <div className="card mt-8 overflow-hidden p-6 text-center sm:p-10">
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/[0.07] via-transparent to-haze-glow/[0.07]" />
              <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-accent/15 blur-3xl" />

              <div className="relative">
                <p className="flex items-center justify-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-stone-400">
                  <MapPin size={12} />
                  {profile.location} · open to remote
                </p>
                <h3 className="mt-4 font-display text-2xl font-semibold text-white sm:text-3xl">
                  Have a role or a project in mind?
                </h3>
                <p className="mx-auto mt-3 max-w-md text-[14px] leading-relaxed text-stone-300">
                  Tell me what you are building and where it is stuck. I will tell you honestly
                  whether I am the right person for it.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-accent to-accent-deep px-6 py-3 text-sm font-semibold text-ink-950 transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    <Send size={15} />
                    Send me an email
                  </a>
                  <a
                    href={profile.resume}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-6 py-3 text-sm font-medium text-stone-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-white"
                  >
                    <FileText size={15} />
                    Download resume
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
