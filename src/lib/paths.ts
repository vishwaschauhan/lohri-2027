const BASE = import.meta.env.BASE_URL

export const HOME = BASE
export const FESTIVALS = `${BASE}festivals/`
export const asset = (p: string) => `${BASE}${p.replace(/^\//, '')}`
