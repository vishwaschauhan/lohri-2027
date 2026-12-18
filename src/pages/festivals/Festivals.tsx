import { FESTIVALS } from '../../data/festivals'
import { FESTIVAL_ART } from '../../art/FestivalArt'
import { Divider, Mandala, JaaliBg } from '../../art/Ornaments'
import { Embers } from '../../art/Embers'
import { HOME } from '../../lib/paths'
import { LINKS } from '../../data/event'

function Intro() {
  return (
    <section aria-labelledby="fest-title" className="grain relative isolate overflow-hidden bg-charcoal pb-24 pt-36 text-ivory sm:pb-32 sm:pt-44">
      <div className="absolute inset-0 -z-10" aria-hidden="true"
        style={{ background: 'radial-gradient(70% 60% at 15% 100%, rgba(231,113,50,.55), transparent 60%), radial-gradient(60% 60% at 90% 10%, rgba(17,109,112,.55), transparent 60%), radial-gradient(60% 60% at 60% 60%, rgba(179,43,114,.35), transparent 70%)' }} />
      <Embers className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-60" density={0.5} />
      <Mandala className="pointer-events-none absolute -right-40 top-10 -z-10 w-[640px] text-gold opacity-15" petals={20} />
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <p className="eyebrow rise text-gold-soft">About the festivals</p>
        <h1 id="fest-title" className="display rise mt-6 max-w-4xl text-[clamp(2.5rem,5.6vw,4.75rem)]" style={{ ['--d' as string]: '150ms' }}>
          Six Traditions.
          <span className="block italic text-gold-gradient">One Spirit of Celebration.</span>
        </h1>
        <p className="rise mt-8 max-w-2xl text-lg leading-relaxed text-ivory/80 sm:text-xl" style={{ ['--d' as string]: '300ms' }}>
          From the bonfires of Punjab to the kite-filled skies of Gujarat, discover how communities across India welcome the harvest season.
        </p>
        <nav aria-label="Festivals on this page" className="rise mt-14" style={{ ['--d' as string]: '450ms' }}>
          <ol className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-6">
            {FESTIVALS.map((f, i) => {
              const Art = FESTIVAL_ART[f.slug]
              const light = f.ink === 'light'
              return (
                <li key={f.slug}>
                  <a
                    href={`#${f.slug}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-[20px] ring-1 ring-ivory/15 transition-[transform,box-shadow] duration-500 ease-(--ease-lux) hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgba(0,0,0,.7)] hover:ring-gold/60"
                    style={{ background: f.bg }}
                  >
                    <div className="relative grid aspect-square place-items-center overflow-hidden p-3">
                      <Art className="w-[88%] transition-transform duration-700 ease-(--ease-lux) group-hover:scale-105" />
                    </div>
                    <div className={`relative mt-auto px-4 pb-4 ${light ? 'text-ivory' : 'text-charcoal'}`}>
                      <span className={`text-[0.65rem] font-semibold tracking-[0.25em] ${light ? 'text-ivory/70' : 'text-ink/65'}`}>0{i + 1}</span>
                      <span className="mt-1 block font-serif text-xl leading-tight sm:text-2xl">{f.name}</span>
                      <span className={`mt-0.5 block text-xs sm:text-sm ${light ? 'text-ivory/75' : 'text-ink/70'}`}>{f.region}</span>
                    </div>
                  </a>
                </li>
              )
            })}
          </ol>
        </nav>
      </div>
    </section>
  )
}

function Story({ i }: { i: number }) {
  const f = FESTIVALS[i]
  const Art = FESTIVAL_ART[f.slug]
  const light = f.ink === 'light'
  const flip = i % 2 === 1
  return (
    <section id={f.slug} aria-labelledby={`${f.slug}-title`} className="grain relative isolate overflow-hidden py-24 sm:py-32" style={{ background: f.bg }}>
      {!light && <JaaliBg className="pointer-events-none absolute inset-0 -z-10" color="#6D1028" opacity={0.06} />}
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className={`reveal lg:col-span-6 ${flip ? 'lg:order-2' : ''}`}>
          <div className="mx-auto w-full max-w-[520px]">
            <Art className="w-full" />
          </div>
        </div>
        <div className={`reveal lg:col-span-6 ${flip ? 'lg:order-1' : ''}`} style={{ ['--d' as string]: '120ms' }}>
          <div className={`flex items-center gap-4 ${light ? 'text-ivory/70' : 'text-ink/70'}`}>
            <span className="font-serif text-2xl italic">{String(i + 1).padStart(2, '0')}</span>
            <span className="h-px w-12" style={{ background: light ? 'rgba(243,231,211,.4)' : 'rgba(42,35,38,.35)' }} />
            <span className="eyebrow">{f.region}</span>
          </div>
          <h2 id={`${f.slug}-title`} className={`display mt-6 text-[clamp(3.2rem,8vw,6.5rem)] ${light ? 'text-ivory' : 'text-charcoal'}`}>
            {f.name}
          </h2>
          <p className={`mt-3 font-serif text-2xl italic sm:text-3xl ${light ? 'text-gold-soft' : 'text-ruby'}`}>{f.title}</p>
          <Divider className={`mt-7 w-40 ${light ? 'text-gold/80' : 'text-ruby/60'}`} />
          <p className={`mt-7 max-w-xl text-lg leading-relaxed ${light ? 'text-ivory/85' : 'text-ink/85'}`}>{f.body}</p>
          {f.note && <p className={`mt-5 max-w-xl text-sm italic ${light ? 'text-ivory/70' : 'text-ink/70'}`}>{f.note}</p>}
        </div>
      </div>
    </section>
  )
}

function Closing() {
  return (
    <section aria-labelledby="closing-title" className="relative overflow-hidden bg-ivory py-28 text-center sm:py-36">
      <Mandala className="pointer-events-none absolute left-1/2 top-1/2 w-[820px] max-w-none -translate-x-1/2 -translate-y-1/2 text-gold opacity-20" petals={24} />
      <div className="relative mx-auto max-w-3xl px-6">
        <h2 id="closing-title" className="display reveal text-[clamp(2.4rem,6vw,4.75rem)] text-charcoal">
          Different traditions. Shared gratitude. <em className="text-ruby">One community.</em>
        </h2>
        <Divider className="reveal mx-auto mt-10 w-48 text-gold" />
        <div className="reveal mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href={LINKS.register} target="_blank" rel="noopener" className="btn-ruby w-full sm:w-auto">
            Join Us for Lohri 2027
            <span className="sr-only">(opens registration form in a new tab)</span>
          </a>
          <a href={`${HOME}#details`} className="btn-ghost-dark w-full sm:w-auto">See event details</a>
        </div>
      </div>
    </section>
  )
}

export function FestivalsPage() {
  return (
    <>
      <Intro />
      {FESTIVALS.map((f, i) => <Story key={f.slug} i={i} />)}
      <Closing />
    </>
  )
}
