'use client'
import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

export function CreditsCard() {
  const [credits, setCredits] = useState<number | null>(null)
  const [error, setError] = useState(false)
  const justPaid = useSearchParams().get('paid') === '1'

  const refresh = useCallback(async () => {
    try {
      const res = await fetch('/api/credits')
      if (!res.ok) throw new Error()
      setCredits(((await res.json()) as { credits: number }).credits)
      setError(false)
    } catch { setError(true) }
  }, [])

  useEffect(() => { refresh() }, [refresh])

  // The Stripe webhook may land a moment after the redirect; poll briefly.
  useEffect(() => {
    if (!justPaid) return
    const id = setInterval(refresh, 2000)
    const stop = setTimeout(() => clearInterval(id), 20000)
    return () => { clearInterval(id); clearTimeout(stop) }
  }, [justPaid, refresh])

  return (
    <>
      {justPaid && <p className="notice">Payment received. Your credits will appear in a moment.</p>}
      <div className="card big">
        <span className="muted">Your credits</span>
        <div className="credits">{error ? '—' : credits ?? '…'}</div>
        <Link className="btn" href="/pricing">Buy more credits</Link>
      </div>
    </>
  )
}
