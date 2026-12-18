// Original illustrations, one per festival. Each has its own visual language.
import type { JSX } from 'react'
import { Bonfire, Kite } from './Bonfire'
import { Mandala } from './Ornaments'

export function LohriArt({ className = '' }: { className?: string }) {
  const stalk = (x: number, flip: number, k: number) => (
    <g key={k} transform={`translate(${x} 330) scale(${flip} 1)`}>
      <path d="M0 0 C 4 -80, 10 -150, 6 -220" stroke="#C99A42" strokeWidth="2.4" fill="none" />
      {Array.from({ length: 8 }, (_, j) => (
        <g key={j} transform={`translate(${6 - j * 0.2} ${-150 - j * 9})`}>
          <ellipse cx="-6" cy="0" rx="7" ry="3.2" transform="rotate(-35)" fill="#e3c27f" />
          <ellipse cx="6" cy="0" rx="7" ry="3.2" transform="rotate(35)" fill="#d9ac56" />
        </g>
      ))}
    </g>
  )
  return (
    <div className={`relative aspect-square ${className}`} aria-hidden="true">
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
        {stalk(52, 1, 0)}
        {stalk(78, 1, 1)}
        {stalk(348, -1, 2)}
        {stalk(322, -1, 3)}
        {/* phulkari band */}
        <g transform="translate(0 358)">
          <rect width="400" height="26" fill="#6D1028" />
          {Array.from({ length: 16 }, (_, i) => (
            <g key={i} transform={`translate(${12 + i * 25} 13)`}>
              <path d="M0-9L9 0 0 9-9 0z" fill={['#E77132', '#C99A42', '#B32B72'][i % 3]} />
              <path d="M0-4L4 0 0 4-4 0z" fill="#171416" opacity=".35" />
            </g>
          ))}
        </g>
        {/* rewri, peanuts, popcorn */}
        {[[118, 344], [140, 350], [262, 348], [284, 342], [300, 350]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="5" fill={i % 2 ? '#f3e2c0' : '#b9772f'} />
        ))}
      </svg>
      <Bonfire className="relative mx-auto mt-[22%] w-[74%]" />
    </div>
  )
}

