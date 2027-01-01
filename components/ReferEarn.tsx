'use client'
import { useEffect, useRef } from 'react'

type Props = { publishableKey: string; userId: string; email: string; tier: 'free' | 'paid' }

// The embed script mounts once per load, so add it each time this component appears.
export function ReferEarn({ publishableKey, userId, email, tier }: Props) {
  const mount = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = mount.current!
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://track.getlunova.uk/embed.js'
    Object.assign(script.dataset, {
      key: publishableKey, userId, userEmail: email, userTier: tier,
      theme: 'light', accent: 'e63e2e', mount: '#refer-earn',
    })
    document.body.appendChild(script)
    return () => {
      // A script still loading runs anyway; without a key it does nothing.
      script.removeAttribute('data-key')
      script.remove()
      host.replaceChildren()
    }
  }, [publishableKey, userId, email, tier])

  return <div id="refer-earn" ref={mount} />
}
