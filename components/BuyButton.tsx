'use client'
import { FormEvent } from 'react'

export function BuyButton({ plan, label }: { plan: string; label: string }) {
  // Read the visitor id at click time: the pixel loads after the page does.
  const addVid = (e: FormEvent<HTMLFormElement>) => {
    const input = e.currentTarget.elements.namedItem('vid') as HTMLInputElement
    input.value = window.trk?.vid ?? ''
  }
  return (
    <form action="/api/checkout" method="post" onSubmit={addVid}>
      <input type="hidden" name="plan" value={plan} />
      <input type="hidden" name="vid" />
      <button className="btn">{label}</button>
    </form>
  )
}
