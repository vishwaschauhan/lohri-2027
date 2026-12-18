import type { Festival } from '../data/festivals'
import { FESTIVAL_ART } from '../art/FestivalArt'

/** Illustrated card for one festival, used on both pages. */
export function FestivalCard({ f, i, href, className = '' }: { f: Festival; i: number; href: string; className?: string }) {
  const Art = FESTIVAL_ART[f.slug]
  const light = f.ink === 'light'
  return (
    <a
      href={href}
      className={`group relative flex h-full flex-col overflow-hidden rounded-[20px] ring-1 ring-ivory/15 transition-[transform,box-shadow] duration-500 ease-(--ease-lux) hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgba(0,0,0,.7)] hover:ring-gold/60 ${className}`}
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
  )
}
