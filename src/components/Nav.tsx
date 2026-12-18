import { useEffect, useState } from 'react'
import { HOME, FESTIVALS, asset } from '../lib/paths'
import { LINKS } from '../data/event'

type Page = 'home' | 'festivals'

export function Nav({ page }: { page: Page }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const onHome = page === 'home'
  const items = [
    { label: 'Home', href: onHome ? '#top' : HOME },
    { label: 'The Celebration', href: onHome ? '#celebration' : `${HOME}#celebration` },
    { label: 'Our Festivals', href: FESTIVALS, current: page === 'festivals' },
    { label: 'Event Details', href: onHome ? '#details' : `${HOME}#details` },
  ]
  const registerHref = onHome ? '#register' : `${HOME}#register`

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        scrolled || open ? 'bg-charcoal/92 shadow-[0_1px_0_rgba(201,154,66,.25)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ivory focus:px-4 focus:py-2 focus:text-charcoal">
        Skip to content
      </a>
      <nav aria-label="Primary" className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href={HOME} className="flex items-center gap-3 text-ivory" aria-label="Lohri 2027 home">
          {/* On the home page the hero already shows the logo, so the bar's copy appears only after scrolling. */}
          <picture
            className={`block overflow-hidden transition-[width,opacity,margin] duration-500 ease-(--ease-lux) ${
              onHome && !scrolled && !open ? '-mr-3 w-0 opacity-0' : 'w-10 opacity-100'
            }`}
          >
            <source srcSet={asset('images/vhpa-logo.webp')} type="image/webp" />
            <img src={asset('images/vhpa-logo.png')} alt="" width="40" height="42" className="h-10 w-10 max-w-none object-contain" />
          </picture>
          <span className="leading-tight">
            <span className="block font-serif text-xl font-semibold tracking-wide">Lohri 2027</span>
            <span className="block text-[0.62rem] uppercase tracking-[0.28em] text-gold-soft/80">VHPA</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {items.map((it) => (
            <li key={it.label}>
              <a
                href={it.href}
                aria-current={it.current ? 'page' : undefined}
                className="relative text-sm tracking-wide text-ivory/85 transition-colors hover:text-gold-soft aria-[current=page]:text-gold-soft after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
              >
                {it.label}
              </a>
            </li>
          ))}
          <li>
            <a href={registerHref} className="btn-gold !min-h-10 !px-5 !py-2 text-sm">Register</a>
          </li>
        </ul>

        <button
          type="button"
          className="relative grid h-11 w-11 place-items-center rounded-full text-ivory lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span className={`absolute h-px w-6 bg-current transition-transform duration-500 ${open ? 'rotate-45' : '-translate-y-1.5'}`} />
          <span className={`absolute h-px w-6 bg-current transition-transform duration-500 ${open ? '-rotate-45' : 'translate-y-1.5'}`} />
        </button>
      </nav>

    </header>
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-18 z-50 overflow-y-auto bg-charcoal px-6 pb-10 pt-6 lg:hidden"
      >
        <ul className="flex flex-col">
          {items.map((it, i) => (
            <li key={it.label} className="rise border-b border-ivory/10" style={{ ['--d' as string]: `${i * 60}ms` }}>
              <a href={it.href} onClick={() => setOpen(false)} aria-current={it.current ? 'page' : undefined}
                className="block py-5 font-serif text-3xl text-ivory aria-[current=page]:text-gold-soft">
                {it.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col gap-3">
          <a href={LINKS.register} target="_blank" rel="noopener" className="btn-gold w-full">Register to Attend</a>
          <a href={LINKS.perform} target="_blank" rel="noopener" className="btn-ghost-light w-full">Apply for Cultural Performances</a>
        </div>
      </div>
    </>
  )
}
