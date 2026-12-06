function clean(value) {
  return typeof value === 'string' ? value.trim() : ''
}

export function isHttpUrl(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

const RAW_APP_STORE_URL = clean(import.meta.env.VITE_APP_STORE_URL)
const RAW_PLAY_STORE_URL = clean(import.meta.env.VITE_PLAY_STORE_URL)
const RAW_WAITLIST_ENDPOINT = clean(import.meta.env.VITE_WAITLIST_ENDPOINT)

export const APP_STORE_URL = isHttpUrl(RAW_APP_STORE_URL) ? RAW_APP_STORE_URL : ''
export const PLAY_STORE_URL = isHttpUrl(RAW_PLAY_STORE_URL) ? RAW_PLAY_STORE_URL : ''
export const META_PIXEL_ID = clean(import.meta.env.VITE_META_PIXEL_ID)
export const GA4_ID = clean(import.meta.env.VITE_GA4_ID)
export const WAITLIST_ENDPOINT = isHttpUrl(RAW_WAITLIST_ENDPOINT) ? RAW_WAITLIST_ENDPOINT : ''