export function SunArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="sun-core" cx="50%" cy="45%" r="55%">
          <stop offset="0" stopColor="#fff6d6" />
          <stop offset=".55" stopColor="#f7c45a" />
          <stop offset="1" stopColor="#E77132" />
        </radialGradient>
      </defs>
      <g className="glow">
        {Array.from({ length: 36 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 10} 200 200)`} d={i % 2 ? 'M200 40 L206 92 L194 92Z' : 'M200 18 L208 86 L192 86Z'} fill="#C27A1E" opacity={i % 2 ? 0.45 : 0.8} />
        ))}
      </g>
      <circle cx="200" cy="200" r="104" fill="url(#sun-core)" />
      <circle cx="200" cy="200" r="118" fill="none" stroke="#6D1028" strokeOpacity=".35" strokeDasharray="2 6" />
      {/* til-gud laddoos */}
      {[[118, 336], [150, 348], [182, 340], [134, 316], [166, 320]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="17" fill="#b9772f" />
          {Array.from({ length: 10 }, (_, j) => (
            <ellipse key={j} cx={x + Math.cos(j * 2.1) * 9} cy={y + Math.sin(j * 1.7) * 9} rx="1.6" ry="1" fill="#f6e2b8" transform={`rotate(${j * 30} ${x} ${y})`} />
          ))}
        </g>
      ))}
      <path d="M90 362h130" stroke="#6D1028" strokeOpacity=".4" />
    </svg>
  )
}

export function PongalArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      {/* kolam loops */}
      <g fill="none" stroke="#116D70" strokeWidth="1.4" opacity=".55">
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M${40 + i * 40} 372 q20 -24 40 0 q-20 24 -40 0`} />
        ))}
      </g>
      <g fill="#116D70" opacity=".7">
        {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={40 + i * 40} cy="372" r="2.4" />)}
      </g>
      {/* sugarcane */}
      {[70, 92, 308, 330].map((x, i) => (
        <g key={i} transform={`rotate(${i < 2 ? -6 : 6} ${x} 340)`}>
          <rect x={x - 5} y="70" width="10" height="270" rx="5" fill={i % 2 ? '#7a3b5a' : '#5e2a45'} />
          {Array.from({ length: 8 }, (_, j) => <rect key={j} x={x - 6} y={96 + j * 32} width="12" height="3" rx="1.5" fill="#2e1422" opacity=".6" />)}
          <path d={`M${x} 72 C ${x - 40} 30, ${x - 60} 40, ${x - 70} 20 M${x} 72 C ${x + 30} 30, ${x + 50} 30, ${x + 60} 10`} stroke="#3e7a3a" strokeWidth="5" fill="none" strokeLinecap="round" />
        </g>
      ))}
      {/* pot */}
      <ellipse cx="200" cy="330" rx="80" ry="14" fill="#171416" opacity=".18" />
      <path d="M130 190 C 112 250, 130 320, 200 326 C 270 320, 288 250, 270 190 Z" fill="#b5532a" />
      <path d="M140 230 C 170 240, 230 240, 260 230" stroke="#C99A42" strokeWidth="6" fill="none" />
      <path d="M137 246 C 170 256, 230 256, 263 246" stroke="#6D1028" strokeWidth="3" fill="none" />
      <g fill="#C99A42">{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${152 + i * 16} 262 l6 10 -6 10 -6 -10z`} />)}</g>
      <rect x="140" y="178" width="120" height="18" rx="9" fill="#8f3c1d" />
      {/* overflowing pongal */}
      <path d="M146 180 C 140 150, 170 140, 180 150 C 186 128, 220 126, 226 150 C 240 138, 266 152, 256 180 C 270 186, 268 206, 258 214 C 254 198, 250 192, 246 188 L 154 188 C 148 196, 146 208, 140 214 C 132 204, 134 186, 146 180Z" fill="#fffaf0" />
      <circle cx="190" cy="160" r="4" fill="#efe3cc" />
      <circle cx="214" cy="152" r="3" fill="#efe3cc" />
      {/* turmeric leaves tied */}
      <path d="M260 196 c18 -6 30 -24 34 -40 c-14 8 -30 18 -34 40z" fill="#3e7a3a" />
    </svg>
  )
}

export function LalLoiArt({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <Mandala className="absolute inset-0 m-auto w-full text-saffron opacity-25" petals={20} />
      <Bonfire className="relative mx-auto mt-[18%] w-[78%]" />
    </div>
  )
}

export function BihuArt({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      {/* gamosa-style border */}
      <g>
        <rect x="20" y="352" width="360" height="22" fill="#fffaf0" />
        <rect x="20" y="352" width="360" height="5" fill="#C0262D" />
        <rect x="20" y="369" width="360" height="5" fill="#C0262D" />
        {Array.from({ length: 18 }, (_, i) => <path key={i} d={`M${30 + i * 20} 363 l6 -5 6 5 -6 5z`} fill="#C0262D" />)}
      </g>
      {/* meji: tall conical structure of bamboo & hay */}
      <path d="M200 60 L 286 330 L 114 330 Z" fill="#c99a42" />
      {Array.from({ length: 14 }, (_, i) => (
        <path key={i} d={`M200 60 L ${120 + i * 12} 330`} stroke="#8a6326" strokeWidth="1.4" opacity=".7" />
      ))}
      {Array.from({ length: 6 }, (_, i) => {
        const y = 110 + i * 40
        const half = ((y - 60) / 270) * 86
        return <path key={i} d={`M${200 - half} ${y} Q 200 ${y + 8} ${200 + half} ${y}`} stroke="#6b4a1a" strokeWidth="3" fill="none" />
      })}
      <path d="M200 60 L200 36" stroke="#6b4a1a" strokeWidth="3" />
      {/* flames at base */}
      <g className="flame">
        <path d="M120 332c6-30 26-34 24-62 16 18 18 34 24 46 4-22 14-30 18-48 14 22 10 40 14 52 8-16 18-20 22-40 12 20 12 36 18 52 6-10 16-16 18-32 14 16 16 28 22 32z" fill="#E77132" opacity=".9" />
      </g>
      <g className="flame" style={{ ['--d' as string]: '-.7s' }}>
        <path d="M150 332c4-16 16-20 16-36 10 12 10 22 14 28 4-14 10-18 12-30 10 14 8 24 10 32 6-10 12-14 14-26 8 12 8 22 12 32z" fill="#ffc36a" />
      </g>
      {/* pitha */}
      {[[62, 320], [338, 320]].map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y + 8} rx="34" ry="8" fill="#8a6326" opacity=".35" />
          <path d={`M${x - 26} ${y} q26 -20 52 0 q-26 10 -52 0z`} fill="#f3e2c0" stroke="#b98c45" />
          <path d={`M${x - 18} ${y - 10} q18 -14 36 0 q-18 8 -36 0z`} fill="#f7ead0" stroke="#b98c45" />
        </g>
      ))}
    </svg>
  )
}

export function UttarayanArt({ className = '' }: { className?: string }) {
  const kites = [
    { x: 40, y: 30, w: 90, c: '#B32B72', a: '#E77132', r: -14 },
    { x: 220, y: 10, w: 110, c: '#E77132', a: '#F3E7D3', r: 10 },
    { x: 150, y: 140, w: 80, c: '#C99A42', a: '#6D1028', r: -4 },
    { x: 290, y: 170, w: 60, c: '#F3E7D3', a: '#B32B72', r: 16 },
    { x: 20, y: 210, w: 56, c: '#6D1028', a: '#C99A42', r: 8 },
  ]
  return (
    <div className={`relative aspect-square ${className}`} aria-hidden="true">
      {kites.map((k, i) => (
        <Kite
          key={i}
          className="drift absolute"
          color={k.c}
          accent={k.a}
          style={{ left: `${(k.x / 400) * 100}%`, top: `${(k.y / 400) * 100}%`, width: `${(k.w / 400) * 100}%`, ['--r' as string]: `${k.r}deg`, ['--d' as string]: `${-i * 1.7}s` }}
        />
      ))}
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
        <path d="M0 400V330h40v-30h50v40h30v-60h60v50h40v-20h50v40h40v-50h50v40h40v60z" fill="#0a3f41" />
        <g fill="#C99A42" opacity=".85">
          {[[56, 316], [150, 300], [196, 316], [256, 330], [306, 316], [356, 336]].map(([x, y], i) => <rect key={i} x={x} y={y} width="6" height="8" rx="1" />)}
        </g>
      </svg>
    </div>
  )
}

export function BhogiArt({ className = '' }: { className?: string }) {
  const lamp = (x: number, y: number, k: number) => (
    <g key={k} transform={`translate(${x} ${y})`}>
      <path d="M-22 0c3 12 12 17 22 17s19-5 22-17z" fill="#b5532a" />
      <path d="M-22 0h44" stroke="#C99A42" strokeWidth="2" />
      <path className="flame" style={{ ['--d' as string]: `${-k * 0.35}s` }} d="M0-4c-6-7-5-15 0-24 5 9 6 17 0 24z" fill="#ffc36a" />
    </g>
  )
  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <svg viewBox="0 0 400 400" className="w-full">
        <g transform="translate(200 190)">
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} transform={`rotate(${i * 22.5})`} d="M0-40 C 22-70, 18-120, 0-150 C -18-120, -22-70, 0-40Z" fill={['#E77132', '#B32B72', '#C99A42', '#116D70'][i % 4]} opacity=".92" />
          ))}
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} transform={`rotate(${i * 22.5 + 11.25})`} d="M0-36 C 12-54, 10-80, 0-96 C -10-80, -12-54, 0-36Z" fill="#F3E7D3" opacity=".9" />
          ))}
          <circle r="40" fill="#C99A42" />
          <circle r="28" fill="#6D1028" />
          <circle r="14" fill="#F3E7D3" />
          {Array.from({ length: 32 }, (_, i) => {
            const a = (i / 32) * Math.PI * 2
            return <circle key={i} cx={Math.cos(a) * 166} cy={Math.sin(a) * 166} r="3" fill="#F3E7D3" opacity=".8" />
          })}
        </g>
        {lamp(70, 372, 0)}
        {lamp(140, 380, 1)}
        {lamp(260, 380, 2)}
        {lamp(330, 372, 3)}
      </svg>
    </div>
  )
}

export const FESTIVAL_ART: Record<string, (p: { className?: string }) => JSX.Element> = {
  lohri: LohriArt,
  'makar-sankranti': SunArt,
  pongal: PongalArt,
  'lal-loi': LalLoiArt,
  'bhugali-bihu': BihuArt,
  uttarayan: UttarayanArt,
  bhogi: BhogiArt,
}
