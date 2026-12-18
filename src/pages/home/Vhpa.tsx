import { Mandala } from '../../art/Ornaments'
import { asset } from '../../lib/paths'

export function Vhpa() {
  return (
    <section aria-labelledby="vhpa-title" className="relative overflow-hidden bg-ivory-light py-24 sm:py-32">
      <Mandala className="pointer-events-none absolute left-1/2 top-1/2 w-[900px] max-w-none -translate-x-1/2 -translate-y-1/2 text-gold opacity-[0.14]" petals={20} />
      <div className="relative mx-auto max-w-3xl px-6 text-center sm:px-8">
        <picture className="reveal inline-block">
          <source srcSet={asset('images/vhpa-logo.webp')} type="image/webp" />
          <img src={asset('images/vhpa-logo.png')} alt="Vishwa Hindu Parishad America logo" width="112" height="118" loading="lazy" className="mx-auto h-[118px] w-auto" />
        </picture>
        <p className="eyebrow reveal mt-8 text-ruby">Presented by</p>
        <h2 id="vhpa-title" className="display reveal mt-4 text-[clamp(2.2rem,5vw,3.75rem)] text-charcoal">
          Vishwa Hindu Parishad America
        </h2>
        <p className="reveal mt-8 text-lg leading-relaxed text-ink/75 sm:text-xl">
          Lohri 2027 is brought to you by Vishwa Hindu Parishad America together with volunteers from our community, so that families here can share in the joy of India's harvest festivals.
        </p>
        <p className="reveal mt-5 text-lg leading-relaxed text-ink/75 sm:text-xl">
          Evenings like this keep our cultural heritage alive, welcome everyone who wishes to take part, and pass these traditions on to the next generation.
        </p>
      </div>
    </section>
  )
}
