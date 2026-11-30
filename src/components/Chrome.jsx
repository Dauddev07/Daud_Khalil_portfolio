import { useEffect, useState } from 'react'
import { preloaderWords, profile } from '../data/content'
import portrait from '../assets/daud.jpg'

/* Page furniture that sits above the sections: preloader, grain, cursor, nav and the overlay menu. */

export function Preloader() {
  return (
    <div id="pre" aria-hidden="true">
      <div className="pre-top mono">
        <span>{profile.name} — Portfolio</span>
        <span>© {new Date().getFullYear()}</span>
      </div>

      <div className="pre-center">
        <div className="pre-photo">
          <svg viewBox="0 0 120 120">
            <circle className="track" cx="60" cy="60" r="56" />
            <circle className="prog" id="prering" cx="60" cy="60" r="56" />
          </svg>
          <img src={portrait} alt="" />
        </div>
        <div className="pre-name">
          {profile.first.split('').map((c, i) => (
            <span key={`f${i}`}>{c}</span>
          ))}
          <span>&nbsp;</span>
          {profile.last.split('').map((c, i) => (
            <span key={`l${i}`} className="gold">
              {c}
            </span>
          ))}
        </div>
        <div className="words">
          <span>{preloaderWords[0]}</span>
        </div>
      </div>

      <div className="pre-bottom">
        <span className="mono">
          {profile.role} · {profile.location}
        </span>
        <div className="count">
          <span id="cnt">0</span>
          <sup>%</sup>
        </div>
      </div>
      <div className="bar" id="prebar" />
    </div>
  )
}

export function Grain() {
  return <div className="grain" aria-hidden="true" />
}

export function Cursor() {
  return (
    <>
      <div className="cursor" id="cursor">
        <span id="clabel">View</span>
      </div>
      <div className="cursor-dot" id="cdot" />
    </>
  )
}

const menuLinks = [
  ['#about', 'About'],
  ['#experience', 'Experience'],
  ['#work', 'Work'],
  ['#skills', 'Skills'],
  ['#contact', 'Contact'],
]

export function Nav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header className="nav">
        <div className="wrap">
          <a className="me" href="#top" data-cursor="">
            <img src={portrait} alt={profile.name} />
            {profile.name}
          </a>
          <div className="nav-r">
            <span className="mono">
              Associate SE @ {profile.company}
            </span>
            <button
              className="menu-btn"
              aria-expanded={open}
              aria-controls="overlay"
              onClick={() => setOpen((o) => !o)}
            >
              <span>{open ? 'Close' : 'Menu'}</span>
              <i />
            </button>
          </div>
        </div>
      </header>

      <div id="overlay" aria-hidden={!open} inert={open ? undefined : ''}>
        <div className="wrap">
          <nav aria-label="Main">
            {menuLinks.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>
                <span>{label}</span>
              </a>
            ))}
          </nav>
          <div className="side">
            <span className="mono">Elsewhere</span>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer">
              Resume (PDF)
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
