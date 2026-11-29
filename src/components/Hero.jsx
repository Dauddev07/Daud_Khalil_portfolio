import { profile, marqueeWords } from '../data/content'
import portrait from '../assets/daud.jpg'
import { Chars } from './Split'

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="inner wrap">
        <div className="toprow mono">
          <div>
            Role<b>{profile.role}</b>
          </div>
          <div>
            Based in<b>{profile.location}</b>
          </div>
          <div className="avail">
            Status<b>Available for work</b>
          </div>
        </div>

        <h1 className="title" aria-label={profile.name}>
          <Chars className="w" text={profile.first} />
          <span className="oval" id="oval">
            <img src={portrait} alt="" />
          </span>
          <Chars className="w" text={profile.last} />
        </h1>

        <div className="bottom">
          <p>
            <b>{profile.title}.</b> {profile.pitch}
          </p>
          <div className="scroll-ind mono">
            <i />
            Scroll to explore
          </div>
        </div>
      </div>
    </section>
  )
}

export function Marquee() {
  const row = marqueeWords.flatMap((w) => [w, '✦'])
  const doubled = [...row, ...row]
  return (
    <div className="marq" aria-hidden="true">
      <div className="row" id="marq">
        {doubled.map((w, i) => (
          <span key={i} className={w === '✦' ? 'star' : undefined}>
            {w}
          </span>
        ))}
      </div>
    </div>
  )
}
