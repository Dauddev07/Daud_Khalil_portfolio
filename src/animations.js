import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { preloaderWords } from './data/content'

gsap.registerPlugin(ScrollTrigger)

/**
 * Wires up every animation on the page: preloader, smooth scroll, custom cursor,
 * hero pin, velocity marquee, word-by-word about text, counters, reveals and the
 * horizontal project gallery. Returns a cleanup function (used by React effects).
 */
export function initAnimations() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const fine = matchMedia('(pointer: fine)').matches
  const pre = document.getElementById('pre')
  const words = [...document.querySelectorAll('.say .wd')]
  const off = [] // listeners to remove on cleanup
  const on = (el, ev, fn, opts) => {
    el.addEventListener(ev, fn, opts)
    off.push(() => el.removeEventListener(ev, fn, opts))
  }

  if (reduce) {
    pre.style.display = 'none'
    words.forEach((w) => w.classList.add('hi'))
    return () => {}
  }

  /* smooth scroll */
  const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)
  const raf = (t) => lenis.raf(t * 1000)
  gsap.ticker.add(raf)
  gsap.ticker.lagSmoothing(0)
  document.querySelectorAll('a[href^="#"]').forEach((a) =>
    on(a, 'click', (e) => {
      const t = document.querySelector(a.getAttribute('href'))
      if (t) {
        e.preventDefault()
        lenis.scrollTo(t)
      }
    }),
  )

  const ctx = gsap.context(() => {
    /* custom cursor: lagging gold ring that stretches with speed, glowing dot, labels on links */
    if (fine) {
      const c = document.getElementById('cursor')
      const d = document.getElementById('cdot')
      const lab = document.getElementById('clabel')
      const xTo = gsap.quickTo(c, 'x', { duration: 0.5, ease: 'power3' })
      const yTo = gsap.quickTo(c, 'y', { duration: 0.5, ease: 'power3' })
      const dx = gsap.quickTo(d, 'x', { duration: 0.08, ease: 'power2' })
      const dy = gsap.quickTo(d, 'y', { duration: 0.08, ease: 'power2' })
      let px = 0
      let py = 0
      let grown = false
      on(window, 'pointermove', (e) => {
        document.body.classList.add('cursor-on')
        xTo(e.clientX)
        yTo(e.clientY)
        dx(e.clientX)
        dy(e.clientY)
        // stretch the ring along the direction of travel
        const vx = e.clientX - px
        const vy = e.clientY - py
        px = e.clientX
        py = e.clientY
        if (!grown) {
          const speed = Math.min(Math.hypot(vx, vy) / 60, 0.45)
          gsap.to(c, { rotation: (Math.atan2(vy, vx) * 180) / Math.PI, scaleX: 1 + speed, scaleY: 1 - speed * 0.5, duration: 0.25, ease: 'power2.out', overwrite: 'auto' })
          gsap.to(c, { scaleX: 1, scaleY: 1, duration: 0.6, ease: 'elastic.out(1,.5)', delay: 0.12, overwrite: false })
        }
      })
      on(window, 'pointerdown', () => c.classList.add('press'))
      on(window, 'pointerup', () => c.classList.remove('press'))
      on(document, 'pointerleave', () => document.body.classList.remove('cursor-on'))
      const setGrow = (label) => {
        grown = !!label
        document.body.classList.toggle('cursor-grow', grown)
        c.classList.toggle('grow', grown)
        if (label) {
          lab.textContent = label
          gsap.to(c, { rotation: 0, scaleX: 1, scaleY: 1, duration: 0.3, overwrite: 'auto' })
        }
      }
      document.querySelectorAll('[data-cursor]').forEach((el) => {
        on(el, 'pointerenter', () => {
          const t = el.getAttribute('data-cursor')
          if (t) setGrow(t)
          else c.classList.add('hover')
        })
        on(el, 'pointerleave', () => {
          setGrow('')
          c.classList.remove('hover')
        })
      })
      document.querySelectorAll('a:not([data-cursor]), button:not([data-cursor])').forEach((el) => {
        on(el, 'pointerenter', () => c.classList.add('hover'))
        on(el, 'pointerleave', () => c.classList.remove('hover'))
      })
    }

    /* preloader -> hero intro */
    lenis.stop()
    const wEl = pre.querySelector('.words span')
    const cnt = document.getElementById('cnt')
    const ring = document.getElementById('prering')
    const ringLen = 2 * Math.PI * 56
    const counter = { v: 0 }
    const heroChars = document.querySelectorAll('.hero .title .w span')
    gsap.set(heroChars, { yPercent: 110 })
    gsap.set('#oval', { scale: 0, rotate: -20 })
    gsap.set('.hero .toprow > *, .hero .bottom > *', { y: 30, opacity: 0 })
    gsap.set('.pre-name span', { yPercent: 110 })
    gsap.set('.pre-photo', { scale: 0.6, opacity: 0 })
    gsap.set('.pre-top > *, .pre-bottom > *, #pre .words', { opacity: 0, y: 14 })
    let lastWord = 0
    gsap
      .timeline()
      // intro: photo, name, corners
      .to('.pre-photo', { scale: 1, opacity: 1, duration: 0.9, ease: 'expo.out' }, 0)
      .to('.pre-name span', { yPercent: 0, duration: 0.9, ease: 'expo.out', stagger: 0.035 }, 0.15)
      .to('.pre-top > *, .pre-bottom > *, #pre .words', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.06 }, 0.3)
      // progress: counter, gold ring, bottom bar and cycling words
      .to(counter, {
        v: 100,
        duration: 2,
        ease: 'power2.inOut',
        onUpdate: () => {
          cnt.textContent = Math.round(counter.v)
          ring.style.strokeDashoffset = String(ringLen * (1 - counter.v / 100))
          const i = Math.min(preloaderWords.length - 1, Math.floor(counter.v / 26))
          if (i !== lastWord) {
            lastWord = i
            gsap.fromTo(wEl, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: 'power3.out' })
            wEl.textContent = preloaderWords[i]
          }
        },
      }, 0.2)
      .to('#prebar', { scaleX: 1, duration: 2, ease: 'power2.inOut' }, 0.2)
      // outro: content lifts and fades, then the screen slides up
      .to('.pre-center, .pre-top, .pre-bottom', { y: -40, opacity: 0, duration: 0.6, ease: 'power3.in', stagger: 0.05 }, '+=.2')
      .to(pre, { yPercent: -100, duration: 1, ease: 'expo.inOut' }, '-=.2')
      .to(heroChars, { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: 0.045 }, '-=.45')
      .to('#oval', { scale: 1, rotate: 0, duration: 1.2, ease: 'expo.out' }, '<.15')
      .to('.hero .toprow > *, .hero .bottom > *', { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.08 }, '<.2')
      .add(() => {
        pre.style.display = 'none'
        lenis.start()
      })

    const mm = gsap.matchMedia()

    /* hero: words part and the portrait grows while pinned */
    mm.add('(min-width: 861px)', () => {
      gsap
        .timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=90%', scrub: 1, pin: true } })
        .to('.hero .title .w:first-child', { xPercent: -45, opacity: 0.15 }, 0)
        .to('.hero .title .w:last-child', { xPercent: 45, opacity: 0.15 }, 0)
        .to('#oval', { width: '62vw', height: '70vh', borderRadius: '28px', ease: 'none' }, 0)
        .to('#oval img', { scale: 1, ease: 'none' }, 0)
        .to('.hero .toprow, .hero .bottom', { opacity: 0, y: -30 }, 0)
    })
    mm.add('(max-width: 860px)', () => {
      // fromTo so the scrubbed range starts at full size, not the preloader's scale(0)
      gsap.fromTo('#oval', { scale: 1 }, {
        scale: 1.15, ease: 'none', immediateRender: false,
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      })
    })

    /* page background: slightly lifted warm black for about/experience */
    const setTheme = (t) => {
      document.body.style.background = t === 'bone' ? '#131110' : ''
    }
    document.querySelectorAll('[data-theme-bg]').forEach((sec) =>
      ScrollTrigger.create({
        trigger: sec,
        start: 'top 55%',
        end: 'bottom 55%',
        onEnter: () => setTheme(sec.dataset.themeBg),
        onEnterBack: () => setTheme(sec.dataset.themeBg),
      }),
    )
    ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: 'bottom 55%', onEnterBack: () => setTheme('ink') })

    /* about: words light up as you scroll */
    ScrollTrigger.create({
      trigger: '#say',
      start: 'top 80%',
      end: 'bottom 45%',
      scrub: true,
      onUpdate: (s) => {
        const n = Math.round(s.progress * words.length)
        words.forEach((w, i) => w.classList.toggle('hi', i < n))
      },
    })

    /* counters */
    document.querySelectorAll('[data-count]').forEach((el) => {
      const end = parseFloat(el.dataset.count)
      const dec = (el.dataset.count.split('.')[1] || '').length
      const o = { v: 0 }
      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        onEnter: () => {
          o.v = 0
          gsap.to(o, { v: end, duration: 1.6, ease: 'power3.out', onUpdate: () => (el.textContent = o.v.toFixed(dec)) })
        },
      })
    })

    /* reveals that replay on re-entry */
    gsap.utils.toArray('.rv, .label, .stat, .c-card, .c-sub, .c-status').forEach((el) =>
      gsap.fromTo(
        el,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' },
        },
      ),
    )

    /* horizontal project gallery */
    mm.add('(min-width: 861px)', () => {
      const track = document.getElementById('htrack')
      const panels = gsap.utils.toArray('.panel')
      const dist = () => track.scrollWidth - innerWidth
      const tw = gsap.to(track, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: '#hwrap',
          start: 'top top',
          end: () => '+=' + dist(),
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
          onUpdate: (s) => {
            document.getElementById('hline').style.transform = `scaleX(${s.progress})`
            document.getElementById('hnum').textContent = String(
              Math.min(panels.length, Math.floor(s.progress * panels.length) + 1),
            ).padStart(2, '0')
          },
        },
      })
      panels.forEach((p) => {
        gsap.fromTo(p.querySelector('.vis'), { scale: 0.85, rotate: 3 }, {
          scale: 1, rotate: 0, ease: 'none',
          scrollTrigger: { trigger: p, containerAnimation: tw, start: 'left right', end: 'left 30%', scrub: true },
        })
        gsap.fromTo(p.querySelector('h3'), { x: 120, opacity: 0 }, {
          x: 0, opacity: 1, ease: 'none',
          scrollTrigger: { trigger: p, containerAnimation: tw, start: 'left 95%', end: 'left 50%', scrub: true },
        })
      })
    })
    mm.add('(max-width: 860px)', () => {
      gsap.utils.toArray('.panel').forEach((p) =>
        gsap.fromTo(p, { y: 80, opacity: 0, rotate: 2 }, {
          y: 0, opacity: 1, rotate: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: p, start: 'top 88%', toggleActions: 'play none none reverse' },
        }),
      )
    })

    /* contact headline letters */
    gsap.fromTo('.contact .big span span', { yPercent: 100, opacity: 0 }, {
      yPercent: 0, opacity: 1, stagger: 0.03, duration: 1, ease: 'expo.out',
      scrollTrigger: { trigger: '.contact .big', start: 'top 85%', toggleActions: 'play none none reverse' },
    })
  })

  /* velocity marquee (runs outside the context so it can be removed from the ticker) */
  const mq = document.getElementById('marq')
  let mx = 0
  let dir = -1
  let speed = 0.6
  const vel = ScrollTrigger.create({
    trigger: document.body,
    start: 0,
    end: 'max',
    onUpdate: (s) => {
      dir = s.direction === 1 ? -1 : 1
      speed = 0.6 + Math.min(Math.abs(s.getVelocity()) / 300, 8)
    },
  })
  const marquee = () => {
    mx += dir * speed
    speed += (0.6 - speed) * 0.05
    const w = mq.scrollWidth / 2
    if (mx <= -w) mx += w
    if (mx > 0) mx -= w
    gsap.set(mq, { x: mx })
  }
  gsap.ticker.add(marquee)

  const refresh = () => ScrollTrigger.refresh()
  on(window, 'load', refresh)
  document.fonts?.ready.then(refresh)

  return () => {
    off.forEach((f) => f())
    gsap.ticker.remove(marquee)
    gsap.ticker.remove(raf)
    vel.kill()
    ctx.revert()
    lenis.destroy()
    document.body.style.background = ''
    document.body.classList.remove('cursor-on', 'cursor-grow')
    pre.style.display = ''
  }
}
