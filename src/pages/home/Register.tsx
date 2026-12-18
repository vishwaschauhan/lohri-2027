import { useEffect, useState } from 'react'
import { LINKS, PRICING } from '../../data/event'
import { isEarlyBird } from '../../lib/pricing'
import { Divider, JaaliBg, PhulkariBand } from '../../art/Ornaments'

type Tier = 'early' | 'regular'

function TierCard({ tier, current }: { tier: Tier; current: Tier | null }) {
  const p = tier === 'early' ? PRICING.earlyBird : PRICING.regular
  const isCurrent = current === tier
  const isPast = current === 'regular' && tier === 'early'
  return (
    <div
      className={`relative flex flex-col rounded-[24px] border p-7 transition-[opacity,box-shadow] duration-500 sm:p-9 ${
        isCurrent
          ? 'border-gold bg-ivory-light shadow-[0_30px_60px_-30px_rgba(109,16,40,.45)]'
          : 'border-ruby/15 bg-ivory-light/60'
      } ${isPast ? 'opacity-55' : ''}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow text-ruby">{tier === 'early' ? 'Early bird' : 'Regular'}</p>
          <p className="mt-2 text-sm text-ink/70">
            {tier === 'early' ? 'Through December 25, 2026' : 'From December 26, 2026'}
          </p>
        </div>
        {isCurrent && <span className="whitespace-nowrap rounded-full bg-ruby px-3 py-1 text-xs font-semibold tracking-wide text-ivory">Current price</span>}
        {isPast && <span className="rounded-full border border-ink/25 px-3 py-1 text-xs font-semibold tracking-wide text-ink/70">Ended</span>}
      </div>
      <dl className="mt-8 grid grid-cols-2 gap-6">
        <div>
          <dt className="text-sm text-ink/70">Adults</dt>
          <dd className="display mt-1 text-6xl text-charcoal">
            <span className="align-top text-3xl">$</span>{p.adult}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-ink/70">{PRICING.childAgeLabel}</dt>
          <dd className="display mt-1 text-6xl text-charcoal">
            <span className="align-top text-3xl">$</span>{p.child}
          </dd>
        </div>
      </dl>
    </div>
  )
}

export function Register() {
  // Decided after hydration so the static HTML never shows a stale "current" price.
  const [current, setCurrent] = useState<Tier | null>(null)
  useEffect(() => setCurrent(isEarlyBird() ? 'early' : 'regular'), [])

  return (
    <section id="register" aria-labelledby="register-title" className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      <JaaliBg className="pointer-events-none absolute inset-0" color="#C99A42" opacity={0.18} />
      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <header className="mx-auto max-w-2xl text-center">
          <p className="eyebrow reveal text-ruby">Registration</p>
          <h2 id="register-title" className="display reveal mt-5 text-[clamp(2.6rem,6.5vw,5rem)] text-charcoal">
            Reserve your <em className="text-ruby">place</em> by the fire
          </h2>
          <Divider className="reveal mx-auto mt-8 w-48 text-gold" />
          <p className="reveal mt-8 text-lg text-ink/75">
            {current === 'early' && 'Early-bird pricing is on now and ends December 25. '}
            {current === 'regular' && 'Early-bird pricing has ended; regular pricing now applies. '}
            Register online to secure your family's spot.
          </p>
        </header>

        <div className="reveal mt-14 grid gap-5 md:grid-cols-2">
          <TierCard tier="early" current={current} />
          <TierCard tier="regular" current={current} />
        </div>
        <p className="reveal mt-5 text-center text-sm text-ink/65">
          Prices are per person and dates follow Central Time. Admission for children under 6 has not been announced yet; please check the registration form.
        </p>

        <div className="reveal mt-12 flex justify-center">
          <a href={LINKS.register} target="_blank" rel="noopener" className="btn-ruby w-full px-10 py-4 text-base sm:w-auto">
            Register to Attend
            <span aria-hidden="true">→</span>
            <span className="sr-only">(opens registration form in a new tab)</span>
          </a>
        </div>

        <div className="reveal mt-24 overflow-hidden rounded-[28px] bg-ruby text-ivory shadow-[0_40px_80px_-40px_rgba(63,8,23,.8)]">
          <PhulkariBand className="block opacity-90" />
          <div className="grid items-center gap-8 p-8 sm:p-12 md:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="eyebrow text-gold-soft">Take the stage</p>
              <h3 className="display mt-4 text-4xl sm:text-5xl">Share a tradition you love</h3>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-ivory/80">
                We welcome dance, music and cultural performances that celebrate India's harvest festivals. Performance opportunities are limited, so apply early.
              </p>
            </div>
            <div className="md:text-right">
              <a href={LINKS.perform} target="_blank" rel="noopener" className="btn-gold w-full md:w-auto">
                Apply for Cultural Performances
                <span className="sr-only">(opens application form in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
