import { useEffect, useRef } from 'react'

/** Slow rising embers. Skipped for reduced-motion users and paused when off-screen. */
export function Embers({ className = '', density = 1 }: { className?: string; density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    type P = { x: number; y: number; vx: number; vy: number; r: number; life: number; max: number; hue: number }
    let w = 0, h = 0, raf = 0, visible = true
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const parts: P[] = []

    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const spawn = (): P => ({
      x: w * (0.5 + (Math.random() - 0.5) * 0.28),
      y: h * (0.78 + Math.random() * 0.08),
      vx: (Math.random() - 0.5) * 0.35,
      vy: -(0.35 + Math.random() * 0.9),
      r: 0.6 + Math.random() * 1.8,
      life: 0,
      max: 260 + Math.random() * 320,
      hue: 18 + Math.random() * 26,
    })
    const count = Math.round((window.innerWidth < 640 ? 34 : 70) * density)

    const tick = () => {
      if (!visible) return
      ctx.clearRect(0, 0, w, h)
      while (parts.length < count) parts.push(spawn())
      ctx.globalCompositeOperation = 'lighter'
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]
        p.life++
        p.x += p.vx + Math.sin((p.life + i * 13) / 38) * 0.25
        p.y += p.vy
        const t = p.life / p.max
        if (t >= 1 || p.y < -10) { parts.splice(i, 1); continue }
        const a = Math.sin(Math.PI * t) * 0.9
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4)
        g.addColorStop(0, `hsla(${p.hue + 20},100%,75%,${a})`)
        g.addColorStop(0.4, `hsla(${p.hue},95%,55%,${a * 0.5})`)
        g.addColorStop(1, `hsla(${p.hue},90%,45%,0)`)
        ctx.fillStyle = g
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2); ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }

    resize()
    const ro = new ResizeObserver(resize); ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(tick)
    })
    io.observe(canvas)
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [density])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}
