import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    window.onpageshow = function (event) {
        if (event.persisted) {
        window.location.reload()
        }
    }
    }, [])

  return null
}
