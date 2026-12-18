import { FESTIVALS as FESTIVALS_URL } from '../../lib/paths'
import { FESTIVALS } from '../../data/festivals'

export function FestivalsTeaser() {
  return (
    <section aria-labelledby="teaser-title" className="relative overflow-hidden bg-ruby py-24 text-ivory sm:py-28">
      <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden="true"
        style={{ background: 'radial-gradient(60% 80% at 85% 20%, rgba(231,113,50,.45), transparent 60%), radial-gradient(50% 70% at 10% 90%, rgba(179,43,114,.45), transparent 60%)' }} />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-end">
          <div>
            <p className="eyebrow reveal text-gold-soft">Our Festivals</p>
            <h2 id="teaser-title" className="display reveal mt-5 text-[clamp(2.4rem,5.5vw,4.5rem)]">
              Six traditions. <em className="text-gold-gradient">One spirit</em> of celebration.
            </h2>
            <p className="reveal mt-6 max-w-md text-lg text-ivory/80">
              From the bonfires of Punjab to the kite-filled skies of Gujarat, discover how India welcomes the harvest.
            </p>
            <a href={FESTIVALS_URL} className="btn-ghost-light reveal mt-8">Explore the festivals <span aria-hidden="true">→</span></a>
          </div>
          <ol className="reveal grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-ivory/15 sm:grid-cols-3">
            {FESTIVALS.map((f, i) => (
              <li key={f.slug}>
                <a href={`${FESTIVALS_URL}#${f.slug}`} className="group flex h-full flex-col justify-between gap-6 bg-ruby p-5 transition-colors duration-500 hover:bg-ruby-deep sm:p-6">
                  <span className="text-xs tracking-[0.25em] text-ivory/50">0{i + 1}</span>
                  <span>
                    <span className="block font-serif text-2xl leading-tight sm:text-[1.7rem]">{f.name}</span>
                    <span className="mt-1 block text-sm text-ivory/65">{f.region}</span>
                  </span>
                  <span className="h-px w-8 transition-[width] duration-500 group-hover:w-16" style={{ background: f.accent }} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
