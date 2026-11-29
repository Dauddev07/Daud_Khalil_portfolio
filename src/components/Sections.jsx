import { aboutText, stats, experience, skills, education } from '../data/content'
import { Words } from './Split'

function Label({ index, title, note }) {
  return (
    <div className="label">
      <span className="mono">
        ({index}) {title}
      </span>
      <span className="mono">{note}</span>
    </div>
  )
}

export function About() {
  return (
    <section className="about" id="about" data-theme-bg="bone">
      <div className="wrap">
        <Label index="01" title="About" note="Who I am" />
        <p className="say" id="say">
          {aboutText.map((part, i) =>
            part.em ? (
              <em key={i}>
                <Words text={part.text} />
              </em>
            ) : (
              <Words key={i} text={part.text} />
            ),
          )}
        </p>
        <div className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <b data-count={s.value}>{s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <section className="exp" id="experience" data-theme-bg="bone">
      <div className="wrap">
        <Label index="02" title="Experience" note="2026 — Now" />
        {experience.map((job) => (
          <div className="xrow rv" key={job.role}>
            <div className="mono">
              {job.period}
              {job.current && (
                <>
                  <br />
                  <span className="now-tag mono">Current</span>
                </>
              )}
            </div>
            <div>
              <h3>{job.role}</h3>
              <div className="co">{job.company}</div>
            </div>
            <ul>
              {job.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section className="skills" id="skills" data-theme-bg="ink">
      <div className="wrap">
        <Label index="04" title="Skills" note="Toolkit" />
        {skills.map((s) => (
          <div className="srow rv" key={s.group}>
            <h3>{s.group}</h3>
            <div className="tags">
              {s.items.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
        <div className="edu">
          {education.map((e) => (
            <div className="rv" key={e.degree}>
              <div>
                <span className="mono" style={{ color: 'var(--mid)' }}>
                  {e.period}
                </span>
                <h3>{e.degree}</h3>
                <p>{e.school}</p>
              </div>
              <span className="g">{e.grade}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
