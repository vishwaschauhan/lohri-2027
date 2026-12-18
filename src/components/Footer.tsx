import { EVENT, VENUE_ONE_LINE, LINKS, MAPS_DIRECTIONS_URL } from '../data/event'
import { HOME, FESTIVALS, asset } from '../lib/paths'
import { Divider } from '../art/Ornaments'

export function Footer() {
  return (
    <footer className="relative border-t border-gold/20 bg-charcoal pb-24 pt-12 text-ivory/80 sm:pt-16 lg:pb-12">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <picture>
            <source srcSet={asset('images/vhpa-logo.webp')} type="image/webp" />
            <img src={asset('images/vhpa-logo.png')} alt="Vishwa Hindu Parishad America logo" width="72" height="76" className="h-[76px] w-auto" loading="lazy" />
          </picture>
          <p className="display mt-6 text-4xl text-ivory sm:text-5xl">Lohri 2027</p>
          <p className="mt-3 text-sm tracking-wide">{EVENT.dateLabel} · {EVENT.timeLabel} ({EVENT.timeZoneLabel})</p>
          <a href={MAPS_DIRECTIONS_URL} target="_blank" rel="noopener" className="mt-1 text-sm underline-offset-4 hover:text-gold-soft hover:underline">
            {VENUE_ONE_LINE}
          </a>
          <Divider className="mt-8 w-44 text-gold/70" />
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-6 border-t border-ivory/10 pt-8 text-sm sm:flex-row">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <li><a className="hover:text-gold-soft" href={HOME}>Home</a></li>
            <li><a className="hover:text-gold-soft" href={FESTIVALS}>Our Festivals</a></li>
            <li><a className="hover:text-gold-soft" href={LINKS.register} target="_blank" rel="noopener">Register</a></li>
            <li><a className="hover:text-gold-soft" href={LINKS.perform} target="_blank" rel="noopener">Perform</a></li>
            <li><a className="hover:text-gold-soft" href={`${HOME}#contact`}>Contact</a></li>
          </ul>
          <p className="text-ivory/50">Presented by {EVENT.organizer}</p>
        </div>
      </div>
    </footer>
  )
}
