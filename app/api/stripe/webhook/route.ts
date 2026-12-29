import { NextResponse } from 'next/server'
import { db } from '@/lib/supabase'
import { CREDITS_BY_AMOUNT } from '@/lib/plans'
import { validSignature } from '@/lib/stripe-signature'

export async function POST(req: Request) {
  const body = await req.text()
  const ok = await validSignature(body, req.headers.get('stripe-signature') ?? '', process.env.STRIPE_WEBHOOK_SECRET!)
  if (!ok) return NextResponse.json({ error: 'bad_signature' }, { status: 400 })

  const event = JSON.parse(body)
  if (event.type !== 'checkout.session.completed') return NextResponse.json({ ok: true })
  const s = event.data.object
  const credits = CREDITS_BY_AMOUNT[s.amount_total]
  if (s.payment_status !== 'paid' || !s.client_reference_id || !credits) return NextResponse.json({ ok: true, ignored: true })

  const { error } = await db().rpc('grant_credits', {
    p_user: s.client_reference_id, p_session: s.id, p_credits: credits, p_amount: s.amount_total,
  })
  return error ? NextResponse.json({ error: 'db_error' }, { status: 500 }) : NextResponse.json({ ok: true })
}
