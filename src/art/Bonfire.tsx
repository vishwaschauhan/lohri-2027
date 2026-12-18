import type { CSSProperties } from 'react'

/** Layered, softly flickering bonfire. Pure SVG + CSS so it renders without JS. */
export function Bonfire({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 320" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="bf-glow" cx="50%" cy="78%" r="60%">
          <stop offset="0" stopColor="#ffcf7a" stopOpacity=".85" />
          <stop offset=".35" stopColor="#E77132" stopOpacity=".45" />
          <stop offset="1" stopColor="#6D1028" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bf-outer" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#b3261e" />
          <stop offset=".5" stopColor="#E77132" />
          <stop offset="1" stopColor="#ffb347" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="bf-mid" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#E77132" />
          <stop offset=".6" stopColor="#ffb347" />
          <stop offset="1" stopColor="#ffe29a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="bf-core" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="bf-log" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a2a17" />
          <stop offset="1" stopColor="#1e0f0a" />
        </linearGradient>
      </defs>
      <ellipse className="glow" cx="200" cy="240" rx="190" ry="78" fill="url(#bf-glow)" />
      <g className="flame">
        <path fill="url(#bf-outer)" d="M200 40c18 46 62 70 66 122 4 52-26 92-66 92s-74-36-68-88c4-36 30-52 34-84 14 18 10 34 18 44 6-34 8-58 16-86z" />
      </g>
      <g className="flame" style={{ ['--d' as string]: '-0.6s' }}>
        <path fill="url(#bf-mid)" d="M202 92c12 34 44 54 44 92 0 38-20 66-46 66s-48-26-44-62c2-26 20-36 24-58 10 12 8 24 12 30 6-24 6-46 10-68z" />
      </g>
      <g className="flame" style={{ ['--d' as string]: '-1.1s' }}>
        <path fill="url(#bf-core)" d="M200 150c8 22 26 34 26 58 0 24-12 40-26 40s-28-16-26-38c2-18 14-26 16-40 4 6 4 12 6 16 2-14 2-24 4-36z" />
      </g>
      <g fill="url(#bf-log)">
        <rect x="110" y="246" width="190" height="20" rx="10" transform="rotate(-14 205 256)" />
        <rect x="100" y="246" width="190" height="20" rx="10" transform="rotate(14 195 256)" />
        <rect x="140" y="258" width="130" height="16" rx="8" />
      </g>
      <g fill="#ffb347">
        <circle cx="160" cy="262" r="2" opacity=".8" />
        <circle cx="240" cy="258" r="1.6" opacity=".7" />
        <circle cx="205" cy="268" r="2.2" opacity=".9" />
      </g>
    </svg>
  )
}

/** Simple diamond kite with tail. */
export function Kite({ color, accent, className = '', style }: { color: string; accent: string; className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 60 110" className={className} style={style} aria-hidden="true">
      <path d="M30 2L56 34 30 70 4 34z" fill={color} />
      <path d="M30 2L56 34 30 34z" fill={accent} opacity=".85" />
      <path d="M30 2v68M4 34h52" stroke="#171416" strokeOpacity=".25" strokeWidth="1" />
      <path d="M30 70c-6 10 6 16 0 24s6 12 0 16" stroke={accent} strokeWidth="1.2" fill="none" />
      <path d="M24 76l6 4 6-4-6 8z" fill={accent} />
    </svg>
  )
}
