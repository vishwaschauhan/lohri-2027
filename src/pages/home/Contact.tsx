import { CONTACTS, formatPhone } from '../../data/event'
import { Divider, JaaliBg } from '../../art/Ornaments'

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="grain relative overflow-hidden bg-charcoal py-24 text-ivory sm:py-28">
      <JaaliBg className="pointer-events-none absolute inset-0" color="#C99A42" opacity={0.09} />
      <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <p className="eyebrow reveal text-gold-soft">Contact</p>
            <h2 id="contact-title" className="display reveal mt-5 text-[clamp(2.4rem,5vw,4rem)]">
              Questions?<em className="block text-gold-gradient">Call us.</em>
            </h2>
            <Divider className="reveal mt-8 w-40 text-gold/80" />
            <p className="reveal mt-8 max-w-sm text-lg leading-relaxed text-ivory/75">
              Our volunteers are happy to help with registration, performances, or anything else about the evening.
            </p>
          </div>
          <ul className="reveal grid grid-cols-1 gap-px overflow-hidden rounded-[24px] bg-ivory/12 ring-1 ring-ivory/12 sm:grid-cols-2 xl:grid-cols-3" style={{ ['--d' as string]: '120ms' }}>
            {CONTACTS.map((c) => (
              <li key={c.phone} className="bg-charcoal">
                <a
                  href={`tel:+1${c.phone}`}
                  className="group flex h-full items-center justify-between gap-4 px-6 py-5 transition-colors duration-300 hover:bg-ruby/40"
                  aria-label={`Call ${c.name} at ${formatPhone(c.phone)}`}
                >
                  <span>
                    <span className="block font-serif text-xl leading-tight">{c.name}</span>
                    <span className="mt-1 block text-sm tracking-wide text-ivory/70 tabular-nums">{formatPhone(c.phone)}</span>
                  </span>
                  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-gold/70 transition-colors group-hover:text-gold-soft" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
