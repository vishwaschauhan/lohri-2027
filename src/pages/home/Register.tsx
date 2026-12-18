import { useEffect, useState } from 'react'
import { LINKS, PRICING } from '../../data/event'
import { isEarlyBird } from '../../lib/pricing'
import { JaaliBg, PhulkariBand } from '../../art/Ornaments'

type Tier = 'early' | 'regular'

function TierCard({ tier, current }: { tier: Tier; current: Tier | null }) {
  const p = tier === 'early' ? PRICING.earlyBird : PRICING.regular
  const isCurrent = current === tier
  const isPast = current === 'regular' && tier === 'early'
  return (
    <div
      className={`relative flex flex-col rounded-[24px] border p-5 transition-[opacity,box-shadow] duration-500 sm:p-9 ${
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
      <dl className="mt-4 grid grid-cols-2 gap-6 sm:mt-8">
        <div>
          <dt className="text-sm text-ink/70">Adults</dt>
          <dd className="display mt-1 text-5xl text-charcoal sm:text-6xl">
            <span className="align-top text-3xl">$</span>{p.adult}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-ink/70">{PRICING.childAgeLabel}</dt>
          <dd className="display mt-1 text-5xl text-charcoal sm:text-6xl">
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
    <section id="register" aria-labelledby="register-title" className="relative overflow-hidden bg-ivory py-16 sm:py-24">
      <JaaliBg className="pointer-events-none absolute inset-0" color="#C99A42" opacity={0.18} />
      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <header className="mx-auto max-w-2xl text-center">
          <p className="eyebrow reveal text-ruby">Registration</p>
          <h2 id="register-title" className="display reveal mt-5 text-[clamp(2.6rem,6.5vw,5rem)] text-charcoal">
            Reserve your <em className="text-ruby">place</em> by the fire
          </h2>
          <p className="reveal mt-4 text-base text-ink/75 sm:text-lg">
            {current === 'early' && 'Early-bird pricing is on now and ends December 25. '}
            {current === 'regular' && 'Early-bird pricing has ended; regular pricing now applies. '}
          </p>
        </header>

        <div className="reveal mt-8 grid gap-3 sm:gap-5 md:grid-cols-2">
          <TierCard tier="early" current={current} />
          <TierCard tier="regular" current={current} />
        </div>
        <p className="reveal mt-5 text-center text-sm text-ink/65">
          Prices are per person and dates follow Central Time. Admission for children under 6 has not been announced yet; please check the registration form.
        </p>

        <div className="reveal mt-8 flex justify-center">
          <a href={LINKS.register} target="_blank" rel="noopener" className="btn-ruby w-full px-10 py-4 text-base sm:w-auto">
            Register to Attend
            <span aria-hidden="true">→</span>
            <span className="sr-only">(opens registration form in a new tab)</span>
          </a>
        </div>

        <div className="reveal mt-14 overflow-hidden rounded-[28px] bg-ruby text-ivory shadow-[0_40px_80px_-40px_rgba(63,8,23,.8)]">
          <PhulkariBand className="block opacity-90" />
          <div className="grid items-center gap-6 p-6 sm:p-12 md:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="eyebrow text-gold-soft">Take the stage</p>
              <h3 className="display mt-3 text-3xl sm:text-5xl">Share a tradition you love</h3>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-ivory/80 sm:text-lg">
                Dance, music and cultural acts are welcome. Spots are limited, so apply early.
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
