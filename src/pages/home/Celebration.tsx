import type { ReactNode } from 'react'
import { JaaliBg } from '../../art/Ornaments'
import { Dhol, Twirl, Thali, Diyas } from '../../art/Vignettes'

type Exp = { title: string; line: string; art: ReactNode; bg: string; fg: string }

const EXPERIENCES: Exp[] = [
  { title: 'Music', line: 'A festive rhythm all evening', art: <Dhol className="w-[78%]" />, bg: 'linear-gradient(150deg,#6D1028 0%,#3f0817 100%)', fg: 'text-gold-soft' },
  { title: 'Dance', line: 'Cultural performances by our community', art: <Twirl className="w-[64%]" />, bg: 'linear-gradient(150deg,#B32B72 0%,#6D1028 100%)', fg: 'text-ivory' },
  { title: 'Food', line: 'Traditional flavors of the season', art: <Thali className="w-[62%]" />, bg: 'linear-gradient(150deg,#E77132 0%,#9c3a1d 100%)', fg: 'text-ivory' },
  { title: 'Togetherness', line: 'Family, friends and community', art: <Diyas className="w-[80%]" />, bg: 'linear-gradient(150deg,#116D70 0%,#0a3f41 100%)', fg: 'text-gold-soft' },
]

export function Celebration() {
  return (
    <section id="celebration" aria-labelledby="celebration-title" className="relative overflow-hidden bg-ivory py-16 sm:py-24">
      <JaaliBg className="pointer-events-none absolute inset-0" color="#6D1028" opacity={0.08} />
      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <header className="mx-auto max-w-2xl text-center">
          <p className="eyebrow reveal text-ruby">The Celebration</p>
          <h2 id="celebration-title" className="display reveal mt-4 text-[clamp(2.3rem,6vw,4.25rem)] text-charcoal">
            An Evening to <em className="text-ruby">Remember</em>
          </h2>
          <p className="reveal mt-4 text-base leading-relaxed text-ink/75 sm:text-lg">
            India celebrates the harvest under many names. This January, we bring that spirit of gratitude and togetherness home.
          </p>
        </header>
        <ul className="reveal mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-5 lg:grid-cols-4">
          {EXPERIENCES.map((e) => (
            <li key={e.title} className="overflow-hidden rounded-[20px] bg-ivory-light shadow-[0_20px_40px_-28px_rgba(23,20,22,.6)]">
              <div className={`grain relative grid aspect-[4/3] place-items-center ${e.fg}`} style={{ background: e.bg }}>
                {e.art}
              </div>
              <div className="px-4 py-3.5 sm:px-5 sm:py-4">
                <h3 className="font-serif text-xl leading-tight text-charcoal sm:text-2xl">{e.title}</h3>
                <p className="mt-0.5 text-[0.8rem] leading-snug text-ink/70 sm:text-sm">{e.line}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
