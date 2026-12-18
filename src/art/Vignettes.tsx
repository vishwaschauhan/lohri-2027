// Line-art vignettes for the four experiences. Original artwork, drawn in gold linework.
const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

export function Dhol({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 160" className={className} aria-hidden="true" {...S}>
      <ellipse cx="44" cy="80" rx="22" ry="52" />
      <ellipse cx="44" cy="80" rx="14" ry="40" strokeOpacity=".5" />
      <path d="M44 28h150M44 132h150" />
      <ellipse cx="194" cy="80" rx="22" ry="52" />
      {Array.from({ length: 9 }, (_, i) => {
        const x = 58 + i * 15
        return <path key={i} d={`M${x} 30 L${x + 15} 130 M${x + 15} 30 L${x} 130`} strokeOpacity=".75" />
      })}
      <path d="M120 28c-30-22-70-18-96-2" strokeOpacity=".6" />
      <path d="M210 40l26-30M232 6l6 6" />
      <path d="M200 132l34 22" />
    </svg>
  )
}

export function Twirl({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 240" className={className} aria-hidden="true" {...S}>
      <circle cx="120" cy="120" r="16" />
      {Array.from({ length: 18 }, (_, i) => {
        const a = (i / 18) * Math.PI * 2
        const x1 = 120 + Math.cos(a) * 18, y1 = 120 + Math.sin(a) * 18
        const a2 = a + 0.5
        const x2 = 120 + Math.cos(a2) * 104, y2 = 120 + Math.sin(a2) * 104
        const cx = 120 + Math.cos(a + 0.15) * 70, cy = 120 + Math.sin(a + 0.15) * 70
        return <path key={i} d={`M${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`} strokeOpacity={i % 2 ? 0.55 : 1} />
      })}
      <circle cx="120" cy="120" r="104" strokeDasharray="2 7" />
      <circle cx="120" cy="120" r="112" strokeOpacity=".4" />
    </svg>
  )
}

export function Thali({ className = '' }: { className?: string }) {
  const katoris = [0, 1, 2, 3, 4, 5].map((i) => {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2
    return { x: 120 + Math.cos(a) * 62, y: 120 + Math.sin(a) * 62 }
  })
  return (
    <svg viewBox="0 0 240 240" className={className} aria-hidden="true" {...S}>
      <circle cx="120" cy="120" r="108" />
      <circle cx="120" cy="120" r="98" strokeOpacity=".45" />
      {katoris.map((k, i) => (
        <g key={i}>
          <circle cx={k.x} cy={k.y} r="20" />
          <circle cx={k.x} cy={k.y} r="13" strokeOpacity=".5" />
        </g>
      ))}
      <circle cx="112" cy="114" r="9" />
      <circle cx="128" cy="114" r="9" />
      <circle cx="120" cy="128" r="9" />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={104 + i * 5} cy={112 + (i % 2) * 4} r=".8" fill="currentColor" />
      ))}
    </svg>
  )
}

export function Diyas({ className = '' }: { className?: string }) {
  const diya = (x: number, y: number, s: number, k: number) => (
    <g key={k} transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-28 0c4 16 16 22 28 22s24-6 28-22z" />
      <path d="M-28 0h56" />
      <path d="M22 -2c6-2 10-6 12-10" strokeOpacity=".6" />
      <path className="flame" style={{ ['--d' as string]: `${-k * 0.3}s` }} d="M0-6c-7-8-6-18 0-28 6 10 7 20 0 28z" fill="currentColor" fillOpacity=".15" />
    </g>
  )
  return (
    <svg viewBox="0 0 260 140" className={className} aria-hidden="true" {...S}>
      {diya(50, 96, 0.9, 0)}
      {diya(130, 104, 1.15, 1)}
      {diya(210, 96, 0.9, 2)}
      {diya(90, 64, 0.6, 3)}
      {diya(170, 64, 0.6, 4)}
      <path d="M10 128h240" strokeOpacity=".35" />
    </svg>
  )
}
