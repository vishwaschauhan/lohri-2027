import { EVENT, VENUE_ONE_LINE, LINKS } from '../data/event'

// The organizer has published a start time only ("5 PM onwards"), so calendar entries
// carry the start time and no invented end time.
const startUtc = new Date(EVENT.startISO)
const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

const DETAILS = `An evening of music, dance, food and togetherness presented by ${EVENT.organizer}. ${EVENT.timeLabel} (${EVENT.timeZoneLabel}). Register: ${LINKS.register}`

export const GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  `&text=${encodeURIComponent(`${EVENT.name} · ${EVENT.organizerShort}`)}` +
  `&dates=${stamp(startUtc)}/${stamp(startUtc)}` +
  `&ctz=America/Chicago` +
  `&details=${encodeURIComponent(DETAILS)}` +
  `&location=${encodeURIComponent(VENUE_ONE_LINE)}`

export function icsContent(): string {
  const esc = (s: string) => s.replace(/[\\,;]/g, (m) => '\\' + m).replace(/\n/g, '\\n')
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//VHPA//Lohri 2027//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:lohri-2027@vhpa-lohri',
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(startUtc)}`,
    `SUMMARY:${esc(`${EVENT.name} · ${EVENT.organizerShort}`)}`,
    `DESCRIPTION:${esc(DETAILS)}`,
    `LOCATION:${esc(VENUE_ONE_LINE)}`,
    `URL:${LINKS.register}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n')
}

export function downloadIcs() {
  const blob = new Blob([icsContent()], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'lohri-2027.ics'
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
