import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.1] py-10">
      <div className="container-x flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-medium text-stone-50">Daud Khalil</p>
          <p className="mt-1 font-mono text-[11px] text-stone-300">{profile.tagline}</p>
        </div>

        <div className="flex items-center gap-1">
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
              className="flex h-11 w-11 items-center justify-center text-stone-300 transition-all duration-300 hover:-translate-y-0.5 hover:text-accent"
            >
              <Icon size={17} />
            </a>
          ))}

          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.05] text-stone-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent"
          >
            <ArrowUp size={15} />
          </a>
        </div>
      </div>

      <p className="container-x mt-8 text-center font-mono text-[10.5px] text-stone-400">
        © {new Date().getFullYear()} Daud Khalil. All rights reserved.
      </p>
    </footer>
  )
}
