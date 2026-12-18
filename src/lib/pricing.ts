import { PRICING } from '../data/event'

/** Today's date (YYYY-MM-DD) in America/Chicago, independent of the visitor's own time zone. */
export function chicagoToday(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: PRICING.timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)
}

export function isEarlyBird(now: Date = new Date()): boolean {
  return chicagoToday(now) <= PRICING.earlyBirdLastDay
}
