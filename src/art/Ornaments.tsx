import type { CSSProperties } from 'react'

/** Gold divider: fine line, lotus-diamond center. */
export function Divider({ className = '', color = 'currentColor' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 240 24" className={className} aria-hidden="true" fill="none" stroke={color} strokeWidth="1">
      <path d="M0 12h92M148 12h92" />
      <path d="M120 2l10 10-10 10-10-10z" />
      <path d="M120 7l5 5-5 5-5-5z" fill={color} stroke="none" />
      <circle cx="100" cy="12" r="1.6" fill={color} stroke="none" />
      <circle cx="140" cy="12" r="1.6" fill={color} stroke="none" />
    </svg>
  )
}

/** Rangoli-inspired radial motif drawn in fine linework. */
export function Mandala({
  className = '',
  petals = 16,
  color = 'currentColor',
  style,
}: {
  className?: string
  petals?: number
  color?: string
  style?: CSSProperties
}) {
  const ring = (n: number, r: number, len: number, w: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = (360 / n) * i
      return (
        <path
          key={`${r}-${i}`}
          transform={`rotate(${a} 200 200)`}
          d={`M200 ${200 - r} C ${200 + w} ${200 - r - len * 0.35}, ${200 + w * 0.6} ${200 - r - len * 0.85}, 200 ${200 - r - len} C ${200 - w * 0.6} ${200 - r - len * 0.85}, ${200 - w} ${200 - r - len * 0.35}, 200 ${200 - r}Z`}
        />
      )
    })
  return (
    <svg viewBox="0 0 400 400" className={className} style={style} aria-hidden="true" fill="none" stroke={color} strokeWidth="0.8">
      <circle cx="200" cy="200" r="18" />
      <circle cx="200" cy="200" r="34" />
      {ring(petals / 2, 34, 36, 14)}
      <circle cx="200" cy="200" r="78" strokeDasharray="2 5" />
      {ring(petals, 82, 52, 12)}
      <circle cx="200" cy="200" r="140" />
      {ring(petals * 2, 142, 30, 6)}
      <circle cx="200" cy="200" r="178" strokeDasharray="1 6" />
      {Array.from({ length: petals * 2 }, (_, i) => {
        const a = ((Math.PI * 2) / (petals * 2)) * i
        return <circle key={i} cx={200 + Math.sin(a) * 188} cy={200 - Math.cos(a) * 188} r="2" fill={color} stroke="none" />
      })}
    </svg>
  )
}

/** Jaali lattice as a tiling background. */
export function JaaliBg({ className = '', color = '#C99A42', opacity = 0.12 }: { className?: string; color?: string; opacity?: number }) {
  const id = `jaali-${color.replace('#', '')}`
  return (
    <svg className={className} aria-hidden="true" width="100%" height="100%">
      <defs>
        <pattern id={id} width="56" height="56" patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth="0.8" opacity={opacity}>
            <path d="M28 0c0 15.5 12.5 28 28 28-15.5 0-28 12.5-28 28 0-15.5-12.5-28-28-28C15.5 28 28 15.5 28 0z" />
            <circle cx="28" cy="28" r="4" />
            <circle cx="0" cy="0" r="4" />
            <circle cx="56" cy="0" r="4" />
            <circle cx="0" cy="56" r="4" />
            <circle cx="56" cy="56" r="4" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

/** Phulkari-inspired border band: rows of small geometric blooms. */
export function PhulkariBand({ className = '' }: { className?: string }) {
  const colors = ['#E77132', '#C99A42', '#B32B72', '#C99A42']
  return (
    <svg className={className} aria-hidden="true" width="100%" height="28">
      <defs>
        <pattern id="phulkari" width="112" height="28" patternUnits="userSpaceOnUse">
          {colors.map((c, i) => (
            <g key={i} transform={`translate(${i * 28 + 14} 14)`}>
              <path d="M0-10L10 0 0 10-10 0z" fill={c} opacity="0.9" />
              <path d="M0-5L5 0 0 5-5 0z" fill="#171416" opacity="0.35" />
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="28" fill="url(#phulkari)" />
    </svg>
  )
}
