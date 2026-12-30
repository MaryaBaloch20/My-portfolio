import { useEffect, useRef } from 'react'
import { aboutBackground, experience, imageUrl, portrait } from '../data'

type Star = { x: number; y: number; r: number; a: number; speed: number; phase: number }
type Shooting = { x: number; y: number; len: number; life: number; max: number; vx: number; vy: number }

function StarField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let stars: Star[] = []
    let shooting: Shooting[] = []
    let w = 0
    let h = 0
    let raf = 0
    let last = performance.now()
    let nextShot = 1200

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round((w * h) / 9000)
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h * 0.75,
        r: Math.random() * 0.9 + 0.3,
        a: Math.random() * 0.6 + 0.15,
        speed: Math.random() * 0.0015 + 0.0005,
        phase: Math.random() * Math.PI * 2,
      }))
    }

    const draw = (now: number) => {
      const dt = now - last
      last = now
      ctx.clearRect(0, 0, w, h)
      for (const s of stars) {
        const tw = reduce ? 1 : 0.55 + 0.45 * Math.sin(now * s.speed + s.phase)
        ctx.globalAlpha = s.a * tw
        ctx.fillStyle = '#fff'
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }
      if (!reduce) {
        nextShot -= dt
        if (nextShot <= 0) {
          const angle = (Math.PI / 180) * (18 + Math.random() * 14)
          const speed = 0.9 + Math.random() * 0.6
          shooting.push({
            x: Math.random() * w * 0.7,
            y: Math.random() * h * 0.45,
            len: 120 + Math.random() * 160,
            life: 0,
            max: 900 + Math.random() * 600,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
          })
          nextShot = 2200 + Math.random() * 3200
        }
        shooting = shooting.filter((s) => s.life < s.max)
        for (const s of shooting) {
          s.life += dt
          s.x += s.vx * dt * 0.35
          s.y += s.vy * dt * 0.35
          const p = s.life / s.max
          const alpha = Math.sin(Math.PI * p) * 0.55
          const tx = s.x - (s.vx / Math.hypot(s.vx, s.vy)) * s.len
          const ty = s.y - (s.vy / Math.hypot(s.vx, s.vy)) * s.len
          const g = ctx.createLinearGradient(s.x, s.y, tx, ty)
          g.addColorStop(0, `rgba(255,255,255,${alpha})`)
          g.addColorStop(1, 'rgba(255,255,255,0)')
          ctx.globalAlpha = 1
          ctx.strokeStyle = g
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.moveTo(s.x, s.y)
          ctx.lineTo(tx, ty)
          ctx.stroke()
        }
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(draw)
    }

    resize()
    raf = requestAnimationFrame(draw)
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [])

  return <canvas ref={ref} className="stars" aria-hidden="true" />
}

export default function About() {
  return (
    <section className="about">
      <div className="about-bg" aria-hidden="true">
        <img src={imageUrl(aboutBackground, 2048)} alt="" />
      </div>
      <StarField />
      <div className="about-top-fade" aria-hidden="true" />
      <div className="about-bottom-fade" aria-hidden="true" />
      <div className="about-content">
        <h1 className="sr-only">About Marya Baloch, product designer and design engineer</h1>
        <div className="about-intro">
          <p className="about-text">
            I started out writing code, then realized I was spending more time judging the UI than actually building
            it -- so I made the switch. <span className="muted">Best decision I ever made.</span> Now I'm five years
            deep into UI/UX design, working with international clients from my corner in Pakistan, with a development
            background that <span className="muted">makes me think in logic as much as aesthetics.</span>
          </p>
          <div className="about-photo">
            <img src={imageUrl(portrait, 1024)} alt="Portrait of Marya Baloch, product designer and design engineer" width={1254} height={1254} />
          </div>
        </div>
        <p className="about-text about-text-2">
          Off the clock, I'm either with family, which includes my chingu (who owns the rights to the word
          "aesthetics"), or rewatching something comforting. I like keeping life fun --{' '}
          <span className="muted">after all, could the work be any more thought through?</span>
        </p>
        <ul className="experience">
          {experience.map((e) => (
            <li key={e.company}>
              <div>
                <p className="exp-company">{e.company}</p>
                <p className="exp-role">{e.role}</p>
              </div>
              <p className="exp-years">{e.years}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
