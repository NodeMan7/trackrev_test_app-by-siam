'use client'
import { useEffect } from 'react'
import { useUser } from '@clerk/nextjs'

declare global {
  interface Window {
    trk?: { vid: string; identify: (email: string) => void }
  }
}

// Tells TrackRev who is signed in. The pixel may load after this runs, so wait for it.
export function Identify() {
  const email = useUser().user?.primaryEmailAddress?.emailAddress

  useEffect(() => {
    if (!email) return
    const send = () => window.trk?.identify(email)
    if (window.trk) return void send()
    window.addEventListener('trk:ready', send, { once: true })
    return () => window.removeEventListener('trk:ready', send)
  }, [email])

  return null
}
