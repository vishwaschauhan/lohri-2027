import type { ReactNode } from 'react'
import { Divider, JaaliBg, Mandala } from '../../art/Ornaments'
import { Dhol, Twirl, Thali, Diyas } from '../../art/Vignettes'

type Exp = { n: string; kicker: string; title: string; body: string; art: ReactNode; bg: string; fg: string }

const EXPERIENCES: Exp[] = [
  {
    n: '01', kicker: 'Music', title: 'A festive rhythm in the air',
    body: 'Let the beat of the season set the mood: an evening alive with music, warmth and the kind of energy that draws everyone a little closer to the fire.',
    art: <Dhol className="w-[74%]" />, bg: 'linear-gradient(150deg,#6D1028 0%,#3f0817 100%)', fg: 'text-gold-soft',
  },
  {
    n: '02', kicker: 'Dance & performance', title: 'Traditions in motion',
    body: 'Cultural dance and performances from our own community, celebrating the many ways India welcomes the harvest season.',
    art: <Twirl className="w-[62%]" />, bg: 'linear-gradient(150deg,#B32B72 0%,#6D1028 100%)', fg: 'text-ivory',
  },
  {
    n: '03', kicker: 'Food', title: 'Flavors of the season',
    body: 'Delicious food and traditional flavors, shared the way festivals were always meant to be enjoyed: generously, and together.',
    art: <Thali className="w-[60%]" />, bg: 'linear-gradient(150deg,#E77132 0%,#9c3a1d 100%)', fg: 'text-ivory',
  },
  {
    n: '04', kicker: 'Togetherness', title: 'Family, friends, community',
    body: 'Bring your family and friends. This is an evening for every generation: to meet, to remember, and to carry our traditions forward.',
    art: <Diyas className="w-[78%]" />, bg: 'linear-gradient(150deg,#116D70 0%,#0a3f41 100%)', fg: 'text-gold-soft',
  },
]

export function Celebration() {
  return (
    <section id="celebration" aria-labelledby="celebration-title" className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      <JaaliBg className="pointer-events-none absolute inset-0" color="#6D1028" opacity={0.08} />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
        <header className="mx-auto max-w-3xl text-center">
          <p className="eyebrow reveal text-ruby">The Celebration</p>
          <h2 id="celebration-title" className="display reveal mt-5 text-[clamp(2.6rem,7vw,5.5rem)] text-charcoal" style={{ ['--d' as string]: '80ms' }}>
            An Evening to <em className="text-ruby">Remember</em>
          </h2>
          <Divider className="reveal mx-auto mt-8 w-48 text-gold" />
          <p className="reveal mt-8 text-lg leading-relaxed text-ink/80 sm:text-xl" style={{ ['--d' as string]: '160ms' }}>
            Across India, the harvest season is celebrated with different names, traditions, flavors, and festivities. This January, we bring that spirit of gratitude, renewal, and togetherness to our community.
          </p>
        </header>

        <div className="mt-20 flex flex-col gap-20 sm:mt-28 sm:gap-28">
          {EXPERIENCES.map((e, i) => (
            <article key={e.n} className="grid items-center gap-10 md:grid-cols-12 md:gap-16">
              <div className={`reveal md:col-span-7 ${i % 2 ? 'md:order-2' : ''}`}>
                <div
                  className="grain relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[28px] shadow-[0_40px_80px_-40px_rgba(23,20,22,.6)]"
                  style={{ background: e.bg }}
                >
                  <Mandala className="absolute -right-1/4 -top-1/4 w-[90%] text-gold opacity-20" />
                  <div className={`relative flex w-full justify-center ${e.fg}`}>{e.art}</div>
                  <span className="absolute bottom-5 left-6 font-serif text-6xl font-medium text-ivory/25 sm:text-7xl" aria-hidden="true">
                    {e.n}
                  </span>
                </div>
              </div>
              <div className={`reveal md:col-span-5 ${i % 2 ? 'md:order-1' : ''}`} style={{ ['--d' as string]: '120ms' }}>
                <p className="eyebrow text-saffron-deep">{e.kicker}</p>
                <h3 className="display mt-4 text-4xl text-charcoal sm:text-5xl">{e.title}</h3>
                <p className="mt-5 text-lg leading-relaxed text-ink/75">{e.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
