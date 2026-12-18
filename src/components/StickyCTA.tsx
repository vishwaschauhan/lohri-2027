import { useEffect, useState } from 'react'
import { LINKS } from '../data/event'

/** Mobile-only register bar that appears once the hero is scrolled past. */
export function StickyCTA() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-gold/30 bg-charcoal/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-500 ease-(--ease-lux) lg:hidden ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="mx-auto flex max-w-md items-center gap-3">
        <div className="min-w-0 flex-1 leading-tight">
          <p className="font-serif text-lg text-ivory">Lohri 2027</p>
          <p className="truncate text-xs text-ivory/60">Sat, Jan 16 · 5 PM onwards</p>
        </div>
        <a href={LINKS.register} target="_blank" rel="noopener" tabIndex={show ? 0 : -1} className="btn-gold !min-h-11 !px-5 !py-2.5 text-sm">
          Register
        </a>
      </div>
    </div>
  )
}
