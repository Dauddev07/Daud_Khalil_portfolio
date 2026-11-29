import { projects } from '../data/content'

const SEVEN = [
  '............',
  '..########..',
  '..########..',
  '........##..',
  '.......##...',
  '......##....',
  '......##....',
  '.....##.....',
  '.....##.....',
  '....##......',
  '....##......',
  '............',
]

/* Small illustrations for each project. Sample figures are labelled as samples. */
function Visual({ kind }) {
  switch (kind) {
    case 'chat':
      return (
        <div className="vis">
          <span className="s">Example conversation</span>
          <div className="msg me">I've had a headache and blurry vision since yesterday.</div>
          <span className="route">intent → symptom triage agent</span>
          <div className="msg bot">
            That should be seen by Neurology. There's a slot on Tuesday at 10:30. Shall I book it?
          </div>
          <div className="msg me">Yes, please.</div>
          <div className="msg bot">Booked. I'll remind you the day before.</div>
        </div>
      )
    case 'money':
      return (
        <div className="vis money">
          <span className="s">Sample data</span>
          <span className="mono" style={{ color: 'var(--mid)' }}>
            Balance · this month
          </span>
          <b>Rs 84,250</b>
          <div className="bars">
            {[60, 35, 80, 50, 45, 28, 92].map((h, i) => (
              <i key={i} className={i % 2 ? 'o' : undefined} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      )
    case 'order':
      return (
        <div className="vis">
          <span className="s">Sample order #1042</span>
          <b style={{ fontSize: 17 }}>2× Caramel Latte · 1× Croissant</b>
          <span className="mono" style={{ color: 'var(--mid)', marginTop: 6 }}>
            Rs 1,850
          </span>
          <div className="steps">
            <i className="d" />
            <i className="d" />
            <i className="c" />
            <i />
          </div>
          <div className="slabels">
            <span>Placed</span>
            <span>Accepted</span>
            <span style={{ color: 'var(--bone)' }}>On the way</span>
            <span>Delivered</span>
          </div>
          <div style={{ marginTop: 20, color: 'var(--hot)', letterSpacing: 2 }}>
            ★★★★★{' '}
            <span className="mono" style={{ color: 'var(--bone)', letterSpacing: 0 }}>
              4.8 rating
            </span>
          </div>
        </div>
      )
    case 'board':
      return (
        <div className="vis">
          <span className="s">Illustration</span>
          <div className="kb">
            <div>
              <small>To do</small>
              <i />
              <i />
            </div>
            <div>
              <small>Doing</small>
              <i className="h" />
              <i />
              <i />
            </div>
            <div>
              <small>Done</small>
              <i />
              <i />
            </div>
          </div>
        </div>
      )
    case 'digit':
      return (
        <div className="vis" style={{ alignItems: 'flex-start' }}>
          <div className="px" aria-label="Pixel grid showing a handwritten 7">
            {SEVEN.join('')
              .split('')
              .map((c, i) => (
                <i key={i} className={c === '#' ? 'on' : undefined} />
              ))}
          </div>
          <div className="acc">99.31%</div>
          <span className="mono" style={{ color: 'var(--mid)' }}>
            test accuracy
          </span>
        </div>
      )
    case 'invoice':
      return (
        <div className="vis inv">
          <span className="s">Sample invoice</span>
          <div>
            <span>Website design</span>
            <span>$1,200</span>
          </div>
          <div>
            <span>Hosting · 12 mo</span>
            <span>$240</span>
          </div>
          <div>
            <span>Total</span>
            <span>$1,440.00</span>
          </div>
        </div>
      )
    default:
      return null
  }
}

export function Work() {
  const n = String(projects.length).padStart(2, '0')
  return (
    <section className="work" id="work" data-theme-bg="ink">
      <div className="wrap head">
        <div className="label" style={{ marginBottom: 0 }}>
          <span className="mono">(03) Selected work</span>
          <span className="mono">{n} projects</span>
        </div>
      </div>
      <div className="hwrap" id="hwrap">
        <div className="htrack" id="htrack">
          {projects.map((p, i) => (
            <article className="panel" key={p.id}>
              <div className="left">
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.title}</h3>
                <span className="mono cat">{p.category}</span>
                <ul>
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <div className="tags">
                  {p.stack.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                {(p.live || p.code || p.privateRepo) && (
                  <div className="plinks">
                    {p.live && (
                      <a className="pill solid" href={p.live} target="_blank" rel="noreferrer" data-cursor="Open">
                        Live demo ↗
                      </a>
                    )}
                    {p.code && (
                      <a className="pill" href={p.code} target="_blank" rel="noreferrer" data-cursor="Code">
                        Code ↗
                      </a>
                    )}
                    {p.privateRepo && <span className="pill">Private repository</span>}
                  </div>
                )}
              </div>
              <Visual kind={p.visual} />
            </article>
          ))}
        </div>
        <div className="hprog mono">
          <span id="hnum">01</span>
          <span className="line">
            <i id="hline" />
          </span>
          <span>{n}</span>
        </div>
      </div>
    </section>
  )
}
