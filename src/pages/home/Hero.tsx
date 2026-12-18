import { Bonfire, Kite } from '../../art/Bonfire'
import { Embers } from '../../art/Embers'
import { Mandala } from '../../art/Ornaments'
import { EVENT, LINKS, MAPS_DIRECTIONS_URL, VENUE_ONE_LINE } from '../../data/event'
import { asset, FESTIVALS } from '../../lib/paths'
import { EarlyBirdBadge } from '../../components/EarlyBirdBadge'
import { FESTIVALS as HARVEST } from '../../data/festivals'

const STARS = Array.from({ length: 60 }, (_, i) => {
  // deterministic pseudo-random so server and client markup match
  const r = (n: number) => (((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1) + 1) % 1
  return { x: +(r(1) * 100).toFixed(2), y: +(r(2) * 55).toFixed(2), s: +(0.6 + r(3) * 1.4).toFixed(2), o: +(0.25 + r(4) * 0.6).toFixed(2) }
})

const FIELD =
  'M0 140V90' +
  Array.from({ length: 73 }, (_, i) => {
    const x = i * 20
    const h = 60 + ((i * 37) % 40)
    return ` L${x} ${140 - h} L${x + 4} ${140 - h + 18} L${x + 10} ${140 - h - 8} L${x + 16} ${140 - h + 20}`
  }).join('') +
  ' L1440 140Z'

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-charcoal text-ivory">
      <div
        className="absolute inset-0 -z-20"
        style={{ background: 'radial-gradient(120% 70% at 50% 100%, #E77132 0%, #b3402d 18%, #6D1028 42%, #2b0a14 70%, #171416 100%)' }}
      />
      <svg className="fade-in absolute inset-0 -z-10 h-full w-full" aria-hidden="true">
        {STARS.map((s, i) => (
          <circle key={i} cx={`${s.x}%`} cy={`${s.y}%`} r={s.s} fill="#F3E7D3" opacity={s.o} />
        ))}
      </svg>
      <Mandala className="pointer-events-none absolute left-1/2 top-[62%] -z-10 w-[150vmin] max-w-none -translate-x-1/2 -translate-y-1/2 text-gold opacity-[0.07]" petals={24} />

      <Kite className="drift absolute left-[7%] top-[22%] -z-10 hidden w-12 opacity-70 sm:block" color="#B32B72" accent="#E77132" style={{ ['--r' as string]: '-12deg' }} />
      <Kite className="drift absolute right-[6%] top-[11%] -z-10 w-8 opacity-60 sm:right-[9%] sm:top-[16%] sm:w-14 sm:opacity-75" color="#116D70" accent="#C99A42" style={{ ['--r' as string]: '10deg', ['--d' as string]: '-3s' }} />
      <Kite className="drift absolute right-[16%] top-[58%] -z-10 hidden w-8 opacity-55 sm:block" color="#E77132" accent="#F3E7D3" style={{ ['--r' as string]: '-6deg', ['--d' as string]: '-5s' }} />

      <Embers className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 -z-10 w-[min(440px,105vw)] -translate-x-1/2 translate-y-[4%]">
        <Bonfire className="w-full" />
      </div>
      <svg viewBox="0 0 1440 140" preserveAspectRatio="none" className="absolute bottom-0 left-0 -z-10 h-24 w-full sm:h-32" aria-hidden="true">
        <path fill="#171416" d={FIELD} />
      </svg>

      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center px-6 pb-[230px] pt-20 text-center sm:pb-[270px] sm:pt-28">
        <picture className="rise" style={{ ['--d' as string]: '100ms' }}>
          <source srcSet={asset('images/vhpa-logo.webp')} type="image/webp" />
          <img
            src={asset('images/vhpa-logo.png')}
            alt="Vishwa Hindu Parishad America logo"
            width="84"
            height="88"
            className="h-[52px] w-auto drop-shadow-[0_6px_24px_rgba(0,0,0,.45)] sm:h-[72px]"
            fetchPriority="high"
          />
        </picture>
        <p className="eyebrow rise mt-4 text-gold-soft sm:mt-5" style={{ ['--d' as string]: '250ms' }}>
          Vishwa Hindu Parishad America presents
        </p>
        <h1 id="hero-title" className="mt-5">
          <span className="display rise block text-[clamp(2rem,4.6vw,3.6rem)] text-ivory" style={{ ['--d' as string]: '400ms' }}>
            One Fire. Many Traditions.
            <span className="block italic text-ivory/90">One Unforgettable Evening.</span>
          </span>
          <span
            className="rise mt-4 block font-serif text-[clamp(3.2rem,10.5vw,7.5rem)] font-semibold leading-none tracking-[0.04em] text-gold-gradient"
            style={{ ['--d' as string]: '650ms' }}
          >
            LOHRI 2027
          </span>
        </h1>
        <p className="rise mt-4 max-w-xl text-[0.95rem] leading-relaxed text-ivory/85 sm:mt-5 sm:text-lg" style={{ ['--d' as string]: '850ms' }}>
          An enchanting evening of music, dance, food, and togetherness. Come celebrate the spirit of India's harvest festivals with our community.
        </p>
        <nav aria-label="Harvest festivals" className="rise mt-4 max-w-2xl" style={{ ['--d' as string]: '920ms' }}>
          <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 sm:gap-x-5 text-[0.85rem] sm:text-[0.95rem]">
            {HARVEST.map((f) => (
              <li key={f.slug} className="flex items-center">
                <a
                  href={`${FESTIVALS}#${f.slug}`}
                  className="whitespace-nowrap font-serif text-[1.05rem] italic text-gold-soft underline decoration-gold/35 underline-offset-4 transition-colors hover:text-ivory hover:decoration-gold sm:text-[1.2rem]"
                >
                  {f.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p
          className="rise mt-5 flex flex-col items-center justify-center gap-x-3 gap-y-1 sm:flex-row text-sm font-medium tracking-[0.14em] text-ivory sm:text-base"
          style={{ ['--d' as string]: '1000ms' }}
        >
          <span>{EVENT.dateLabel.toUpperCase()}</span>
          <span aria-hidden="true" className="hidden text-gold sm:inline">◆</span>
          <span>5 PM ONWARDS</span>
        </p>
        <a
          href={MAPS_DIRECTIONS_URL}
          target="_blank"
          rel="noopener"
          className="rise mt-3 block max-w-[20rem] text-sm sm:max-w-none tracking-[0.08em] text-ivory/85 underline-offset-4 transition-colors hover:text-gold-soft hover:underline sm:text-base"
          style={{ ['--d' as string]: '1050ms' }}
        >
          <svg viewBox="0 0 24 24" className="mr-1.5 -mt-1 inline h-4 w-4 text-gold" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
            <circle cx="12" cy="9.5" r="2.5" />
          </svg>
          <span>{VENUE_ONE_LINE}</span>
          <span className="sr-only">(opens directions in Google Maps)</span>
        </a>
        <EarlyBirdBadge className="fade-in mt-7" />
        <div className="rise mt-6 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row" style={{ ['--d' as string]: '1150ms' }}>
          <a href="#register" className="btn-gold w-full sm:w-auto">Reserve Your Place</a>
          <a href={FESTIVALS} className="btn-ghost-light w-full sm:w-auto">Explore the Six Festivals</a>
        </div>
        <a
          href={LINKS.perform}
          target="_blank"
          rel="noopener"
          className="rise group mt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-ivory/85 transition-colors hover:text-gold-soft sm:text-[0.95rem]"
          style={{ ['--d' as string]: '1250ms' }}
        >
          <span className="whitespace-nowrap">Want to perform?</span>
          <span className="whitespace-nowrap font-semibold text-gold-soft underline decoration-gold/50 underline-offset-4 group-hover:decoration-gold-soft">
            Apply for cultural performances
            <span aria-hidden="true" className="ml-1.5 inline-block no-underline transition-transform duration-300 group-hover:translate-x-0.5">→</span>
          </span>
          <span className="sr-only">(opens application form in a new tab)</span>
        </a>
      </div>
    </section>
  )
}
