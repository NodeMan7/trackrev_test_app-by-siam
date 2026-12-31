import { NextResponse } from 'next/server'
import { currentUser } from '@clerk/nextjs/server'
import { PLANS } from '@/lib/plans'

export async function POST(req: Request) {
  const user = await currentUser()
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const form = await req.formData()
  const plan = PLANS.find((p) => p.id === form.get('plan'))
  if (!plan) return NextResponse.json({ error: 'unknown_plan' }, { status: 400 })
  const vid = String(form.get('vid') ?? '').slice(0, 100)
  const email = user.primaryEmailAddress?.emailAddress

  const key = process.env.STRIPE_SECRET_KEY
  if (!key) {
    // No secret key yet: use the Payment Link. It already holds the user id, so TrackRev can only match by email.
    const link = new URL(plan.link)
    link.searchParams.set('client_reference_id', user.id)
    if (email) link.searchParams.set('prefilled_email', email)
    return NextResponse.redirect(link, 303)
  }

  const body = new URLSearchParams({
    mode: 'payment',
    // The credits webhook reads this, so it stays the user id. TrackRev reads metadata.vid.
    client_reference_id: user.id,
    'line_items[0][quantity]': '1',
    'line_items[0][price_data][currency]': 'usd',
    'line_items[0][price_data][unit_amount]': String(plan.price * 100),
    'line_items[0][price_data][product_data][name]': `${plan.name} (${plan.credits} credits)`,
    success_url: new URL('/dashboard?paid=1', req.url).toString(),
    cancel_url: new URL('/pricing', req.url).toString(),
  })
  // On the PaymentIntent too, so the charge itself carries it.
  if (vid) {
    body.set('metadata[vid]', vid)
    body.set('payment_intent_data[metadata][vid]', vid)
  }
  if (email) body.set('customer_email', email)

  const res = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}` },
    body,
  })
  if (!res.ok) return NextResponse.json({ error: 'checkout_failed' }, { status: 502 })
  const session = (await res.json()) as { url: string }
  return NextResponse.redirect(session.url, 303)
}
