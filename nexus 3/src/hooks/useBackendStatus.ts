import { useCallback, useEffect, useState } from 'react'
import { checkBackend, type BackendStatus } from '../services/backend'
import { logger } from '../lib/logger'

export function useBackendStatus() {
  const [status, setStatus] = useState<BackendStatus>({ state: 'checking' })

  const run = useCallback(async (isCancelled: () => boolean) => {
    const result = await checkBackend()
    if (isCancelled()) return
    setStatus(result)
    return result
  }, [])

  useEffect(() => {
    let cancelled = false
    void run(() => cancelled)
    return () => {
      cancelled = true
    }
  }, [run])

  const recheck = useCallback(() => {
    setStatus({ state: 'checking' })
    void run(() => false).then((r) => {
      if (r) logger.info('backend', r.state === 'online' ? 'Backend check: online' : `Backend check: offline — ${r.reason}`)
    })
  }, [run])

  return { status, recheck }
}

export type BackendHandle = ReturnType<typeof useBackendStatus>
