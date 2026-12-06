const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
]

export function getUtms() {
  if (typeof window === 'undefined') return {}

  const params = new URLSearchParams(window.location.search)
  const utms = {}

  for (const key of UTM_KEYS) {
    const value = params.get(key)
    if (value && value.trim()) {
      utms[key] = value.trim()
    }
  }

  return utms
}
