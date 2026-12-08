import { useCallback, useEffect, useState } from 'react'

/**
 * Minimal hash router (#/dashboard). A hash router needs no server configuration, so the app works
 * from any static host or from `vite preview` without rewrite rules.
 */
export function useHashRoute(defaultRoute: string): [string, (id: string) => void] {
  const read = useCallback(
    () => window.location.hash.replace(/^#\/?/, '').split('?')[0] || defaultRoute,
    [defaultRoute],
  )
  const [route, setRoute] = useState<string>(read)

  useEffect(() => {
    const onChange = () => setRoute(read())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [read])

  const navigate = useCallback((id: string) => {
    window.location.hash = `/${id}`
  }, [])

  return [route, navigate]
}
