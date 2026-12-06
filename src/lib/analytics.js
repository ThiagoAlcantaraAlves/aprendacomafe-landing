import { GA4_ID, META_PIXEL_ID } from './env'

function isMetaPixelId(id) {
  return /^\d{5,20}$/.test(id)
}

function isGa4Id(id) {
  return /^G-[A-Z0-9]+$/i.test(id)
}

export function loadAnalytics() {
  if (typeof window === 'undefined') return

  if (isMetaPixelId(META_PIXEL_ID) && !window.__acfMetaPixelLoaded) {
    window.__acfMetaPixelLoaded = true

    const fbq = function fbq(...args) {
      if (fbq.callMethod) {
        fbq.callMethod(...args)
      } else {
        fbq.queue.push(args)
      }
    }
    fbq.queue = []
    fbq.push = fbq
    fbq.loaded = true
    fbq.version = '2.0'
    window.fbq = fbq
    if (!window._fbq) window._fbq = fbq

    const script = document.createElement('script')
    script.async = true
    script.src = 'https://connect.facebook.net/en_US/fbevents.js'
    document.head.appendChild(script)

    window.fbq('init', META_PIXEL_ID)
  }

  if (isGa4Id(GA4_ID) && !window.__acfGa4Loaded) {
    window.__acfGa4Loaded = true
    window.dataLayer = window.dataLayer || []
    window.gtag = function gtag() {
      window.dataLayer.push(arguments)
    }

    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`
    document.head.appendChild(script)

    window.gtag('js', new Date())
    window.gtag('config', GA4_ID, { send_page_view: false })
  }
}

export function trackPageView(path) {
  if (typeof window === 'undefined') return
  const pagePath = path || window.location.pathname + window.location.search

  if (typeof window.fbq === 'function') {
    window.fbq('track', 'PageView')
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', {
      page_path: pagePath,
      page_title: document.title,
      page_location: window.location.href,
    })
  }
}

export function trackCtaClick() {
  if (typeof window === 'undefined') return

  if (typeof window.fbq === 'function') {
    window.fbq('trackCustom', 'cta_click')
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'cta_click')
  }
}

export function trackLead() {
  if (typeof window === 'undefined') return

  if (typeof window.fbq === 'function') {
    window.fbq('track', 'Lead')
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'generate_lead')
  }
}
