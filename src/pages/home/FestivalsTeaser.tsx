import { FESTIVALS as FESTIVALS_URL } from '../../lib/paths'
import { FESTIVALS } from '../../data/festivals'
import { FestivalCard } from '../../components/FestivalCard'

export function FestivalsTeaser() {
  return (
    <section id="festivals" aria-labelledby="teaser-title" className="relative overflow-hidden bg-ruby py-16 text-ivory sm:py-24">
      <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden="true"
        style={{ background: 'radial-gradient(60% 80% at 85% 20%, rgba(231,113,50,.45), transparent 60%), radial-gradient(50% 70% at 10% 90%, rgba(179,43,114,.45), transparent 60%)' }} />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow reveal text-gold-soft">Our Festivals</p>
          <h2 id="teaser-title" className="display reveal mt-5 text-[clamp(2.3rem,5.5vw,4.5rem)]">
            Ten traditions. <em className="text-gold-gradient">One spirit</em> of celebration.
          </h2>
        </div>
      </div>
      <p className="reveal relative mx-auto mt-6 max-w-7xl px-6 font-serif text-lg italic text-gold-soft sm:px-8 sm:text-xl">
        <span className="sm:hidden">Swipe to explore · tap to discoverSwipe through all ten, and tap any to discover its story&nbsp;→nbsp;→</span>
        <span className="hidden sm:inline">Tap any tradition to discover its story&nbsp;→</span>
      </p>
      <ol
        className="reveal relative mt-4 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6 pb-4 [scrollbar-width:none] sm:mx-auto sm:grid sm:max-w-7xl sm:grid-cols-5 sm:gap-4 sm:overflow-visible sm:px-8 [&::-webkit-scrollbar]:hidden"
        aria-label="The ten festivals"
      >
        {FESTIVALS.map((f, i) => (
          <li key={f.slug} className="w-[62vw] max-w-[240px] shrink-0 snap-start sm:w-auto sm:max-w-none">
            <FestivalCard f={f} i={i} href={`${FESTIVALS_URL}#${f.slug}`} />
          </li>
        ))}
      </ol>
      <div className="reveal relative mx-auto mt-8 max-w-7xl px-6 sm:px-8">
        <a href={FESTIVALS_URL} className="btn-gold w-full sm:w-auto">Explore the festivals <span aria-hidden="true">→</span></a>
      </div>
    </section>
  )
}
