import { useEffect, useState } from 'react'
import { PRICING } from '../data/event'
import { isEarlyBird } from '../lib/pricing'

/** Small early-bird pill. Shown only while early-bird pricing is live (Central Time), decided on the client. */
export function EarlyBirdBadge({ className = '' }: { className?: string }) {
  const [on, setOn] = useState(false)
  useEffect(() => setOn(isEarlyBird()), [])
  if (!on) return null
  const { adult, child } = PRICING.earlyBird
  return (
    <a
      href="#register"
      className={`group inline-flex items-center gap-2.5 rounded-full border border-gold/50 bg-charcoal/40 py-1.5 pl-2 pr-4 text-xs tracking-wide text-ivory/90 backdrop-blur-sm transition-colors duration-300 hover:border-gold hover:text-ivory sm:text-sm ${className}`}
    >
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-saffron opacity-60 motion-reduce:hidden" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-saffron" />
      </span>
      <span className="whitespace-nowrap">
        <span className="font-semibold text-gold-soft">Early bird</span>
        <span className="text-ivory/50"> · </span>
        <span className="sm:hidden">${adult} adults, ${child} kids</span>
        <span className="hidden sm:inline">Adults ${adult}, children ${child}</span>
        <span className="text-ivory/50"> · </span>
        ends Dec 25
      </span>
    </a>
  )
}
