import { FESTIVALS as FESTIVALS_URL } from '../../lib/paths'
import { FESTIVALS } from '../../data/festivals'
import { FestivalCard } from '../../components/FestivalCard'

export function FestivalsTeaser() {
  return (
    <section id="festivals" aria-labelledby="teaser-title" className="relative overflow-hidden bg-ruby py-20 text-ivory sm:py-28">
      <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden="true"
        style={{ background: 'radial-gradient(60% 80% at 85% 20%, rgba(231,113,50,.45), transparent 60%), radial-gradient(50% 70% at 10% 90%, rgba(179,43,114,.45), transparent 60%)' }} />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow reveal text-gold-soft">Our Festivals</p>
          <h2 id="teaser-title" className="display reveal mt-5 text-[clamp(2.3rem,5.5vw,4.5rem)]">
            Six traditions. <em className="text-gold-gradient">One spirit</em> of celebration.
          </h2>
          <p className="reveal mt-5 text-lg text-ivory/80">
            From the bonfires of Punjab to the kite-filled skies of Gujarat, discover how India welcomes the harvest.
          </p>
        </div>
      </div>
      <ol
        className="reveal relative mt-10 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6 pb-4 [scrollbar-width:none] sm:mx-auto sm:grid sm:max-w-7xl sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-8 lg:grid-cols-6 [&::-webkit-scrollbar]:hidden"
        aria-label="The six festivals"
      >
        {FESTIVALS.map((f, i) => (
          <li key={f.slug} className="w-[62vw] max-w-[240px] shrink-0 snap-start sm:w-auto sm:max-w-none">
            <FestivalCard f={f} i={i} href={`${FESTIVALS_URL}#${f.slug}`} />
          </li>
        ))}
      </ol>
      <p className="relative mt-2 px-6 text-center text-xs tracking-wide text-ivory/60 sm:hidden" aria-hidden="true">Swipe to see all six →</p>
      <div className="reveal relative mx-auto mt-8 max-w-7xl px-6 sm:px-8">
        <a href={FESTIVALS_URL} className="btn-gold w-full sm:w-auto">Explore the festivals <span aria-hidden="true">→</span></a>
      </div>
    </section>
  )
}
