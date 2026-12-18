// Every fact here comes from the official VHPA Lohri 2027 flyer.
// Do not add details (end time, menu, parking, schedule) that the organizer has not confirmed.

export const EVENT = {
  name: 'Lohri 2027',
  organizer: 'Vishwa Hindu Parishad America',
  organizerShort: 'VHPA',
  dateLabel: 'Saturday, January 16, 2027',
  timeLabel: '5 PM onwards',
  timeZoneLabel: 'Central Time',
  /** 5:00 PM CST (UTC−6) on Jan 16, 2027 */
  startISO: '2027-01-16T17:00:00-06:00',
  venue: {
    street: '2500 County Road 62',
    city: 'Iowa Colony',
    region: 'TX',
    regionName: 'Texas',
    country: 'US',
  },
  activities: ['Music', 'Dance', 'Food', 'Cultural performances', 'Community celebration'],
} as const

export const VENUE_ONE_LINE = `${EVENT.venue.street}, ${EVENT.venue.city}, ${EVENT.venue.regionName}`

export const MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=' +
  encodeURIComponent(`${EVENT.venue.street}, ${EVENT.venue.city}, ${EVENT.venue.region}`)

export const MAPS_EMBED_URL =
  'https://www.google.com/maps?output=embed&q=' +
  encodeURIComponent(`${EVENT.venue.street}, ${EVENT.venue.city}, ${EVENT.venue.region}`)

/** Destinations decoded from the two QR codes printed on the flyer. */
export const LINKS = {
  register: 'https://qrflow.co/qr/tDAeecuC',
  perform: 'https://qrflow.co/qr/PUb5IKTa',
} as const

export const PRICING = {
  timeZone: 'America/Chicago',
  /** Early bird runs through the end of Dec 25, 2026 in Chicago time. */
  earlyBirdLastDay: '2026-12-25',
  earlyBird: { adult: 20, child: 15 },
  regular: { adult: 25, child: 20 },
  childAgeLabel: 'Children 6–12',
} as const
