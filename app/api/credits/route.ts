import { auth, currentUser } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import { db } from '@/lib/supabase'
import { reportSignup } from '@/lib/referrals'

export const dynamic = 'force-dynamic'

export async function GET() {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const user = await currentUser()
  // The first signed-in request a new user makes, so this is where their signup gets reported.
  if (user) await reportSignup(user)
  const supabase = db()
  await supabase.from('profiles').upsert(
    { clerk_user_id: userId, username: user?.username ?? null, email: user?.primaryEmailAddress?.emailAddress ?? null },
    { onConflict: 'clerk_user_id' },
  )
  const { data, error } = await supabase.from('profiles').select('credits').eq('clerk_user_id', userId).single()
  if (error) return NextResponse.json({ error: 'db_error' }, { status: 500 })
  return NextResponse.json({ credits: data.credits })
}
