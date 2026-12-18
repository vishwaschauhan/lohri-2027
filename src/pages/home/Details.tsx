import { EVENT, VENUE_ONE_LINE, MAPS_DIRECTIONS_URL, MAPS_EMBED_URL } from '../../data/event'
import { GOOGLE_CALENDAR_URL, downloadIcs } from '../../lib/calendar'
import { useEffect, useRef, useState } from 'react'
import { Divider } from '../../art/Ornaments'

function LazyMap() {
  const ref = useRef<HTMLDivElement>(null)
  const [load, setLoad] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setLoad(true), io.disconnect()), { rootMargin: '400px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-gold/25 bg-charcoal/60 lg:aspect-auto lg:h-full">
      {load ? (
        <iframe
          title={`Map of ${VENUE_ONE_LINE}`}
          src={MAPS_EMBED_URL}
          className="absolute inset-0 h-full w-full grayscale-[35%] contrast-[1.05]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <a href={MAPS_DIRECTIONS_URL} target="_blank" rel="noopener" className="absolute inset-0 grid place-items-center text-ivory/70 underline-offset-4 hover:underline">
          Open the venue in Google Maps
        </a>
      )}
    </div>
  )
}

export function Details() {
  const rows = [
    { label: 'Date', value: EVENT.dateLabel },
    { label: 'Time', value: `${EVENT.timeLabel}, ${EVENT.timeZoneLabel}` },
    { label: 'Venue', value: `${EVENT.venue.street}`, sub: `${EVENT.venue.city}, ${EVENT.venue.regionName}` },
    { label: 'Presented by', value: EVENT.organizer },
  ]
  return (
    <section id="details" aria-labelledby="details-title" className="grain relative overflow-hidden bg-charcoal py-24 text-ivory sm:py-32">
      <div className="pointer-events-none absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-ruby/50 blur-[120px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow reveal text-gold-soft">Event details</p>
            <h2 id="details-title" className="display reveal mt-5 text-[clamp(2.6rem,6vw,4.75rem)]">
              Save the <em className="text-gold-gradient">evening</em>
            </h2>
            <Divider className="reveal mt-8 w-44 text-gold/80" />
            <dl className="reveal mt-10 divide-y divide-ivory/10 border-y border-ivory/10">
              {rows.map((r) => (
                <div key={r.label} className="grid gap-1 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="eyebrow pt-1.5 text-ivory/55">{r.label}</dt>
                  <dd className="font-serif text-2xl leading-snug sm:text-[1.75rem]">
                    {r.value}
                    {r.sub && <span className="block">{r.sub}</span>}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="reveal mt-6 text-ivory/70">Music, dance, food, cultural performances, and a warm community celebration.</p>
            <div className="reveal mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={MAPS_DIRECTIONS_URL} target="_blank" rel="noopener" className="btn-gold">Get Directions</a>
              <a href={GOOGLE_CALENDAR_URL} target="_blank" rel="noopener" className="btn-ghost-light">Add to Google Calendar</a>
              <button type="button" onClick={downloadIcs} className="btn-ghost-light">Apple / Outlook (.ics)</button>
            </div>
          </div>
          <div className="reveal min-h-[320px]" style={{ ['--d' as string]: '150ms' }}>
            <LazyMap />
          </div>
        </div>
      </div>
    </section>
  )
}
