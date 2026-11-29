import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/content'
import { Chars } from './Split'

function useClock(timeZone) {
  const fmt = () => {
    try {
      return (
        new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' }).format(new Date()) +
        ' PKT'
      )
    } catch {
      return '--:--'
    }
  }
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 20000)
    return () => clearInterval(id)
  }, [])
  return time
}

export function Contact() {
  const time = useClock(profile.timeZone)
  const [copyLabel, setCopyLabel] = useState('Copy')
  const emailRef = useRef(null)

  const copy = () => {
    const done = () => {
      setCopyLabel('Copied ✓')
      setTimeout(() => setCopyLabel('Copy'), 1800)
    }
    const fallback = () => {
      const r = document.createRange()
      r.selectNodeContents(emailRef.current)
      const s = getSelection()
      s.removeAllRanges()
      s.addRange(r)
      setCopyLabel('Press ⌘C')
    }
    try {
      navigator.clipboard.writeText(profile.email).then(done, fallback)
    } catch {
      fallback()
    }
  }

  const cards = [
    { label: 'LinkedIn', value: 'linkedin.com/in/daud-khalil-558913308', href: profile.linkedin },
    { label: 'GitHub', value: 'github.com/Dauddev07', href: profile.github },
    { label: 'Resume', value: 'daudkhalil.vercel.app/Daud_Khalil_Resume.pdf', href: profile.resume },
  ]

  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="label">
          <span className="mono">(05) Contact</span>
          <span className="mono">Say hello</span>
        </div>
        <div className="c-grid">
          <div className="c-left">
            <span className="c-status mono">
              <i />
              Available for new opportunities
            </span>
            <h2 className="big">
              <Chars text="Let's work" />
              <Chars text="together" />
            </h2>
            <p className="c-sub">
              Open to full-stack and AI engineering roles, freelance projects and collaborations. Send me a
              message and let's talk about what you're building.
            </p>
          </div>
          <div className="c-cards">
            <div className="c-card c-mail">
              <span className="mono">Email</span>
              <div className="c-row">
                <a className="c-val" ref={emailRef} href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
                <button className="c-copy" onClick={copy} data-cursor="Copy">
                  {copyLabel}
                </button>
              </div>
            </div>
            {cards.map((c) => (
              <a className="c-card" key={c.label} href={c.href} target="_blank" rel="noreferrer" data-cursor="Open">
                <span className="mono">{c.label}</span>
                <span className="c-val">{c.value}</span>
                <span className="c-arr">↗</span>
              </a>
            ))}
          </div>
        </div>
        <div className="foot mono">
          <div>
            Local time<b>{time}</b>
          </div>
          <div>
            Location<b>{profile.location}</b>
          </div>
          <div>
            Currently<b>Associate SE · {profile.company}</b>
          </div>
          <div>
            © {new Date().getFullYear()} {profile.name}
            <b>
              <a href="#top">Back to top ↑</a>
            </b>
          </div>
        </div>
      </div>
    </section>
  )
}
