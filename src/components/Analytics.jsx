import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { loadAnalytics, trackPageView } from '../lib/analytics'

export default function Analytics() {
  const location = useLocation()

  useEffect(() => {
    loadAnalytics()
  }, [])

  useEffect(() => {
    loadAnalytics()
    trackPageView(location.pathname + location.search)
  }, [location.pathname, location.search])

  return null
}
